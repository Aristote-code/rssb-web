import Image from "next/image";
import { CheckMark } from "@/components/site/check-mark";
import { Reveal } from "@/components/site/reveal";
import { Diagram } from "@/components/site/sections/diagram";
import { SourceStamp } from "@/components/site/source-stamp";
import type { FeaturePoint, FeatureRow, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type FeatureRowsProps = { lang: Lang; rows: Resolved<FeatureRow>[] };

type Row = Resolved<FeatureRow>;
/** A row with its own layout, or the rest of a long run of text rows, shown as ruled cells. */
type Block = { kind: "row"; row: Row; flip: boolean } | { kind: "cells"; rows: Row[] };

/** At most two text-only rows in a row; the rest of a run becomes ruled cells, so no page reads as one text band. */
const MAX_TEXT_RUN = 2;

function hasVisual(row: Row) {
  return Boolean(row.image || row.diagram);
}

function toBlocks(rows: Row[]): Block[] {
  const blocks: Block[] = [];
  let visuals = 0;
  let run: Row[] = [];
  const flush = () => {
    run.slice(0, MAX_TEXT_RUN).forEach((row) => blocks.push({ kind: "row", row, flip: false }));
    if (run.length > MAX_TEXT_RUN) blocks.push({ kind: "cells", rows: run.slice(MAX_TEXT_RUN) });
    run = [];
  };
  for (const row of rows) {
    if (hasVisual(row)) {
      flush();
      blocks.push({ kind: "row", row, flip: visuals++ % 2 === 1 });
    } else run.push(row);
  }
  flush();
  return blocks;
}

function Points({ lang, points }: { lang: Lang; points: Resolved<FeaturePoint>[] }) {
  if (points.length === 0) return null;
  return (
    <ul className="flex flex-col">
      {points.map((point) => (
        <li key={point.title} className="flex flex-col gap-4 border-t border-default py-16">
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

function Title({ lang, row, className }: { lang: Lang; row: Row; className?: string }) {
  return (
    <h3 className={cn("font-serif text-site-h3 text-primary", className)}>
      {row.title} <CheckMark lang={lang} check={row.check} refId={row.ref} />
    </h3>
  );
}

/**
 * Harvey Vault's feature rows. A row with a visual (a photo or a token-built diagram): a full-width
 * rule, the H3 on the left and its paragraph from the midpoint, then the visual on one side and ruled
 * sub-points on the other, the visual changing sides row by row. A text-only row: the H3 and its
 * paragraph (480 wide) on the left, the sub-points on the right, so neither half is empty. After two
 * text-only rows in a row, the rest of the run is laid out as ruled cells, three across.
 */
export function FeatureRows({ lang, rows }: FeatureRowsProps) {
  if (rows.length === 0) return null;
  return (
    <ul className="flex flex-col gap-64">
      {toBlocks(rows).map((block) => {
        if (block.kind === "cells") {
          return (
            <li key={block.rows.map((r) => r.id).join("-")}>
              <Reveal as="ul" className="grid gap-x-24 gap-y-40 border-t border-strong pt-32 md:grid-cols-2 lg:grid-cols-3">
                {block.rows.map((row) => (
                  <li key={row.id} className="flex flex-col gap-16">
                    <Title lang={lang} row={row} />
                    <p className="text-content-regular text-secondary">{row.body}</p>
                    <Points lang={lang} points={row.points} />
                  </li>
                ))}
              </Reveal>
            </li>
          );
        }
        const { row, flip } = block;
        if (!hasVisual(row)) {
          return (
            <li key={row.id}>
              <Reveal className="flex flex-col gap-24 border-t border-strong pt-32 lg:flex-row lg:gap-24">
                <div className="flex flex-col gap-16 lg:w-1/2 lg:pr-48">
                  <Title lang={lang} row={row} />
                  <p className="site-measure-narrow text-site-lead text-secondary">{row.body}</p>
                </div>
                <div className="lg:w-1/2">
                  <Points lang={lang} points={row.points} />
                </div>
              </Reveal>
            </li>
          );
        }
        return (
          <li key={row.id}>
            <Reveal className="flex flex-col gap-32 border-t border-strong pt-32 lg:gap-40">
              <div className="flex flex-col gap-16 lg:flex-row lg:gap-24">
                <Title lang={lang} row={row} className="lg:w-1/2 lg:pr-48" />
                <p className="text-site-lead text-secondary lg:w-1/2">{row.body}</p>
              </div>
              <div className={cn("flex flex-col gap-32 lg:items-start lg:gap-24", flip ? "lg:flex-row-reverse" : "lg:flex-row")}>
                <div className={cn("lg:w-1/2", flip ? "lg:pl-48" : "lg:pr-48")}>
                  {row.image ? (
                    <div className="site-media-row relative overflow-hidden rounded-xl">
                      <Image src={row.image.src} alt={row.image.alt} fill sizes="(min-width: 1024px) 540px, 100vw" className="object-cover" />
                    </div>
                  ) : row.diagram ? (
                    <Diagram lang={lang} diagram={row.diagram} />
                  ) : null}
                  {row.image?.credit ? <p className="pt-8 font-mono text-site-stamp text-muted">{row.image.credit}</p> : null}
                </div>
                <div className="lg:w-1/2">
                  <Points lang={lang} points={row.points} />
                </div>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
