import { ShieldCheck } from 'lucide-react';

export default function Header({ totalCount }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex h-15 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-white">
            <ShieldCheck className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[17px] font-semibold tracking-tight text-slate-900">
              FileSure
            </span>
            <span className="hidden text-xs font-medium text-slate-500 sm:inline">
              Corporate Registry Search
            </span>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 tabular-nums">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
          <span>{totalCount} companies</span>
        </div>
      </div>
    </header>
  );
}
