import { splitHighlightSegments } from '../search/highlight.js';

/**
 * Renders highlighted text using safe JSX nodes (never dangerouslySetInnerHTML).
 */
export default function HighlightedText({ text, query }) {
  if (!text) return null;
  if (!query || !query.trim()) return text;

  const segments = splitHighlightSegments(text, query);

  return segments.map((segment, index) =>
    segment.matched ? (
      <mark
        key={`${index}-${segment.text}`}
        className="rounded-[3px] bg-amber-100 px-0.5 text-slate-900"
      >
        {segment.text}
      </mark>
    ) : (
      <span key={`${index}-${segment.text}`}>{segment.text}</span>
    )
  );
}
