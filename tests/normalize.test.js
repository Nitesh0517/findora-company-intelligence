import { describe, expect, it } from 'vitest';
import {
  damerauLevenshtein,
  isCinLikeQuery,
  isLegalBoilerplateOnly,
  normalizeCin,
  normalizeName,
  sanitizeQuery,
  stripLegalSuffix,
} from '../src/search/normalize.js';
import { splitHighlightSegments } from '../src/search/highlight.js';

describe('sanitizeQuery', () => {
  it('handles empty, whitespace, and non-string inputs', () => {
    expect(sanitizeQuery('').isEmpty).toBe(true);
    expect(sanitizeQuery('   \n\t  ').isEmpty).toBe(true);
    expect(sanitizeQuery(null).isEmpty).toBe(true);
    expect(sanitizeQuery(undefined).isEmpty).toBe(true);
  });

  it('flags punctuation-only inputs as invalid', () => {
    expect(sanitizeQuery('!!!@@@---').isInvalid).toBe(true);
    expect(sanitizeQuery('(...)').isInvalid).toBe(true);
  });

  it('flags unusually long inputs cleanly', () => {
    const longQuery = 'a'.repeat(120);
    const result = sanitizeQuery(longQuery);
    expect(result.isTooLong).toBe(true);
    expect(result.collapsed.length).toBe(120);
  });

  it('collapses internal whitespace and newlines', () => {
    expect(sanitizeQuery('  Quillon\n   Agro\tIndia  ').collapsed).toBe('Quillon Agro India');
  });
});

describe('normalize helpers', () => {
  it('normalizes CIN separators and casing', () => {
    expect(normalizeCin('u16488-tg 1997 ptc/100685')).toBe('U16488TG1997PTC100685');
  });

  it('normalizes parentheses and expands Pvt Ltd', () => {
    expect(normalizeName('Everline Foods Pvt Ltd')).toBe('everline foods private limited');
    expect(normalizeName('Indrayani Packaging (India) Private Limited')).toBe(
      'indrayani packaging india private limited'
    );
  });

  it('strips trailing legal suffixes for fuzzy core matching', () => {
    expect(stripLegalSuffix('quillon agro india private limited')).toBe('quillon agro india');
    expect(stripLegalSuffix('nilgirica foods limited')).toBe('nilgirica foods');
  });

  it('detects CIN-like queries accurately without catching normal names', () => {
    expect(isCinLikeQuery('U16488TG1997PTC100685')).toBe(true);
    expect(isCinLikeQuery('u16488-tg 1997 ptc100685')).toBe(true);
    expect(isCinLikeQuery('U16488')).toBe(true);
    expect(isCinLikeQuery('PTC100000')).toBe(true);
    expect(isCinLikeQuery('157129')).toBe(true);

    expect(isCinLikeQuery('Manthan Logistics')).toBe(false);
    expect(isCinLikeQuery('Quillon Agro India Private Limited')).toBe(false);
    expect(isCinLikeQuery('Everline Foods Pvt Ltd')).toBe(false);
  });

  it('identifies corporate boilerplate-only queries including India', () => {
    expect(isLegalBoilerplateOnly(normalizeName('Pvt Ltd'))).toBe(true);
    expect(isLegalBoilerplateOnly(normalizeName('Private Limited'))).toBe(true);
    expect(isLegalBoilerplateOnly(normalizeName('India'))).toBe(true);
    expect(isLegalBoilerplateOnly(normalizeName('(India)'))).toBe(true);
    expect(isLegalBoilerplateOnly(normalizeName('India Private Limited'))).toBe(true);
    expect(isLegalBoilerplateOnly(normalizeName('Quillon Pvt Ltd'))).toBe(false);
  });

  it('detects pasted CINs with trailing punctuation', () => {
    expect(isCinLikeQuery('u16488tg1997ptc100685!')).toBe(true);
    expect(isCinLikeQuery('(U16488TG1997PTC100685).')).toBe(true);
  });

  it('detects state-year and year-entity CIN fragments', () => {
    expect(isCinLikeQuery('TG1997')).toBe(true);
    expect(isCinLikeQuery('mh2020')).toBe(true);
    expect(isCinLikeQuery('1997PTC')).toBe(true);
    expect(isCinLikeQuery('2023plc')).toBe(true);
  });

  it('computes Damerau-Levenshtein distance treating adjacent swaps as 1 edit', () => {
    expect(damerauLevenshtein('qiullon', 'quillon', 2)).toBe(1);
    expect(damerauLevenshtein('argo', 'agro', 1)).toBe(1);
    expect(damerauLevenshtein('qullon', 'quillon', 1)).toBe(1);
    expect(damerauLevenshtein('aarohan', 'manthan', 2)).toBe(Infinity);
  });
});

describe('splitHighlightSegments', () => {
  it('highlights safely without crashing on regex special characters', () => {
    const segments = splitHighlightSegments('Indrayani Packaging (India) Private Limited', '(India) [test]*?');
    expect(segments.some((s) => s.matched && s.text === 'India')).toBe(true);
    expect(segments.map((s) => s.text).join('')).toBe('Indrayani Packaging (India) Private Limited');
  });

  it('highlights Pvt Ltd when user typed Private Limited', () => {
    const segments = splitHighlightSegments('Everline Foods Pvt Ltd', 'Everline Foods Private Limited');
    expect(segments.filter((s) => s.matched).map((s) => s.text)).toEqual([
      'Everline',
      'Foods',
      'Pvt',
      'Ltd',
    ]);
  });
});
