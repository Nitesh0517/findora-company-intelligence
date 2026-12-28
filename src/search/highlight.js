/**
 * Safe plain-string highlight segmenter.
 * Returns React-ready [{ text, matched }] segments without RegExp construction
 * or dangerouslySetInnerHTML, eliminating both ReDoS and XSS risk.
 */
const ALIAS_MAP = {
  private: ['private', 'pvt'],
  limited: ['limited', 'ltd'],
  pvt: ['pvt', 'private'],
  ltd: ['ltd', 'limited'],
};

function expandHighlightTerms(rawQuery) {
  if (typeof rawQuery !== 'string') return [];

  const tokens = rawQuery
    .toLowerCase()
    .replace(/[().,/&_-]+/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length >= 2);

  const expanded = new Set();
  for (const token of tokens) {
    expanded.add(token);
    const aliases = ALIAS_MAP[token];
    if (aliases) {
      for (const alias of aliases) expanded.add(alias);
    }
  }

  return [...expanded].sort((a, b) => b.length - a.length);
}

export function splitHighlightSegments(text, rawQuery) {
  if (!text) return [];
  const terms = expandHighlightTerms(rawQuery);
  if (terms.length === 0) {
    return [{ text, matched: false }];
  }

  const lower = text.toLowerCase();
  const ranges = [];

  for (const term of terms) {
    let start = 0;
    while (start < lower.length) {
      const idx = lower.indexOf(term, start);
      if (idx === -1) break;
      ranges.push([idx, idx + term.length]);
      start = idx + term.length;
    }
  }

  if (ranges.length === 0) {
    return [{ text, matched: false }];
  }

  // Sort and merge overlapping/adjacent intervals.
  ranges.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const merged = [ranges[0]];
  for (let i = 1; i < ranges.length; i += 1) {
    const prev = merged[merged.length - 1];
    const curr = ranges[i];
    if (curr[0] <= prev[1]) {
      prev[1] = Math.max(prev[1], curr[1]);
    } else {
      merged.push(curr);
    }
  }

  const segments = [];
  let cursor = 0;
  for (const [start, end] of merged) {
    if (cursor < start) {
      segments.push({ text: text.slice(cursor, start), matched: false });
    }
    segments.push({ text: text.slice(start, end), matched: true });
    cursor = end;
  }

  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), matched: false });
  }

  return segments;
}
