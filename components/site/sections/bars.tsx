import { cn } from "@/lib/cn";

export type BarDatum = { id: string; label: string; value: number; display: string; current?: boolean };

type BarsProps = {
  bars: BarDatum[];
  /** The value of a full-height bar (100 for a share of the population; the largest value by default). */
  max?: number;
  /** Names the chart for screen readers; the values are read as a list. */
  label: string;
  className?: string;
};

/**
 * A small bar chart drawn from tokens: one baseline, one accent on the bar that matters now, the
 * rest as quiet outlines, values at the headline weight above and labels in the stamp's mono below. Read as a
 * list by screen readers ("2027: 14%").
 */
export function Bars({ bars, max, label, className }: BarsProps) {
  if (bars.length === 0) return null;
  const top = max ?? Math.max(...bars.map((b) => b.value));
  return (
    <figure className={cn("flex flex-col gap-12", className)}>
      <figcaption className="sr-only">{label}</figcaption>
      <ul className="flex gap-8 md:gap-16">
        {bars.map((bar) => (
          <li key={bar.id} className="flex min-w-0 flex-1 flex-col gap-8">
            <div className="site-bars flex flex-col justify-end gap-8">
              <span className={cn("text-highlight-medium tabular-nums", bar.current ? "text-primary" : "text-secondary")}>{bar.display}</span>
              <span
                aria-hidden="true"
                className={cn("site-bar block w-full rounded-md", bar.current ? "bg-primary" : "site-quiet-fill")}
                style={{ height: `${Math.max(4, Math.round((bar.value / top) * 100))}%` }}
              />
            </div>
            <span className="border-t border-strong pt-8 text-caption-regular text-muted">
              <span className="sr-only">{bar.display}, </span>
              {bar.label}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
