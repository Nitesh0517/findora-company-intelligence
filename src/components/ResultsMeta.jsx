export default function ResultsMeta({
  status,
  query,
  shownCount,
  totalMatches,
  totalDatasetCount,
  isStale,
}) {
  if (status === 'invalid' || status === 'too_long' || status === 'boilerplate_only') {
    return null;
  }

  let summary;
  if (status === 'idle') {
    summary =
      totalMatches === totalDatasetCount
        ? `Showing ${shownCount} of ${totalMatches} companies`
        : `Showing ${shownCount} of ${totalMatches} filtered companies`;
  } else if (totalMatches === 0) {
    summary = `0 matches for "${query}"`;
  } else if (shownCount < totalMatches) {
    summary = `Showing ${shownCount} of ${totalMatches} matches for "${query}"`;
  } else {
    summary = `${totalMatches} ${totalMatches === 1 ? 'match' : 'matches'} for "${query}"`;
  }

  return (
    <div
      className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3"
      aria-live="polite"
    >
      <p className="text-sm font-medium text-slate-700 tabular-nums">
        {summary}
        {isStale && <span className="ml-2 text-xs font-normal text-slate-400">Updating…</span>}
      </p>

      {totalMatches > 1 && (
        <span className="hidden text-xs text-slate-500 sm:inline">
          Sorted by relevance · Active first within tie
        </span>
      )}
    </div>
  );
}
