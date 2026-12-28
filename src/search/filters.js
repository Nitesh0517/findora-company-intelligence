const MONTH_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const indianNumberFormatter = new Intl.NumberFormat('en-IN');

/**
 * Derives unique filter values directly from the dataset so options
 * never drift out of sync with the underlying CSV.
 */
export function getFilterOptions(companies) {
  const statesSet = new Set();
  const statusesSet = new Set();

  for (const company of companies) {
    if (company.state) statesSet.add(company.state);
    if (company.status) statusesSet.add(company.status);
  }

  return {
    states: [...statesSet].sort((a, b) => a.localeCompare(b)),
    statuses: [...statusesSet].sort((a, b) => a.localeCompare(b)),
  };
}

/**
 * Applies state and status filters using logical AND.
 * Supports either raw company objects or `{ company, match }` search results.
 */
export function applyFilters(items, { state = '', status = '' } = {}) {
  if (!state && !status) return items;

  return items.filter((item) => {
    const company = item.company || item;
    if (state && company.state !== state) return false;
    if (status && company.status !== status) return false;
    return true;
  });
}

/**
 * Formats paid-up capital in concise Indian units (Cr / L).
 * Every record in this dataset is an exact multiple of ₹1,00,000, so
 * formatting in Lakhs / Crores preserves full precision while scanning faster.
 */
export function formatCapitalInr(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '—';

  if (amount >= 10_000_000) {
    const crores = amount / 10_000_000;
    const formatted = Number.isInteger(crores)
      ? crores.toString()
      : crores.toFixed(2).replace(/0$/, '');
    return `₹${formatted} Cr`;
  }

  if (amount >= 100_000) {
    const lakhs = amount / 100_000;
    const formatted = Number.isInteger(lakhs)
      ? lakhs.toString()
      : lakhs.toFixed(2).replace(/\.?0+$/, '');
    return `₹${formatted} L`;
  }

  return `₹${indianNumberFormatter.format(amount)}`;
}

/**
 * Full exact Indian rupee representation (used for accessible tooltips).
 */
export function formatCapitalExact(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '—';
  return `₹${indianNumberFormatter.format(amount)}`;
}

/**
 * Formats ISO date strings ("YYYY-MM-DD") without timezone shift bugs.
 */
export function formatIncorporatedDate(isoDate) {
  if (typeof isoDate !== 'string') return '—';
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;

  const year = match[1];
  const monthIdx = Number.parseInt(match[2], 10) - 1;
  const day = match[3];
  const month = MONTH_SHORT[monthIdx];
  return month ? `${day} ${month} ${year}` : isoDate;
}
