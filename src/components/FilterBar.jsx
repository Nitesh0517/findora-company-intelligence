import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';

export default function FilterBar({
  states,
  statuses,
  selectedState,
  selectedStatus,
  hasActiveFilters,
  hasQuery,
  onStateChange,
  onStatusChange,
  onClearFilters,
  onResetAll,
}) {
  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2 sm:flex sm:items-center">
          <div>
            <label htmlFor="state-filter" className="sr-only">
              Filter by state
            </label>
            <select
              id="state-filter"
              value={selectedState}
              onChange={(e) => onStateChange(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-100 sm:min-w-[180px]"
            >
              <option value="">All states</option>
              {states.map((stateName) => (
                <option key={stateName} value={stateName}>
                  {stateName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="status-filter" className="sr-only">
              Filter by company status
            </label>
            <select
              id="status-filter"
              value={selectedStatus}
              onChange={(e) => onStatusChange(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-100 sm:min-w-[180px]"
            >
              <option value="">All statuses</option>
              {statuses.map((statusName) => (
                <option key={statusName} value={statusName}>
                  {statusName}
                </option>
              ))}
            </select>
          </div>
        </div>

        {(hasActiveFilters || hasQuery) && (
          <div className="flex items-center gap-2 self-start sm:self-auto">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onClearFilters}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                Clear filters
              </button>
            )}
            {hasQuery && hasActiveFilters && (
              <button
                type="button"
                onClick={onResetAll}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset all
              </button>
            )}
          </div>
        )}
      </div>

      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2" aria-label="Active filters">
          {selectedState && (
            <button
              type="button"
              onClick={() => onStateChange('')}
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-800 transition-colors hover:bg-blue-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span>State: {selectedState}</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
          {selectedStatus && (
            <button
              type="button"
              onClick={() => onStatusChange('')}
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-800 transition-colors hover:bg-blue-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span>Status: {selectedStatus}</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
