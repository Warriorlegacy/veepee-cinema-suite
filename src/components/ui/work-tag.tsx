import type { ReactNode } from "react";

/**
 * The signature detail: a mono work-order tag, the way a job card is stamped
 * on the shop floor. Used for part numbers, material and tolerance meta so
 * every section reads as produced work rather than marketing.
 */
export function WorkTag({
  code,
  items = [],
  className = "",
}: {
  code: string;
  items?: string[];
  className?: string;
}) {
  return (
    <span className={`tag ${className}`}>
      <span className="tag-key">{code}</span>
      {items.map((item) => (
        <span key={item} className="flex items-center gap-1.5">
          <span aria-hidden className="opacity-40">
            ·
          </span>
          {item}
        </span>
      ))}
    </span>
  );
}

/** Section label. Sentence case, mono, muted. No numbers, no glyphs. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

/** A quiet bordered metric. Number, label, optional reference. No sparklines. */
export function Metric({
  value,
  label,
  note,
}: {
  value: string;
  label: string;
  note?: string;
}) {
  return (
    <div className="border-t hairline pt-4">
      <div className="mono text-2xl font-normal tabular text-[color:var(--ink)]">{value}</div>
      <div className="mt-1 text-[13px] text-[color:var(--ink-soft)]">{label}</div>
      {note ? <div className="mt-0.5 text-[12px] text-[color:var(--ink-muted)]">{note}</div> : null}
    </div>
  );
}
