import { LEGAL_STOP_WORDS, MAX_QUERY_LENGTH } from './constants.js';

/**
 * Safely cleans raw user input without throwing on non-string values
 * and flags empty, symbol-only, or unusually long inputs.
 */
export function sanitizeQuery(rawInput) {
  const raw = typeof rawInput === 'string' ? rawInput : '';
  const trimmed = raw.trim();
  const collapsed = trimmed.replace(/\s+/g, ' ');

  if (collapsed.length === 0) {
    return {
      raw,
      collapsed: '',
      isEmpty: true,
      isTooLong: false,
      isInvalid: false,
    };
  }

  if (collapsed.length > MAX_QUERY_LENGTH) {
    return {
      raw,
      collapsed,
      isEmpty: false,
      isTooLong: true,
      isInvalid: false,
    };
  }

  const hasAlphanumeric = /[a-z0-9]/i.test(collapsed);
  return {
    raw,
    collapsed,
    isEmpty: false,
    isTooLong: false,
    isInvalid: !hasAlphanumeric,
  };
}

/**
 * Uppercases and strips harmless separators from a CIN / company_number query
 * so pasted values like "u16488-tg 1997 ptc100685" match verbatim records.
 */
export function normalizeCin(value) {
  if (typeof value !== 'string') return '';
  return value.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

/**
 * Expands abbreviated corporate suffixes found in old_name ("Pvt Ltd")
 * so queries using "Private Limited" still find them cleanly.
 */
export function expandLegalSuffixes(text) {
  return text
    .replace(/\bpvt\b/g, 'private')
    .replace(/\bltd\b/g, 'limited');
}

/**
 * Produces a canonical lowercase string for matching:
 * - removes parentheses around "(India)" and punctuation
 * - collapses repeated whitespace
 * - expands "pvt" / "ltd" abbreviations
 */
export function normalizeName(value) {
  if (typeof value !== 'string') return '';
  const cleaned = value
    .toLowerCase()
    .replace(/[().,/&_-]+/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return expandLegalSuffixes(cleaned);
}

/**
 * Strips trailing corporate legal suffixes so fuzzy matching scores focus
 * on distinguishing words (brand, sector, India) rather than "private limited".
 */
export function stripLegalSuffix(normalizedName) {
  if (!normalizedName) return '';
  return normalizedName
    .replace(/\s+(private\s+limited|limited)$/, '')
    .trim();
}

export function tokenize(normalizedText) {
  if (!normalizedText) return [];
  return normalizedText.split(' ').filter(Boolean);
}

/**
 * Filters out high-frequency boilerplate tokens like "private" or "limited".
 */
export function getSignificantTokens(tokens) {
  return tokens.filter((token) => !LEGAL_STOP_WORDS.has(token));
}

/**
 * Detects queries intended as a company registration number (CIN).
 * When true, the search engine skips fuzzy name matching so a 1-character
 * typo in a CIN does not falsely return a different legal entity.
 */
export function isCinLikeQuery(collapsedQuery) {
  if (!collapsedQuery) return false;

  // Strip harmless surrounding punctuation from pasted emails/PDFs (e.g. "U16488TG1997PTC100685!").
  const unwrapped = collapsedQuery.replace(/^[()[\]{}"'.,;:!?]+|[()[\]{}"'.,;:!?]+$/g, '');
  if (!unwrapped) return false;

  // Reject queries containing obvious prose/multi-word names.
  const compact = unwrapped.replace(/[\s\-_/]+/g, '');
  if (!/^[a-z0-9]+$/i.test(compact)) return false;

  // Full or prefix CIN (e.g., U16488, U16488TG1997PTC100685)
  if (/^[ul]\d{2,}/i.test(compact)) return true;

  // Entity-code segment + digits (e.g., PTC100000, PLC100137)
  if (/(ptc|plc|opc|npl|gap|goi|sgc|flc|ull|ftc)\d{3,}/i.test(compact)) return true;

  // State code + incorporation year (e.g., TG1997, MH2020, DL2015)
  if (/^[a-z]{2}\d{4}$/i.test(compact)) return true;

  // Incorporation year + entity code (e.g., 1997PTC, 2023PLC)
  if (/^\d{4}(ptc|plc|opc|npl|gap|goi|sgc|flc|ull|ftc)$/i.test(compact)) return true;

  // Pure numeric suffix / serial fragment (e.g., 157129, 100000, 12345)
  if (/^\d{4,}$/.test(compact)) return true;

  return false;
}

/**
 * True when the user only typed corporate boilerplate (e.g. "Pvt Ltd", "India",
 * "India Private Limited") with no distinguishing company or sector name.
 */
export function isLegalBoilerplateOnly(normalizedQuery) {
  const tokens = tokenize(normalizedQuery);
  if (tokens.length === 0) return false;
  return tokens.every((token) => LEGAL_STOP_WORDS.has(token));
}

/**
 * Computes optimal-string-alignment Damerau-Levenshtein distance with early exit.
 * Treats adjacent character transpositions (e.g. "qiullon" -> "quillon") as 1 edit.
 * Returns Infinity if the distance exceeds maxDistance.
 */
export function damerauLevenshtein(a, b, maxDistance = 2) {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > maxDistance) return Infinity;

  const rows = a.length + 1;
  const cols = b.length + 1;
  const dp = Array.from({ length: rows }, () => new Array(cols).fill(0));

  for (let i = 0; i < rows; i += 1) dp[i][0] = i;
  for (let j = 0; j < cols; j += 1) dp[0][j] = j;

  for (let i = 1; i < rows; i += 1) {
    let rowMin = dp[i][0];
    for (let j = 1; j < cols; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, dp[i - 2][j - 2] + 1);
      }
      dp[i][j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDistance) return Infinity;
  }

  const distance = dp[a.length][b.length];
  return distance <= maxDistance ? distance : Infinity;
}

/**
 * Strips misspelled trailing legal suffixes (e.g. "Private Limtied", "Privte Limited")
 * during fuzzy fallback only, so typos in boilerplate don't hide real brand matches.
 */
export function stripApproxLegalSuffixTokens(tokens) {
  if (tokens.length <= 1) return tokens;
  const copy = [...tokens];

  while (copy.length > 1) {
    const last = copy[copy.length - 1];
    const isApproxLimited =
      last === 'limited' || (last.length >= 5 && damerauLevenshtein(last, 'limited', 2) <= 2);
    const isApproxPrivate =
      last === 'private' || (last.length >= 5 && damerauLevenshtein(last, 'private', 2) <= 2);

    if (isApproxLimited || isApproxPrivate) {
      copy.pop();
    } else {
      break;
    }
  }

  return copy;
}

/**
 * Precomputes search-only fields once per company while keeping the original
 * CSV record untouched inside `raw`.
 */
export function prepareCompanyRecord(company) {
  const cinNormalized = normalizeCin(company.company_number);
  const nameRawLower = company.name.toLowerCase();
  const nameNormalized = normalizeName(company.name);
  const nameCore = stripLegalSuffix(nameNormalized);
  const nameTokens = tokenize(nameNormalized);

  const oldNameRawLower = company.old_name ? company.old_name.toLowerCase() : '';
  const oldNameNormalized = normalizeName(company.old_name);
  const oldNameCore = stripLegalSuffix(oldNameNormalized);
  const oldNameTokens = tokenize(oldNameNormalized);

  return {
    raw: company,
    cinNormalized,
    nameRawLower,
    nameNormalized,
    nameCore,
    nameTokens,
    nameCoreTokens: tokenize(nameCore),
    oldNameRawLower,
    oldNameNormalized,
    oldNameCore,
    oldNameTokens,
    oldNameCoreTokens: tokenize(oldNameCore),
  };
}
