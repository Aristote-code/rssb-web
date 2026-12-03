import { Reveal } from "@/components/site/reveal";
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
 * NBIM's ranked list, for a short series that should not be a second chart (the return by year): one
 * ruled row per period, newest first, with the period in the mono, the value in the serif, a hairline
 * meter of its size against the largest value (indigo only for the newest) and the value's own stamp.
 * Read as a list; the meters are hidden from screen readers.
 */
export function RankedList({ lang, series, className }: RankedListProps) {
  if (!series || series.points.length === 0) return null;
  const top = Math.max(...series.points.map((p) => p.value)) || 1;
  return (
    <div className={cn("flex flex-col gap-16", className)}>
      <Reveal as="ol" aria-label={series.title} className="flex flex-col border-b border-default">
        {series.points.map((point, i) => (
          <li key={point.id} className="grid grid-cols-2 items-end gap-x-24 gap-y-12 border-t border-default py-24 md:grid-cols-12">
            <p className="font-mono text-site-stamp tabular-nums text-secondary md:col-span-3">{point.label}</p>
            <p className="justify-self-end font-serif text-site-h3 tabular-nums text-primary md:order-last md:col-span-2">{point.display}</p>
            <div className="col-span-2 flex flex-col gap-8 md:col-span-7">
              <span aria-hidden="true" className="block h-4 w-full">
                <span className={cn("block h-full rounded-full", i === 0 ? "bg-primary" : "site-quiet-fill")} style={{ width: `${Math.max(2, (point.value / top) * 100)}%` }} />
              </span>
              <SourceStamp lang={lang} asAt={point.asAt} source={point.source} sourceLong={point.sourceLong} check={point.check} />
            </div>
          </li>
        ))}
      </Reveal>
      {series.note ? <p className="text-caption-regular text-secondary">{series.note}</p> : null}
    </div>
  );
}
