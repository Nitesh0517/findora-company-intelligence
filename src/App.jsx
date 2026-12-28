import Header from './components/Header.jsx';
import SearchBar from './components/SearchBar.jsx';
import FilterBar from './components/FilterBar.jsx';
import ResultsMeta from './components/ResultsMeta.jsx';
import ResultList from './components/ResultList.jsx';
import EmptyState from './components/EmptyState.jsx';
import Footer from './components/Footer.jsx';
import { useCompanySearch } from './hooks/useCompanySearch.js';

export default function App() {
  const {
    totalDatasetCount,
    filterOptions,
    query,
    selectedState,
    selectedStatus,
    hasActiveFilters,
    hasQuery,
    isStale,
    searchOutcome,
    visibleResults,
    remainingCount,
    setQuery,
    setStateFilter,
    setStatusFilter,
    clearFilters,
    clearQuery,
    resetAll,
    showMore,
  } = useCompanySearch();

  const isWarningStatus =
    searchOutcome.status === 'invalid' ||
    searchOutcome.status === 'too_long' ||
    searchOutcome.status === 'boilerplate_only';

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header totalCount={totalDatasetCount} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <section aria-label="Company search" className="space-y-4">
          <div className="space-y-1">
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              Search Indian Companies
            </h1>
            <p className="text-sm text-slate-600">
              Look up official corporate details across current names, previous names, and registration numbers.
            </p>
          </div>

          <SearchBar
            query={query}
            onChange={setQuery}
            onClear={clearQuery}
            status={searchOutcome.status}
            message={searchOutcome.message}
          />

          <FilterBar
            states={filterOptions.states}
            statuses={filterOptions.statuses}
            selectedState={selectedState}
            selectedStatus={selectedStatus}
            hasActiveFilters={hasActiveFilters}
            hasQuery={hasQuery}
            onStateChange={setStateFilter}
            onStatusChange={setStatusFilter}
            onClearFilters={clearFilters}
            onResetAll={resetAll}
          />
        </section>

        <section aria-label="Search results" className="mt-6 space-y-4">
          <ResultsMeta
            status={searchOutcome.status}
            query={searchOutcome.query}
            shownCount={visibleResults.length}
            totalMatches={searchOutcome.results.length}
            totalDatasetCount={totalDatasetCount}
            isStale={isStale}
          />

          {isWarningStatus || searchOutcome.results.length === 0 ? (
            <EmptyState
              status={searchOutcome.status}
              query={searchOutcome.query}
              message={searchOutcome.message}
              filterExcludedCount={searchOutcome.filterExcludedCount}
              hasActiveFilters={hasActiveFilters}
              onClearFilters={clearFilters}
              onResetAll={resetAll}
            />
          ) : (
            <ResultList
              results={visibleResults}
              query={searchOutcome.query}
              remainingCount={remainingCount}
              onShowMore={showMore}
            />
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
