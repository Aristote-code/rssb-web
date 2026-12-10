import { cn } from "@/lib/cn";

export type BarDatum = { id: string; label: string; value: number; display: string; current?: boolean };

type BarsProps = {
  bars: BarDatum[];
  /** The value of a full-height bar (100 for a share of the population; the largest value by default). */
  max?: number;
  /** Names the chart for screen readers; the values are read as a list. */
  label: string;
  /** tracks: Framer's survey chart (S58): each bar in a full-height track, its value large inside the track above the fill. */
  variant?: "plain" | "tracks";
  className?: string;
};

/**
 * A small bar chart drawn from tokens (8 Dec 2026: no baseline rule): the bar that matters now in brand
 * indigo, the rest in the quiet fill, values at the headline weight above and labels at 14 below. Read as a
 * list by screen readers ("2027: 14%").
 */
export function Bars({ bars, max, label, variant = "plain", className }: BarsProps) {
  if (bars.length === 0) return null;
  const top = max ?? Math.max(...bars.map((b) => b.value));
  if (variant === "tracks") {
    return (
      <figure className={cn("flex flex-col", className)}>
        <figcaption className="sr-only">{label}</figcaption>
        <ul className="flex gap-8 md:gap-12">
          {bars.map((bar) => (
            <li key={bar.id} className="flex min-w-0 flex-1 flex-col gap-12">
              <div className="site-chart-track flex flex-col justify-end">
                <span className={cn("site-chart-value tabular-nums", bar.current ? "text-primary" : "text-secondary")}>{bar.display}</span>
                <span
                  aria-hidden="true"
                  className={cn("site-chart-fill block w-full", bar.current ? "site-chart-fill-current" : "site-chart-fill-quiet")}
                  style={{ height: `${Math.max(8, Math.round((bar.value / top) * 78))}%` }}
                />
              </div>
              <span className="text-center text-content-regular text-secondary">
                <span className="sr-only">{bar.display}, </span>
                {bar.label}
              </span>
            </li>
          ))}
        </ul>
      </figure>
    );
  }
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
                className={cn("site-chart-bar block w-full rounded-md", bar.current ? "bg-primary" : "site-quiet-fill")}
                style={{ height: `${Math.max(4, Math.round((bar.value / top) * 100))}%` }}
              />
            </div>
            <span className="text-caption-regular text-secondary">
              <span className="sr-only">{bar.display}, </span>
              {bar.label}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
