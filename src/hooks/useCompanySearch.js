import { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import companies from '../data/companies.json';
import { MAX_QUERY_LENGTH, PAGE_SIZE } from '../search/constants.js';
import { createSearchEngine } from '../search/engine.js';
import { getFilterOptions } from '../search/filters.js';

function readInitialParams(validStates, validStatuses) {
  if (typeof window === 'undefined') {
    return { query: '', state: '', status: '' };
  }
  const params = new URLSearchParams(window.location.search);
  const rawState = params.get('state') || '';
  const rawStatus = params.get('status') || '';
  return {
    query: params.get('q') || '',
    state: validStates.includes(rawState) ? rawState : '',
    status: validStatuses.includes(rawStatus) ? rawStatus : '',
  };
}

/**
 * Coordinates search engine execution, filter state, URL sync, and pagination.
 * Keeps React components thin and prevents unnecessary engine rebuilds.
 */
export function useCompanySearch() {
  const filterOptions = useMemo(() => getFilterOptions(companies), []);
  const engine = useMemo(() => createSearchEngine(companies), []);

  const initial = useMemo(
    () => readInitialParams(filterOptions.states, filterOptions.statuses),
    [filterOptions]
  );

  const [query, setQueryState] = useState(initial.query);
  const [selectedState, setSelectedState] = useState(initial.state);
  const [selectedStatus, setSelectedStatus] = useState(initial.status);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Lets urgent keystroke updates paint before running search ranking.
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery;

  // Keep URL query params in sync using deferredQuery and clamp oversized pastes
  // so typing stays smooth and huge strings are never written into browser history.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams();
    const trimmed = deferredQuery.trim();
    if (trimmed && trimmed.length <= MAX_QUERY_LENGTH) {
      params.set('q', trimmed);
    }
    if (selectedState) params.set('state', selectedState);
    if (selectedStatus) params.set('status', selectedStatus);

    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);
  }, [deferredQuery, selectedState, selectedStatus]);

  const searchOutcome = useMemo(
    () =>
      engine.search({
        query: deferredQuery,
        state: selectedState,
        status: selectedStatus,
      }),
    [engine, deferredQuery, selectedState, selectedStatus]
  );

  const setQuery = useCallback((value) => {
    setQueryState(value);
    setVisibleCount(PAGE_SIZE);
  }, []);

  const setStateFilter = useCallback((value) => {
    setSelectedState(value);
    setVisibleCount(PAGE_SIZE);
  }, []);

  const setStatusFilter = useCallback((value) => {
    setSelectedStatus(value);
    setVisibleCount(PAGE_SIZE);
  }, []);

  const clearFilters = useCallback(() => {
    setSelectedState('');
    setSelectedStatus('');
    setVisibleCount(PAGE_SIZE);
  }, []);

  const clearQuery = useCallback(() => {
    setQueryState('');
    setVisibleCount(PAGE_SIZE);
  }, []);

  const resetAll = useCallback(() => {
    setQueryState('');
    setSelectedState('');
    setSelectedStatus('');
    setVisibleCount(PAGE_SIZE);
  }, []);

  const showMore = useCallback(() => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  }, []);

  const visibleResults = useMemo(
    () => searchOutcome.results.slice(0, visibleCount),
    [searchOutcome.results, visibleCount]
  );

  const hasActiveFilters = Boolean(selectedState || selectedStatus);
  const hasQuery = Boolean(query.trim());
  const remainingCount = Math.max(0, searchOutcome.results.length - visibleResults.length);

  return {
    totalDatasetCount: engine.totalCount,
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
  };
}
