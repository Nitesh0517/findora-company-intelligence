import { AlertTriangle, FilterX, SearchX } from 'lucide-react';

export default function EmptyState({
  status,
  query,
  message,
  filterExcludedCount,
  hasActiveFilters,
  onClearFilters,
  onResetAll,
}) {
  if (status === 'too_long' || status === 'invalid' || status === 'boilerplate_only') {
    return (
      <div className="rounded-lg border border-amber-200 bg-amber-50/60 px-6 py-10 text-center">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-800">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2 className="mt-3 text-base font-semibold text-slate-900">
          {status === 'too_long'
            ? 'Search query is too long'
            : status === 'boilerplate_only'
              ? 'Add a more specific name'
              : 'Invalid search query'}
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">{message}</p>
        <div className="mt-5">
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Clear search
          </button>
        </div>
      </div>
    );
  }

  // Case 1: Matching companies exist, but active state/status filters hid them.
  if (filterExcludedCount > 0 && hasActiveFilters) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white px-6 py-10 text-center">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-700">
          <FilterX className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2 className="mt-3 text-base font-semibold text-slate-900">
          No matches with the selected filters
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
          We found <span className="font-semibold text-slate-900 tabular-nums">{filterExcludedCount}</span>{' '}
          {filterExcludedCount === 1 ? 'company' : 'companies'} matching{' '}
          {query ? <span className="font-medium text-slate-800">"{query}"</span> : 'your search'} outside
          the current state or status filter.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex h-9 items-center justify-center rounded-lg bg-blue-700 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1"
          >
            Show all {filterExcludedCount} {filterExcludedCount === 1 ? 'match' : 'matches'}
          </button>
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Reset all
          </button>
        </div>
      </div>
    );
  }

  // Case 2: Genuine zero-match query.
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-6 py-10 text-center">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500">
        <SearchX className="h-5 w-5" aria-hidden="true" />
      </div>
      <h2 className="mt-3 text-base font-semibold text-slate-900">
        No companies found
      </h2>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
        No registered name, previous name, or CIN matched{' '}
        <span className="font-medium text-slate-800">"{query}"</span>.
      </p>

      <ul className="mx-auto mt-4 max-w-sm space-y-1 text-left text-xs text-slate-500">
        <li>• Check the spelling or try just the main company word.</li>
        <li>• Searching a CIN? Ensure exact digits — CINs are not fuzzy-matched.</li>
        <li>• Try searching a former name if the company was renamed.</li>
      </ul>

      <div className="mt-5">
        <button
          type="button"
          onClick={onResetAll}
          className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          Reset search &amp; filters
        </button>
      </div>
    </div>
  );
}
