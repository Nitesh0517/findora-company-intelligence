import { useEffect, useRef } from 'react';
import { AlertCircle, Search, X } from 'lucide-react';
import { MAX_QUERY_LENGTH } from '../search/constants.js';

export default function SearchBar({ query, onChange, onClear, status, message }) {
  const inputRef = useRef(null);

  useEffect(() => {
    function handleKeyDown(event) {
      const target = event.target;
      const isTypingField =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (event.key === '/' && !isTypingField && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showWarning = status === 'too_long' || status === 'invalid' || status === 'boilerplate_only';

  return (
    <div className="space-y-2">
      <label htmlFor="company-search" className="sr-only">
        Search companies by registered name, previous name, or CIN
      </label>

      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3.5 h-5 w-5 text-slate-400"
          aria-hidden="true"
        />

        <input
          ref={inputRef}
          id="company-search"
          type="search"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && query) {
              e.preventDefault();
              onClear();
            }
          }}
          autoComplete="off"
          spellCheck="false"
          placeholder="Search by registered name, previous name, or CIN..."
          className={`h-12 w-full rounded-lg border bg-white pl-11 pr-20 text-base text-slate-900 shadow-xs placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 sm:h-13 ${
            showWarning
              ? 'border-amber-400 focus:border-amber-500 focus:ring-amber-200'
              : 'border-slate-300 hover:border-slate-400 focus:border-blue-700 focus:ring-blue-100'
          }`}
        />

        <div className="absolute right-2.5 flex items-center gap-1.5">
          {query ? (
            <button
              type="button"
              onClick={() => {
                onClear();
                inputRef.current?.focus();
              }}
              aria-label="Clear search query"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <kbd
              className="hidden h-6 min-w-6 items-center justify-center rounded border border-slate-200 bg-slate-50 px-1.5 font-mono text-[11px] font-medium text-slate-500 sm:inline-flex"
              aria-hidden="true"
            >
              /
            </kbd>
          )}
        </div>
      </div>

      {showWarning && message ? (
        <p role="alert" className="flex items-start gap-1.5 text-xs font-medium text-amber-800">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </p>
      ) : (
        <p className="text-xs text-slate-500">
          Supports exact &amp; misspelled names, former names (including <span className="font-medium text-slate-600">Pvt Ltd</span> / <span className="font-medium text-slate-600">Private Limited</span>), and full or partial CINs. Max {MAX_QUERY_LENGTH} characters.
        </p>
      )}
    </div>
  );
}
