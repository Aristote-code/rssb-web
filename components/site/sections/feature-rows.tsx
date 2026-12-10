import Image from "next/image";
import { CheckMark } from "@/components/site/check-mark";
import { Diagram } from "@/components/site/sections/diagram";
import { SourceStamp } from "@/components/site/source-stamp";
import type { FeaturePoint, FeatureRow, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type FeatureRowsProps = { lang: Lang; rows: Resolved<FeatureRow>[] };

type Row = Resolved<FeatureRow>;

/** The sub-points of a row: a title at 16 in full strength and its line in the secondary colour, spaced, no rules. */
function Points({ lang, points }: { lang: Lang; points: Resolved<FeaturePoint>[] }) {
  if (points.length === 0) return null;
  return (
    <ul className="flex flex-col gap-24">
      {points.map((point) => (
        <li key={point.title} className="flex flex-col gap-4">
          <p className="text-content-accent text-primary">
            {point.title} <CheckMark lang={lang} check={point.check} refId={point.ref} />
          </p>
          <p className="text-content-regular text-secondary">{point.body}</p>
          {point.stamp ? (
            <SourceStamp lang={lang} asAt={point.stamp.asAt} source={point.stamp.source} sourceLong={point.stamp.sourceLong} check={point.stamp.check} className="pt-4" />
          ) : null}
        </li>
      ))}
    </ul>
  );
}

/** The row's words: the H3 at 28, its paragraph at 18. */
function Copy({ lang, row }: { lang: Lang; row: Row }) {
  return (
    <div className="flex flex-col gap-16">
      <h3 className="text-site-h3 text-primary">
        {row.title} <CheckMark lang={lang} check={row.check} refId={row.ref} />
      </h3>
      <p className="site-measure-narrow text-site-lead text-secondary">{row.body}</p>
    </div>
  );
}

/**
 * Benefits and features, each one object (8 Dec 2026). A row with a photo: one clipped radius-24
 * object, the photo filling one half edge to edge and a tint panel with the words and sub-points on the
 * other, the photo changing sides row by row. A row with a diagram: two tint cells side by side, the
 * words and the diagram. A text-only row: one tint panel, the words at the left and the sub-points at
 * the right. Objects 8 apart; phones stack each object's halves.
 */
export function FeatureRows({ lang, rows }: FeatureRowsProps) {
  if (rows.length === 0) return null;
  let visuals = 0;
  return (
    <ul className="flex flex-col gap-8">
      {rows.map((row) => {
        if (row.image) {
          const flip = visuals++ % 2 === 1;
          return (
            <li key={row.id}>
              <article className={cn("site-r-card grid overflow-hidden lg:grid-cols-2")}>
                <div className={cn("site-feature-photo relative bg-muted", flip && "lg:order-2")}>
                  <Image src={row.image.src} alt={row.image.alt} fill sizes="(min-width: 1248px) 600px, (min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="site-tint flex flex-col gap-32 p-24 md:p-40">
                  <Copy lang={lang} row={row} />
                  <Points lang={lang} points={row.points} />
                </div>
              </article>
            </li>
          );
        }
        if (row.diagram) {
          visuals++;
          return (
            <li key={row.id}>
              <article className="site-tint-grid site-r-card lg:grid-cols-2">
                <div className="site-tint flex flex-col gap-32 p-24 md:p-40">
                  <Copy lang={lang} row={row} />
                  <Points lang={lang} points={row.points} />
                </div>
                <div className="site-tint flex flex-col justify-center p-24 md:p-40">
                  <Diagram lang={lang} diagram={row.diagram} />
                </div>
              </article>
            </li>
          );
        }
        return (
          <li key={row.id}>
            <article className="site-tint site-r-card grid gap-32 p-24 md:p-40 lg:grid-cols-2 lg:gap-48">
              <Copy lang={lang} row={row} />
              <Points lang={lang} points={row.points} />
            </article>
          </li>
        );
      })}
    </ul>
  );
}
