import { CheckMark } from "@/components/site/check-mark";
import { SourceStamp } from "@/components/site/source-stamp";
import type { Allocation, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type StackedBarProps = {
  lang: Lang;
  allocation: Resolved<Allocation>;
  /** Names the bar and its legend for screen readers: "Assets by class". */
  label: string;
  className?: string;
};

/*
 * One hue, darkest for the largest part (the design system's sequential chart steps): the accent is the
 * bar's biggest share and the rest step down in the same indigo, so nothing reads as a rainbow.
 */
const STEPS = ["bg-chart-sequential-5", "bg-chart-sequential-3", "bg-chart-sequential-1"] as const;

/**
 * The parts of one whole as a single bar (PATTERNS T9 §4: where the money is): each part's width is its
 * share, two apart, the largest in the deepest indigo, all in one tint card (8 Dec 2026). Under it the legend (no rules), one row per part with its
 * swatch, name, share at the headline weight, amount and what is in it, then the stamp and a note. The bar is
 * decoration for sighted readers; the legend is the content (read as a list).
 */
export function StackedBar({ lang, allocation, label, className }: StackedBarProps) {
  const parts = [...allocation.parts].sort((a, b) => b.share - a.share);
  if (parts.length === 0) return null;
  const total = parts.reduce((n, p) => n + p.share, 0) || 1;
  return (
    <figure className={cn("site-tint site-r-card flex flex-col gap-32 p-24 md:p-40", className)}>
      <figcaption className="sr-only">{label}</figcaption>
      <div aria-hidden="true" className="flex h-48 w-full gap-2 overflow-hidden rounded-md">
        {parts.map((part, i) => (
          <span key={part.id} className={cn("block h-full first:rounded-l-md last:rounded-r-md", STEPS[Math.min(i, STEPS.length - 1)])} style={{ width: `${(part.share / total) * 100}%` }} />
        ))}
      </div>
      <ul className="grid gap-32 md:grid-cols-3 md:gap-24">
        {parts.map((part, i) => (
          <li key={part.id} className="flex flex-col gap-8">
            <p className="flex items-center gap-12">
              <span aria-hidden="true" className={cn("block size-12 shrink-0 rounded-sm", STEPS[Math.min(i, STEPS.length - 1)])} />
              <span className="text-content-accent text-primary">
                {part.label} <CheckMark lang={lang} check={part.check} refId={part.ref} />
              </span>
            </p>
            <p className="site-card-value tabular-nums text-primary">{part.display}</p>
            <p className="text-content-accent tabular-nums text-primary">{part.amount}</p>
            <p className="text-content-regular text-secondary">{part.body}</p>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-4">
        {allocation.note ? <p className="text-content-regular text-secondary">{allocation.note}</p> : null}
        <SourceStamp lang={lang} asAt={allocation.stamp.asAt} source={allocation.stamp.source} sourceLong={allocation.stamp.sourceLong} check={allocation.stamp.check} />
      </div>
    </figure>
  );
}
