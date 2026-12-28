import { describe, expect, it } from 'vitest';
import companies from '../src/data/companies.json' with { type: 'json' };
import { createSearchEngine } from '../src/search/engine.js';
import { MATCH_TIERS } from '../src/search/constants.js';
import { formatCapitalInr, formatIncorporatedDate, getFilterOptions } from '../src/search/filters.js';

const engine = createSearchEngine(companies);

function cins(results) {
  return results.map((r) => r.company.company_number);
}

describe('FileSure search engine (real 600-company dataset)', () => {
  it('loads all 600 companies with derived filter options', () => {
    const options = getFilterOptions(companies);
    expect(companies).toHaveLength(600);
    expect(options.states).toHaveLength(10);
    expect(options.statuses).toEqual([
      'Active',
      'Amalgamated',
      'Strike Off',
      'Under Liquidation',
    ]);
  });

  it('matches exact registered company name and orders Active ahead of non-active', () => {
    const res = engine.search({ query: 'Quillon Agro India Private Limited' });
    expect(res.status).toBe('ok');
    expect(cins(res.results)).toEqual([
      'U91543WB1991PTC100411', // Active
      'U63545DL2023PTC158499', // Under Liquidation
    ]);
    expect(res.results[0].match.tier).toBe(MATCH_TIERS.NAME_EXACT);
  });

  it('is case-insensitive', () => {
    const lower = engine.search({ query: 'quillon agro india private limited' });
    const upper = engine.search({ query: 'QUILLON AGRO INDIA PRIVATE LIMITED' });
    expect(cins(lower.results)).toEqual(cins(upper.results));
  });

  it('matches previous name verbatim AND when expanding Pvt Ltd <-> Private Limited', () => {
    const exactOld = engine.search({ query: 'Everline Foods Pvt Ltd' });
    const expandedOld = engine.search({ query: 'Everline Foods Private Limited' });

    expect(cins(exactOld.results)).toEqual(['U91543WB1991PTC100411']);
    expect(exactOld.results[0].match.matchedField).toBe('old_name');
    expect(exactOld.results[0].match.label).toBe('Matched previous name');

    expect(cins(expandedOld.results)).toEqual(['U91543WB1991PTC100411']);
    expect(expandedOld.results[0].match.matchedField).toBe('old_name');
  });

  it('ranks current name exact matches ahead of previous name exact matches', () => {
    const res = engine.search({ query: 'Harbourly Electricals Private Limited' });
    const list = cins(res.results);

    expect(list[0]).toBe('U78609RJ2019PTC145210'); // Current exact match
    expect(res.results[0].match.matchedField).toBe('name');

    expect(list).toContain('U16488TG1997PTC100685'); // Exact old_name match
    expect(list).toContain('U80635KL2019PTC169733'); // Pvt Ltd normalized old_name match
    expect(list.indexOf('U78609RJ2019PTC145210')).toBeLessThan(
      list.indexOf('U16488TG1997PTC100685')
    );
    expect(list.indexOf('U78609RJ2019PTC145210')).toBeLessThan(
      list.indexOf('U80635KL2019PTC169733')
    );
  });

  it('matches cross-field Udayan Healthcare Limited current and previous entities without duplicates', () => {
    const res = engine.search({ query: 'Udayan Healthcare Limited' });
    const list = cins(res.results);

    expect(new Set(list).size).toBe(list.length);
    expect(list.slice(0, 2)).toEqual([
      'U36867UP2001PLC136990', // alphabetical CIN tie-breaker (both Active)
      'U42279DL2015PLC104384',
    ]);
    expect(list).toContain('U86586MH2014PLC102740');
    const oldMatch = res.results.find((r) => r.company.company_number === 'U86586MH2014PLC102740');
    expect(oldMatch.match.matchedField).toBe('old_name');
  });

  it('handles (India) parentheses normalization with verbatim tie-break', () => {
    const plain = engine.search({ query: 'Indrayani Packaging India Private Limited' });
    expect(cins(plain.results)).toEqual([
      'U80723TN2002PTC165623', // plain India ranks first
      'U89691DL2001PTC106302', // (India) still found
    ]);

    const parens = engine.search({ query: 'Indrayani Packaging (India) Private Limited' });
    expect(cins(parens.results)).toEqual([
      'U89691DL2001PTC106302', // (India) ranks first when user typed parens
      'U80723TN2002PTC165623',
    ]);
  });

  it('matches CIN exactly, with separators/lowercase, and by prefix or substring', () => {
    expect(cins(engine.search({ query: 'U16488TG1997PTC100685' }).results)).toEqual([
      'U16488TG1997PTC100685',
    ]);
    expect(cins(engine.search({ query: 'u16488-tg 1997 ptc100685' }).results)).toEqual([
      'U16488TG1997PTC100685',
    ]);
    expect(cins(engine.search({ query: 'U16488' }).results)).toEqual([
      'U16488TG1997PTC100685',
    ]);
    expect(cins(engine.search({ query: '157129' }).results)).toEqual([
      'U98736TG2000PTC157129',
    ]);
    expect(cins(engine.search({ query: 'PTC100000' }).results)).toEqual([
      'U63241UP2023PTC100000',
    ]);
  });

  it('does NOT fuzzy-match a 1-character typo in a CIN', () => {
    const res = engine.search({ query: 'U16488TG1997PTC100686' });
    expect(res.status).toBe('ok');
    expect(res.results).toHaveLength(0);
  });

  it('supports order-independent partial multi-word matching', () => {
    const res = engine.search({ query: 'Logistics Manthan' });
    expect(res.results.length).toBe(7);
    expect(res.results.every((r) => r.company.name.includes('Manthan') && r.company.name.includes('Logistics'))).toBe(true);
  });

  it('handles spelling mistakes cleanly without leaking unrelated brands', () => {
    const chandika = engine.search({ query: 'Chnadika Textlies' });
    expect(chandika.results.length).toBeGreaterThan(0);
    expect(chandika.results.every((r) => r.company.name.includes('Chandika Textiles'))).toBe(true);

    const zephyrus = engine.search({ query: 'Zephyrs Logistcs' });
    expect(cins(zephyrus.results)).toEqual([
      'U43191KA2020PTC101644', // current name: Zephyrus Logistics Private Limited
      'U57492WB1988PTC158362', // old_name: Zephyrus Logistics Pvt Ltd
    ]);
    expect(zephyrus.results[0].match.matchedField).toBe('name');
    expect(zephyrus.results[1].match.matchedField).toBe('old_name');

    const vasundhra = engine.search({ query: 'Vasundhara Chemicls' });
    expect(vasundhra.results.length).toBeGreaterThan(0);
    expect(vasundhra.results.every((r) => r.company.name.includes('Vasundhra Chemicals'))).toBe(true);
  });

  it('supports fuzzy matching on misspelled previous names', () => {
    const res = engine.search({ query: 'Everlne Fods' });
    expect(cins(res.results)).toContain('U91543WB1991PTC100411');
  });

  it('keeps identical (name, state, status) companies distinct', () => {
    const res = engine.search({
      query: 'Manthan Logistics Private Limited',
      state: 'Telangana',
      status: 'Active',
    });
    expect(cins(res.results)).toEqual([
      'U16488TG1997PTC100685',
      'U98736TG2000PTC157129',
    ]);
  });

  it('combines state and status filters without a search query', () => {
    const res = engine.search({
      query: '',
      state: 'Maharashtra',
      status: 'Under Liquidation',
    });
    expect(res.status).toBe('idle');
    expect(res.results).toHaveLength(12);
    expect(res.results.every((r) => r.company.state === 'Maharashtra' && r.company.status === 'Under Liquidation')).toBe(true);
  });

  it('reports filterExcludedCount when filters hide matching companies', () => {
    const res = engine.search({
      query: 'Quillon Agro India Private Limited',
      state: 'Kerala',
    });
    expect(res.status).toBe('ok');
    expect(res.results).toHaveLength(0);
    expect(res.totalUnfilteredMatches).toBe(2);
    expect(res.filterExcludedCount).toBe(2);
  });

  it('recovers from typos inside the trailing legal suffix', () => {
    const res = engine.search({ query: 'Quillon Agro India Private Limtied' });
    expect(cins(res.results)).toEqual([
      'U91543WB1991PTC100411',
      'U63545DL2023PTC158499',
    ]);
  });

  it('recovers full recall on single-word deletions including "... India" records', () => {
    const expectedQuillon = companies
      .filter((c) => c.name.includes('Quillon') || c.old_name.includes('Quillon'))
      .map((c) => c.company_number)
      .sort();
    const actualQullon = cins(engine.search({ query: 'Qullon' }).results).sort();
    expect(expectedQuillon).toHaveLength(31);
    expect(actualQullon).toEqual(expectedQuillon);
  });

  it('recovers all 25 brand transpositions and all 12 sector transpositions without leaks', () => {
    const brands = [...new Set(companies.map((c) => c.name.split(' ')[0]))];
    for (const brand of brands) {
      const transposed = brand[0] + brand[2] + brand[1] + brand.slice(3);
      const expected = companies
        .filter((c) => c.name.toLowerCase().includes(brand.toLowerCase()) || c.old_name.toLowerCase().includes(brand.toLowerCase()))
        .map((c) => c.company_number)
        .sort();
      const actual = cins(engine.search({ query: transposed }).results).sort();
      expect(actual).toEqual(expected);
    }

    const sectors = [...new Set(companies.map((c) => c.name.split(' ')[1]))];
    for (const sector of sectors) {
      const transposed = sector[0] + sector[2] + sector[1] + sector.slice(3);
      const expected = companies
        .filter((c) => c.name.toLowerCase().includes(sector.toLowerCase()) || c.old_name.toLowerCase().includes(sector.toLowerCase()))
        .map((c) => c.company_number)
        .sort();
      const actual = cins(engine.search({ query: transposed }).results).sort();
      expect(actual).toEqual(expected);
    }
  });

  it('matches state-year and year-entity partial CIN fragments', () => {
    const tg1997 = engine.search({ query: 'TG1997' });
    expect(tg1997.results).toHaveLength(4);
    expect(tg1997.results.every((r) => r.company.company_number.includes('TG1997'))).toBe(true);

    const y1997ptc = engine.search({ query: '1997PTC' });
    expect(y1997ptc.results).toHaveLength(21);
    expect(y1997ptc.results.every((r) => r.company.company_number.includes('1997PTC'))).toBe(true);
  });

  it('matches pasted CINs with surrounding punctuation', () => {
    expect(cins(engine.search({ query: 'u16488tg1997ptc100685!' }).results)).toEqual([
      'U16488TG1997PTC100685',
    ]);
  });

  it('handles empty, invalid, boilerplate-only, no-match, and long inputs gracefully', () => {
    expect(engine.search({ query: '   ' }).status).toBe('idle');
    expect(engine.search({ query: '!!!@@@' }).status).toBe('invalid');
    expect(engine.search({ query: 'Pvt Ltd' }).status).toBe('boilerplate_only');
    expect(engine.search({ query: 'India' }).status).toBe('boilerplate_only');
    expect(engine.search({ query: 'India Private Limited' }).status).toBe('boilerplate_only');
    expect(engine.search({ query: '(India)' }).status).toBe('boilerplate_only');
    expect(engine.search({ query: '12345' }).results).toHaveLength(0);
    expect(engine.search({ query: 'zzzzqqqq' }).results).toHaveLength(0);
    expect(engine.search({ query: 'a'.repeat(1500) }).status).toBe('too_long');
  });

  it('never returns duplicate company_number entries', () => {
    for (const query of ['Nilgirica', 'Manthan', 'Harbourly Electricals', 'Rangoliya Steels', 'Udayan']) {
      const res = engine.search({ query });
      const ids = cins(res.results);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
});

describe('formatters', () => {
  it('formats paid_up_capital_inr in concise Indian units', () => {
    expect(formatCapitalInr(42900000)).toBe('₹4.29 Cr');
    expect(formatCapitalInr(1500000)).toBe('₹15 L');
    expect(formatCapitalInr(200000)).toBe('₹2 L');
  });

  it('formats ISO incorporated dates without timezone drift', () => {
    expect(formatIncorporatedDate('2023-07-22')).toBe('22 Jul 2023');
    expect(formatIncorporatedDate('1991-10-04')).toBe('04 Oct 1991');
  });
});
