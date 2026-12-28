import { memo, useState } from 'react';
import { Calendar, Check, Copy, History, IndianRupee, MapPin } from 'lucide-react';
import {
  formatCapitalExact,
  formatCapitalInr,
  formatIncorporatedDate,
} from '../search/filters.js';
import { MATCH_TIERS } from '../search/constants.js';
import HighlightedText from './HighlightedText.jsx';
import StatusBadge from './StatusBadge.jsx';

const ResultCard = memo(function ResultCard({ company, match, query }) {
  const [copied, setCopied] = useState(false);

  const isOldNameMatch = match.matchedField === 'old_name';
  const isCinMatch = match.matchedField === 'company_number';
  const isFuzzyMatch =
    match.tier === MATCH_TIERS.NAME_FUZZY || match.tier === MATCH_TIERS.OLD_NAME_FUZZY;

  async function handleCopyCin() {
    try {
      await navigator.clipboard.writeText(company.company_number);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API can fail on insecure contexts; leave UI quiet without crashing.
    }
  }

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 sm:p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0 flex-1">
          <h2 className="text-[15px] font-semibold leading-snug text-slate-900 sm:text-base">
            <HighlightedText
              text={company.name}
              query={!isOldNameMatch && !isCinMatch ? query : ''}
            />
          </h2>

          {(company.old_name || isCinMatch || isFuzzyMatch) && (
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
              {company.old_name && (
                <p className="inline-flex items-center gap-1.5 text-slate-600">
                  <History className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>
                    <span className="text-slate-500">Previously: </span>
                    <span className="font-medium text-slate-700">
                      <HighlightedText
                        text={company.old_name}
                        query={isOldNameMatch ? query : ''}
                      />
                    </span>
                  </span>
                </p>
              )}

              {isOldNameMatch && (
                <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-800">
                  {match.label}
                </span>
              )}

              {isCinMatch && (
                <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                  {match.label}
                </span>
              )}

              {isFuzzyMatch && !isOldNameMatch && (
                <span className="inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800">
                  {match.label}
                </span>
              )}
            </div>
          )}
        </div>

        <StatusBadge status={company.status} />
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-slate-100 pt-3.5 text-xs sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1 lg:col-span-1">
          <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
            CIN / Reg. No.
          </dt>
          <dd className="mt-1 flex items-center gap-1.5">
            <span className="font-mono text-[12.5px] font-medium text-slate-800 tabular-nums break-all">
              <HighlightedText text={company.company_number} query={isCinMatch ? query : ''} />
            </span>
            <button
              type="button"
              onClick={handleCopyCin}
              aria-label={`Copy CIN ${company.company_number}`}
              title={copied ? 'Copied' : 'Copy CIN'}
              className="-my-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:h-7 sm:w-7"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </dd>
        </div>

        <div>
          <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
            State
          </dt>
          <dd className="mt-1 flex items-center gap-1.5 text-[13px] font-medium text-slate-700">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span>{company.state}</span>
          </dd>
        </div>

        <div>
          <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
            Incorporated
          </dt>
          <dd className="mt-1 flex items-center gap-1.5 text-[13px] font-medium text-slate-700 tabular-nums">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span>{formatIncorporatedDate(company.incorporated)}</span>
          </dd>
        </div>

        <div>
          <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
            Paid-up Capital
          </dt>
          <dd
            className="mt-1 flex items-center gap-1 text-[13px] font-medium text-slate-700 tabular-nums"
            title={formatCapitalExact(company.paid_up_capital_inr)}
          >
            <IndianRupee className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span className="sr-only">₹</span>
            <span>{formatCapitalInr(company.paid_up_capital_inr).replace(/^₹/, '')}</span>
          </dd>
        </div>
      </dl>
    </article>
  );
});

export default ResultCard;
