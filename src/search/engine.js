import Fuse from 'fuse.js';
import {
  MATCH_LABELS,
  MATCH_TIERS,
  MAX_FUZZY_QUERY_LENGTH,
  MAX_QUERY_LENGTH,
  STATUS_PRIORITY,
} from './constants.js';
import { applyFilters } from './filters.js';
import {
  damerauLevenshtein,
  getSignificantTokens,
  isCinLikeQuery,
  isLegalBoilerplateOnly,
  normalizeCin,
  normalizeName,
  prepareCompanyRecord,
  sanitizeQuery,
  stripApproxLegalSuffixTokens,
  stripLegalSuffix,
  tokenize,
} from './normalize.js';

const FUSE_OPTIONS = {
  includeScore: true,
  shouldSort: true,
  ignoreLocation: true,
  minMatchCharLength: 3,
  threshold: 0.3,
  distance: 100,
};

function compareResults(a, b) {
  if (a.match.tier !== b.match.tier) {
    return a.match.tier - b.match.tier;
  }
  if (a.match.subScore !== b.match.subScore) {
    return a.match.subScore - b.match.subScore;
  }

  const statusDiff =
    (STATUS_PRIORITY[a.company.status] ?? 99) -
    (STATUS_PRIORITY[b.company.status] ?? 99);
  if (statusDiff !== 0) return statusDiff;

  const nameDiff = a.company.name.localeCompare(b.company.name);
  if (nameDiff !== 0) return nameDiff;

  return a.company.company_number.localeCompare(b.company.company_number);
}

function compareDefaultCompanies(a, b) {
  const statusDiff =
    (STATUS_PRIORITY[a.company.status] ?? 99) -
    (STATUS_PRIORITY[b.company.status] ?? 99);
  if (statusDiff !== 0) return statusDiff;

  const nameDiff = a.company.name.localeCompare(b.company.name);
  if (nameDiff !== 0) return nameDiff;

  return a.company.company_number.localeCompare(b.company.company_number);
}

function tokensAllMatch(queryTokens, targetTokens) {
  if (queryTokens.length === 0 || targetTokens.length === 0) return false;
  return queryTokens.every((qToken) =>
    targetTokens.some((tToken) => tToken === qToken || tToken.startsWith(qToken))
  );
}

function buildMatch(tier, matchedField, subScore = 0, score = null) {
  return {
    tier,
    matchedField,
    label: MATCH_LABELS[tier] || 'Match',
    subScore,
    score,
  };
}

/**
 * Adds or upgrades a candidate match keyed by unique company_number.
 * Guarantees zero duplicate rows even when a company matches multiple tiers
 * (e.g., current name + old name + fuzzy).
 */
function upsertMatch(map, indexedRecord, match) {
  const key = indexedRecord.raw.company_number;
  const existing = map.get(key);
  if (
    !existing ||
    match.tier < existing.match.tier ||
    (match.tier === existing.match.tier && match.subScore < existing.match.subScore)
  ) {
    map.set(key, { company: indexedRecord.raw, match });
  }
}

/**
 * Creates a reusable, headless search engine over the provided companies array.
 * Keeps all search logic outside React so it is fast, predictable, and testable.
 */
