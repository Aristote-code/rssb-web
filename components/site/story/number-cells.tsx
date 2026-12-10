import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { Numeral, type NumeralSize } from "@/components/site/story/numeral";
import type { Figure, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/**
 * Big-number cells (Framer S23, 9 Dec 2026): one clipped tint object, a cell per figure side by side
 * from 768, each with its numeral on white, what it counts under it and its stamp at the foot.
 */
export function NumberCells({ lang, figures, size = 128, label }: { lang: Lang; figures: Resolved<Figure>[]; size?: NumeralSize; label: string }) {
  if (figures.length === 0) return null;
  return (
    <ul aria-label={label} className="site-tint-grid site-r-card site-figure-cells" data-count={figures.length}>
      {figures.map((figure) => (
        <li key={figure.id} className="site-tint site-cell site-figure-cell">
          <div className="flex flex-col gap-12">
            <Numeral value={figure.value} tone="white" size={size} />
            <p className="text-site-lead text-primary">{figure.label}</p>
          </div>
          <QuietStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} tone="light" />
        </li>
      ))}
    </ul>
  );
}
