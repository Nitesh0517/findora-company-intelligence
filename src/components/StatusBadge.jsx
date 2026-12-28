const STATUS_STYLES = {
  Active: {
    container: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    dot: 'bg-emerald-600',
  },
  Amalgamated: {
    container: 'border-blue-200 bg-blue-50 text-blue-800',
    dot: 'bg-blue-600',
  },
  'Under Liquidation': {
    container: 'border-amber-200 bg-amber-50 text-amber-800',
    dot: 'bg-amber-600',
  },
  'Strike Off': {
    container: 'border-red-200 bg-red-50 text-red-800',
    dot: 'bg-red-600',
  },
};

const FALLBACK_STYLE = {
  container: 'border-slate-200 bg-slate-100 text-slate-700',
  dot: 'bg-slate-500',
};

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || FALLBACK_STYLE;

  return (
    <span
      className={`inline-flex shrink-0 self-start items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${style.container}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
