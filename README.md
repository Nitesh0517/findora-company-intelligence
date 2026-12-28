# FileSure — Corporate Registry Search

A client-side company search application built for the FileSure take-home assignment over the provided dataset of **600 fictional Indian companies**. Designed for fast, accurate lookups by Chartered Accountants, lawyers, and business owners across desktop and mobile devices.

## Technology Stack

- **UI & Build:** React 19, Vite 6, JavaScript
- **Styling & Icons:** Tailwind CSS v4, Lucide React
- **Search:** Custom deterministic ranking engine + [Fuse.js](https://www.fusejs.io/) (fuzzy fallback only)
- **Testing:** Vitest

## Architecture

Search logic is separated cleanly from React components so normalization, ranking, filtering, and highlighting remain pure, deterministic, and independently testable:

```text
findora/
├── data/
│   └── companies.csv          # Untouched original source CSV
├── scripts/
│   └── prepare-data.js        # Schema validation & CSV-to-JSON generator
├── src/
│   ├── data/
│   │   └── companies.json     # Generated validated dataset (600 records)
│   ├── search/                # Pure JS search layer (no React imports)
│   │   ├── constants.js       # Guardrails, match tiers, labels, stop words
│   │   ├── normalize.js       # Input cleaning, CIN & suffix normalization
│   │   ├── filters.js         # Dynamic facets, AND filters, Indian formatters
│   │   ├── highlight.js       # Safe plain-string highlight segmenter (no RegExp/HTML)
│   │   └── engine.js          # Hybrid deterministic + Fuse.js search engine
│   ├── hooks/
│   │   └── useCompanySearch.js
│   ├── components/            # Modular, accessible UI components
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── FilterBar.jsx
│   │   ├── ResultsMeta.jsx
│   │   ├── ResultList.jsx
│   │   ├── ResultCard.jsx
│   │   ├── StatusBadge.jsx
│   │   ├── HighlightedText.jsx
│   │   ├── EmptyState.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
└── tests/
    ├── normalize.test.js
    └── search.test.js
```

## Dataset Integration

- **Source of truth:** `data/companies.csv` (kept untouched).
- **Build-time preparation:** `scripts/prepare-data.js` validates headers, column counts, CIN format, uniqueness, dates, and positive integer capital before writing `src/data/companies.json`.
- **Actual dataset schema (7 fields):**
  - `company_number` — 600 unique 21-character CIN-like identifiers
  - `name` — Registered name (424 unique exact names; 176 extra rows share an exact name)
  - `old_name` — Previous name (90 populated, 510 empty; uses both `Pvt Ltd` and `Private Limited`)
  - `state` — 10 states (derived dynamically for the filter dropdown)
  - `incorporated` — ISO date (`1985-01-05` to `2024-12-17`)
  - `status` — 4 statuses: `Active`, `Amalgamated`, `Strike Off`, `Under Liquidation`
  - `paid_up_capital_inr` — Integer values formatted concisely in INR (`Cr` / `L`) with exact rupee tooltips

## Search & Filtering Functionality

1. **Multi-tier hybrid ranking (deduplicated by `company_number`):**
   - `CIN exact` → `CIN prefix` → `CIN substring`
   - `name exact` → `name prefix`
   - `old_name exact` → `old_name prefix`
   - `name all-token` → `old_name all-token` (word-order independent)
   - `name fuzzy` → `old_name fuzzy` (Fuse.js fallback only when deterministic tiers find no matches)
2. **CIN safety:** CIN-like queries (including pasted separators, lowercase, or surrounding punctuation) never fall back to fuzzy matching, so a 1-digit typo returns `0` results instead of an unrelated company.
3. **Name normalization:** Expands `Pvt Ltd` ↔ `Private Limited` and strips parentheses around `(India)` during matching while preserving exact CSV values for display and giving verbatim matches a tie-break boost.
4. **Multi-word typo recovery:** Uses Fuse.js on core name fields (without corporate boilerplate) plus a vocabulary fallback for queries with typos in multiple words or trailing legal suffixes.
5. **Disambiguation:** Cards always surface `company_number` (monospace with copy action), `state`, `status` badge, `incorporated`, `paid_up_capital_inr`, and `Previously: <old_name>` when populated.
6. **Composable filters & recovery states:** State and status filters combine with logical `AND` alongside search queries. When active filters hide matching companies, the empty state reports the hidden count and offers a one-click action to clear filters.
7. **Input guardrails & accessibility:** Handles empty, whitespace-only, symbol-only, boilerplate-only (`India`, `Pvt Ltd`), and oversized (`>80` char) queries cleanly. Supports `/` to focus search and `Esc` to clear. URL query params (`?q=&state=&status=`) stay synced for reload/share stability.

## Setup & Commands

```bash
# Install dependencies
npm install

# (Optional) Regenerate src/data/companies.json from data/companies.csv
npm run prepare:data

# Start local development server
npm run dev

# Run unit & search-accuracy regression tests
npm test

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Key Design Decisions

- **Pure-JS search layer:** Keeps matching, tie-breaking, and deduplication decoupled from React for fast testability and clarity.
- **No runtime CSV parser:** Pre-validating CSV → JSON at build time avoids shipping unnecessary parser code and catches schema anomalies early.
- **Safe match highlighting:** `splitHighlightSegments` uses plain string `indexOf` and JSX `<mark>` nodes (no dynamic `RegExp` or `dangerouslySetInnerHTML`) and highlights only the matched field.
- **Status ordering within ties:** Within identical match tiers, `Active` companies appear ahead of `Amalgamated`, `Under Liquidation`, and `Strike Off` records while keeping all statuses visible.
