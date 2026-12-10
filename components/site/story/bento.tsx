import type * as React from "react";
import { CardName } from "@/components/site/blocks/arrow";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { SiteLink } from "@/components/site/site-link";
import { GlowPictogram } from "@/components/site/story/glow-pictogram";
import { Numeral } from "@/components/site/story/numeral";
import type { PictogramName, Resolved, Stamp } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { fieldClasses, type Field } from "@/lib/story-art";
import { cn } from "@/lib/cn";

const SPAN = { wide: "site-bento-wide", third: "site-bento-third", full: "site-bento-full" } as const;

export type BentoCell = {
  id: string;
  name: string;
  path: string;
  pictogram: PictogramName;
  value: string;
  label: string;
  stamp: Resolved<Stamp>;
  span: "wide" | "third" | "full";
  field: Field;
  /** The object large at the right-centre (from 1024) and the number at 160: the wide cell. */
  large?: boolean;
  /** A visual of the cell's own at its right half (the phone dialling EjoHeza's code). */
  vignette?: React.ReactNode;
};

/**
 * The schemes as a bento of headline numbers (Framer N02 + S22 + S57, 8 Dec 2026): one clipped
 * radius-24 object with 8 of page white between the cells. Each cell is ink with its own colour field,
 * the scheme's object top right with a small glow (the wide cell's large at its right-centre), the headline number large and what it means under
 * it, then the name with its arrow and the quiet stamp at the foot. The whole cell is the link; on
 * hover the arrow brightens and the object rises 2.
 */
export function Bento({ lang, cells, label }: { lang: Lang; cells: BentoCell[]; label: string }) {
  return (
    <ul className="site-bento site-r-card" aria-label={label}>
      {cells.map((cell) => (
        <li
          key={cell.id}
          className={cn("site-bento-cell group", SPAN[cell.span], fieldClasses(cell.field))}
        >
          {cell.large ? (
            <GlowPictogram name={cell.pictogram} surface="ink" sizes="(min-width: 1024px) 220px, 88px" className="site-bento-art site-bento-art-large" />
          ) : (
            <GlowPictogram name={cell.pictogram} surface="ink" strength="soft" sizes="88px" className="site-bento-art" />
          )}
          <div className="site-bento-figure">
            <Numeral value={cell.value} tone="ink" size={cell.large ? 160 : 128} />
            <p className="site-measure-narrow text-site-lead site-on-dark-soft">{cell.label}</p>
          </div>
          <div className="site-bento-foot">
            <SiteLink lang={lang} path={cell.path} className="site-stretch site-title-sm site-on-dark">
              <CardName>{cell.name}</CardName>
            </SiteLink>
            <QuietStamp
              lang={lang}
              asAt={cell.stamp.asAt}
              source={cell.stamp.source}
              sourceLong={cell.stamp.sourceLong}
              check={cell.stamp.check}
              tone="ink"
              className="site-lift"
            />
          </div>
          {cell.vignette}
        </li>
      ))}
    </ul>
  );
}
