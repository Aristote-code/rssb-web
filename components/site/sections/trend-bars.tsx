import { SourceStamp } from "@/components/site/source-stamp";
import { Bars } from "@/components/site/sections/bars";
import type { Bar, Resolved, Stamp } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type TrendBarsProps = {
  lang: Lang;
  bars: Resolved<Bar>[];
  stamp: Resolved<Stamp>;
  /** What the bars measure: "Share of the population covered". */
  note?: string;
  /** The value of a full bar: 100 for a share. */
  max?: number;
};

/** A dated trend as bars (a scheme's coverage since it began) in one tint card, with what it measures and its stamp. */
export function TrendBars({ lang, bars, stamp, note, max = 100 }: TrendBarsProps) {
  if (bars.length === 0) return null;
  return (
    <div className="site-tint site-r-card flex flex-col gap-24 p-24 md:p-40">
      <Bars bars={bars} max={max} label={note ?? ""} />
      <div className="flex flex-col gap-4">
        {note ? <p className="text-content-regular text-secondary">{note}</p> : null}
        <SourceStamp lang={lang} asAt={stamp.asAt} source={stamp.source} sourceLong={stamp.sourceLong} check={stamp.check} />
      </div>
    </div>
  );
}
