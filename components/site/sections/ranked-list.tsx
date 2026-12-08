import { SourceStamp } from "@/components/site/source-stamp";
import type { Resolved, Series } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type RankedListProps = {
  lang: Lang;
  series?: Resolved<Series>;
  className?: string;
};

/**
 * A short series that should not be a second chart (the return by year), 8 Dec 2026: tint rows in one
 * clipped object, newest first; in each the period at 14, a meter of its size against the largest
 * (the brand indigo for the newest, the tint a step darker for the rest), the value at 28 and the
 * value's own quiet stamp. Read as a list; the meters are hidden from screen readers.
 */
export function RankedList({ lang, series, className }: RankedListProps) {
  if (!series || series.points.length === 0) return null;
  const top = Math.max(...series.points.map((p) => p.value)) || 1;
  return (
    <div className={cn("flex flex-col gap-16", className)}>
      <ol aria-label={series.title} className="site-tint-grid site-r-card">
        {series.points.map((point, i) => (
          <li key={point.id} className="site-tint site-row-cell grid grid-cols-2 items-center gap-x-24 gap-y-12 md:grid-cols-12">
            <p className="text-content-regular tabular-nums text-secondary md:col-span-2">{point.label}</p>
            <p className="justify-self-end text-site-h3 tabular-nums text-primary md:order-last md:col-span-3">{point.display}</p>
            <div className="col-span-2 flex flex-col gap-8 md:col-span-7">
              <span aria-hidden="true" className="block h-8 w-full">
                <span className={cn("block h-full rounded-sm", i === 0 ? "bg-primary" : "site-quiet-fill")} style={{ width: `${Math.max(2, (point.value / top) * 100)}%` }} />
              </span>
              <SourceStamp lang={lang} asAt={point.asAt} source={point.source} sourceLong={point.sourceLong} check={point.check} />
            </div>
          </li>
        ))}
      </ol>
      {series.note ? <p className="text-content-regular text-secondary">{series.note}</p> : null}
    </div>
  );
}
