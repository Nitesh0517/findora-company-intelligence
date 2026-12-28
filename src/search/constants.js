export const MAX_QUERY_LENGTH = 80;
export const MAX_FUZZY_QUERY_LENGTH = 48;
export const PAGE_SIZE = 20;

export const STATUS_PRIORITY = Object.freeze({
  Active: 0,
  Amalgamated: 1,
  'Under Liquidation': 2,
  'Strike Off': 3,
});

/**
 * Corporate boilerplate words that appear on hundreds of companies.
 * Used to avoid returning meaningless hits when someone only types "pvt ltd"
 * and to keep fuzzy matching focused on distinguishing words.
 */
export const LEGAL_STOP_WORDS = new Set([
  'private',
  'limited',
  'pvt',
  'ltd',
  'india',
]);

/**
 * Lower tier number = higher relevance rank.
 * Keeping tiers explicit makes ranking deterministic and easy to explain.
 */
export const MATCH_TIERS = Object.freeze({
  NONE: 0,
  CIN_EXACT: 1,
  CIN_PREFIX: 2,
  CIN_SUBSTRING: 3,
  NAME_EXACT: 4,
  NAME_PREFIX: 5,
  OLD_NAME_EXACT: 6,
  OLD_NAME_PREFIX: 7,
  NAME_TOKEN_ALL: 8,
  OLD_NAME_TOKEN_ALL: 9,
  NAME_FUZZY: 10,
  OLD_NAME_FUZZY: 11,
});

export const MATCH_LABELS = Object.freeze({
  [MATCH_TIERS.CIN_EXACT]: 'Exact CIN match',
  [MATCH_TIERS.CIN_PREFIX]: 'CIN prefix match',
  [MATCH_TIERS.CIN_SUBSTRING]: 'Partial CIN match',
  [MATCH_TIERS.NAME_EXACT]: 'Exact name match',
  [MATCH_TIERS.NAME_PREFIX]: 'Name prefix match',
  [MATCH_TIERS.OLD_NAME_EXACT]: 'Matched previous name',
  [MATCH_TIERS.OLD_NAME_PREFIX]: 'Matched previous name',
  [MATCH_TIERS.NAME_TOKEN_ALL]: 'Matched all words',
  [MATCH_TIERS.OLD_NAME_TOKEN_ALL]: 'Matched previous name',
  [MATCH_TIERS.NAME_FUZZY]: 'Approximate name match',
  [MATCH_TIERS.OLD_NAME_FUZZY]: 'Approximate previous name',
});
