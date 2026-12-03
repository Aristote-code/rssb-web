import { Reveal } from "@/components/site/reveal";
import { SourceStamp } from "@/components/site/source-stamp";
import type { Figure, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type FigureRowsProps = {
  lang: Lang;
  figures: Resolved<Figure>[];
  /** stack (default): the figure over its label, in a split band. ledger: the label and stamp on the left, the figure from the midpoint (PATTERNS T17), full width. */
  layout?: "stack" | "ledger";
};

/**
 * Harvey's "by the numbers": ruled rows, each a big serif figure over what it counts and its stamp.
 * Put it in a split SectionBand so the rows start at the container's midpoint.
 */
export function FigureRows({ lang, figures, layout = "stack" }: FigureRowsProps) {
  if (figures.length === 0) return null;
  if (layout === "ledger") {
    return (
      <Reveal as="ul" className="flex flex-col border-b border-default">
        {figures.map((figure) => (
          <li key={figure.id} className="flex flex-col gap-12 border-t border-default py-24 md:flex-row md:items-start md:gap-24">
            <div className="flex flex-col gap-8 md:w-1/2 md:pr-48">
              <p className="text-site-lead text-primary">{figure.label}</p>
              <SourceStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} />
            </div>
            <p className="font-serif text-site-h2 tabular-nums text-primary md:w-1/2">{figure.value}</p>
          </li>
        ))}
      </Reveal>
    );
  }
  return (
    <Reveal as="ul" className="flex flex-col">
      {figures.map((figure) => (
        <li key={figure.id} className="flex flex-col gap-12 border-t border-strong pb-40 pt-24 last:pb-0">
          <p className="font-serif text-site-h1 tabular-nums text-primary md:text-site-figure">{figure.value}</p>
          <div className="flex flex-col gap-4">
            <p className="text-site-lead text-secondary">{figure.label}</p>
            <SourceStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} />
          </div>
        </li>
      ))}
    </Reveal>
  );
}