export function createSearchEngine(companies) {
  const indexed = companies.map(prepareCompanyRecord);
  const indexedWithOldName = indexed.filter((item) => item.oldNameCore.length > 0);

  // Fuse.js operates strictly on core name strings (without "private limited")
  // so corporate boilerplate cannot distort typo matching scores.
  const nameFuse = new Fuse(indexed, {
    ...FUSE_OPTIONS,
    keys: ['nameCore'],
  });

  const oldNameFuse = new Fuse(indexedWithOldName, {
    ...FUSE_OPTIONS,
    keys: ['oldNameCore'],
  });

  /**
   * Builds a small vocabulary of unique distinguishing words (brands & sectors,
   * excluding legal stop words like "india") for deterministic Damerau-Levenshtein
   * typo correction on both single-word and multi-word queries.
   */
  const vocabWords = [
    ...new Set(
      indexed.flatMap((item) => [
        ...getSignificantTokens(item.nameCoreTokens),
        ...getSignificantTokens(item.oldNameCoreTokens),
      ])
    ),
  ].filter((word) => word.length >= 3);

  const vocabSet = new Set(vocabWords);

  function maxEditsForToken(token) {
    if (token.length < 4) return 0;
    if (token.length <= 6) return 1;
    return 2;
  }

  function findClosestVocabMatches(token) {
    if (vocabSet.has(token)) {
      return { candidates: [token], distance: 0 };
    }

    const maxEdits = maxEditsForToken(token);
    if (maxEdits === 0) {
      return { candidates: [], distance: Infinity };
    }

    let bestDist = maxEdits + 1;
    let candidates = [];

    for (const word of vocabWords) {
      const dist = damerauLevenshtein(token, word, Math.min(maxEdits, bestDist));
      if (dist < bestDist) {
        bestDist = dist;
        candidates = [word];
      } else if (dist === bestDist && dist <= maxEdits) {
        candidates.push(word);
      }
    }

    return bestDist <= maxEdits
      ? { candidates, distance: bestDist }
      : { candidates: [], distance: Infinity };
  }

  function runFuzzyFallback(matches, fuzzyTarget, queryTokens) {
    // Strip misspelled trailing legal suffixes ("Private Limtied") so fuzzy matching
    // stays focused on distinguishing brand & sector tokens.
    const cleanedTokens = stripApproxLegalSuffixTokens(queryTokens);
    const effectiveTarget = cleanedTokens.join(' ') || fuzzyTarget;

    if (!effectiveTarget || effectiveTarget.length < 3 || effectiveTarget.length > MAX_FUZZY_QUERY_LENGTH) {
      return;
    }

    // 1. Token-level Damerau-Levenshtein correction over the dataset vocabulary.
    //    Handles adjacent transpositions ("Qiullon" -> "Quillon", "Argo" -> "Agro")
    //    as 1 edit and avoids length-biased score cutoffs that drop "... India" rows.
    const sigTokens = getSignificantTokens(cleanedTokens);
    if (sigTokens.length >= 1 && sigTokens.length <= 4) {
      const requiresIndia = cleanedTokens.includes('india');
      const correctedGroups = [];
      let totalDistance = 0;
      let totalLength = 0;
      let allResolved = true;

      for (const token of sigTokens) {
        const { candidates, distance } = findClosestVocabMatches(token);
        if (candidates.length === 0) {
          allResolved = false;
          break;
        }
        correctedGroups.push(candidates);
        totalDistance += distance;
        totalLength += token.length;
      }

      if (allResolved) {
        const normalizedScore = totalLength > 0 ? Number((totalDistance / totalLength).toFixed(4)) : 0;

        for (const item of indexed) {
          const matchesName =
            (!requiresIndia || item.nameCoreTokens.includes('india')) &&
            correctedGroups.every((group) =>
              group.some((cand) => item.nameCoreTokens.includes(cand))
            );
          if (matchesName) {
            upsertMatch(
              matches,
              item,
              buildMatch(MATCH_TIERS.NAME_FUZZY, 'name', normalizedScore, normalizedScore)
            );
            continue;
          }

          if (item.oldNameCoreTokens.length > 0) {
            const matchesOld =
              (!requiresIndia || item.oldNameCoreTokens.includes('india')) &&
              correctedGroups.every((group) =>
                group.some((cand) => item.oldNameCoreTokens.includes(cand))
              );
            if (matchesOld) {
              upsertMatch(
                matches,
                item,
                buildMatch(MATCH_TIERS.OLD_NAME_FUZZY, 'old_name', normalizedScore, normalizedScore)
              );
            }
          }
        }
      }
    }

    // 2. Phrase-level Fuse.js fallback only when token correction found nothing
    //    (e.g., merged/split words or unusual phrasing).
    if (matches.size === 0) {
      for (const hit of nameFuse.search(effectiveTarget)) {
        if ((hit.score ?? 1) <= 0.35) {
          upsertMatch(
            matches,
            hit.item,
            buildMatch(MATCH_TIERS.NAME_FUZZY, 'name', hit.score ?? 0, hit.score)
          );
        }
      }

      for (const hit of oldNameFuse.search(effectiveTarget)) {
        if ((hit.score ?? 1) <= 0.35) {
          upsertMatch(
            matches,
            hit.item,
            buildMatch(MATCH_TIERS.OLD_NAME_FUZZY, 'old_name', hit.score ?? 0, hit.score)
          );
        }
      }
    }
  }

  function search({ query = '', state = '', status = '' } = {}) {
    const cleaned = sanitizeQuery(query);

    // Idle state: show all records sorted deterministically, filtered by state/status.
    if (cleaned.isEmpty) {
      const allItems = indexed
        .map((item) => ({
          company: item.raw,
          match: buildMatch(MATCH_TIERS.NONE, null, 0, null),
        }))
        .sort(compareDefaultCompanies);

      const filtered = applyFilters(allItems, { state, status });
      return {
        status: 'idle',
        message: null,
        query: '',
        results: filtered,
        totalUnfilteredMatches: allItems.length,
        filterExcludedCount: allItems.length - filtered.length,
      };
    }

    if (cleaned.isTooLong) {
      return {
        status: 'too_long',
        message: `Query is too long (${cleaned.collapsed.length} characters). Please keep searches under ${MAX_QUERY_LENGTH} characters.`,
        query: cleaned.collapsed,
        results: [],
        totalUnfilteredMatches: 0,
        filterExcludedCount: 0,
      };
    }

    if (cleaned.isInvalid) {
      return {
        status: 'invalid',
        message: 'Please enter letters or numbers such as a company name, previous name, or CIN.',
        query: cleaned.collapsed,
        results: [],
        totalUnfilteredMatches: 0,
        filterExcludedCount: 0,
      };
    }

    const rawLower = cleaned.collapsed.toLowerCase();
    const matches = new Map();

    // Tier 1–3: Registration number (company_number) matching.
    // Never fuzzy-matched so 1-digit typos do not return unrelated companies.
    const cinLike = isCinLikeQuery(cleaned.collapsed);
    if (cinLike) {
      const cinQuery = normalizeCin(cleaned.collapsed);
      for (const item of indexed) {
        if (item.cinNormalized === cinQuery) {
          upsertMatch(matches, item, buildMatch(MATCH_TIERS.CIN_EXACT, 'company_number', 0));
        } else if (item.cinNormalized.startsWith(cinQuery)) {
          upsertMatch(matches, item, buildMatch(MATCH_TIERS.CIN_PREFIX, 'company_number', 0));
        } else if (item.cinNormalized.includes(cinQuery)) {
          upsertMatch(matches, item, buildMatch(MATCH_TIERS.CIN_SUBSTRING, 'company_number', 0));
        }
      }

      const ranked = [...matches.values()].sort(compareResults);
      const filtered = applyFilters(ranked, { state, status });
      return {
        status: 'ok',
        message: null,
        query: cleaned.collapsed,
        results: filtered,
        totalUnfilteredMatches: ranked.length,
        filterExcludedCount: ranked.length - filtered.length,
      };
    }

    const normalizedQuery = normalizeName(cleaned.collapsed);
    if (!normalizedQuery) {
      return {
        status: 'invalid',
        message: 'Please enter letters or numbers such as a company name, previous name, or CIN.',
        query: cleaned.collapsed,
        results: [],
        totalUnfilteredMatches: 0,
        filterExcludedCount: 0,
      };
    }

    // Prevent useless dumps when someone searches only "pvt ltd", "limited", or "india".
    if (isLegalBoilerplateOnly(normalizedQuery)) {
      return {
        status: 'boilerplate_only',
        message: `"${cleaned.collapsed}" is a common corporate term shared by many companies. Add a company name or sector (for example, "Quillon" or "Logistics").`,
        query: cleaned.collapsed,
        results: [],
        totalUnfilteredMatches: 0,
        filterExcludedCount: 0,
      };
    }

    const coreQuery = stripLegalSuffix(normalizedQuery);
    const queryTokens = tokenize(coreQuery || normalizedQuery);
    const significantTokens = getSignificantTokens(tokenize(normalizedQuery));
    const hasExactParensDiff = rawLower.includes('(') || rawLower.includes(')');

    // Tier 4–9: Deterministic matching on current name & previous name.
    for (const item of indexed) {
      // Exact current name match (tiny boost if punctuation like "(India)" matches verbatim).
      if (item.nameNormalized === normalizedQuery) {
        const verbatimBonus = item.nameRawLower === rawLower ? 0 : hasExactParensDiff ? 2 : 1;
        upsertMatch(
          matches,
          item,
          buildMatch(MATCH_TIERS.NAME_EXACT, 'name', verbatimBonus)
        );
      } else if (
        item.nameNormalized.startsWith(normalizedQuery) ||
        (coreQuery.length >= 3 && item.nameCore.startsWith(coreQuery))
      ) {
        const verbatimPrefixBonus = item.nameRawLower.startsWith(rawLower) ? 0 : 1;
        upsertMatch(
          matches,
          item,
          buildMatch(MATCH_TIERS.NAME_PREFIX, 'name', verbatimPrefixBonus)
        );
      }

      // Previous name exact & prefix match (handles "Pvt Ltd" <-> "Private Limited").
      if (item.oldNameNormalized) {
        if (item.oldNameNormalized === normalizedQuery) {
          const verbatimBonus = item.oldNameRawLower === rawLower ? 0 : 1;
          upsertMatch(
            matches,
            item,
            buildMatch(MATCH_TIERS.OLD_NAME_EXACT, 'old_name', verbatimBonus)
          );
        } else if (
          item.oldNameNormalized.startsWith(normalizedQuery) ||
          (coreQuery.length >= 3 && item.oldNameCore.startsWith(coreQuery))
        ) {
          upsertMatch(
            matches,
            item,
            buildMatch(MATCH_TIERS.OLD_NAME_PREFIX, 'old_name', 0)
          );
        }
      }

      // Order-independent all-token match (requires at least one significant token).
      if (significantTokens.length > 0) {
        if (tokensAllMatch(queryTokens, item.nameTokens)) {
          upsertMatch(
            matches,
            item,
            buildMatch(MATCH_TIERS.NAME_TOKEN_ALL, 'name', 0)
          );
        } else if (
          item.oldNameTokens.length > 0 &&
          tokensAllMatch(queryTokens, item.oldNameTokens)
        ) {
          upsertMatch(
            matches,
            item,
            buildMatch(MATCH_TIERS.OLD_NAME_TOKEN_ALL, 'old_name', 0)
          );
        }
      }
    }

    // Tier 10–11: Fuzzy fallback via Fuse.js only when deterministic tiers find nothing.
    // This guarantees zero noisy fuzzy pollution beneath exact matches.
    if (matches.size === 0 && significantTokens.length > 0) {
      runFuzzyFallback(matches, coreQuery || normalizedQuery, queryTokens);
    }

    const ranked = [...matches.values()].sort(compareResults);
    const filtered = applyFilters(ranked, { state, status });

    return {
      status: 'ok',
      message: null,
      query: cleaned.collapsed,
      results: filtered,
      totalUnfilteredMatches: ranked.length,
      filterExcludedCount: ranked.length - filtered.length,
    };
  }

  return { search, totalCount: indexed.length };
}
