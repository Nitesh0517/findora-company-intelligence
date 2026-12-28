import ResultCard from './ResultCard.jsx';

export default function ResultList({ results, query, remainingCount, onShowMore }) {
  return (
    <div className="space-y-3">
      <div className="space-y-3">
        {results.map(({ company, match }) => (
          <ResultCard
            key={company.company_number}
            company={company}
            match={match}
            query={query}
          />
        ))}
      </div>

      {remainingCount > 0 && (
        <div className="flex justify-center pt-3">
          <button
            type="button"
            onClick={onShowMore}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 tabular-nums"
          >
            Show more ({remainingCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
