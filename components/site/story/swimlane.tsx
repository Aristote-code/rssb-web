import type * as React from "react";
import { CardName } from "@/components/site/blocks/arrow";
import { SiteLink } from "@/components/site/site-link";
import { GlowPictogram } from "@/components/site/story/glow-pictogram";
import type { PictogramName } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { lineColour } from "@/lib/story-art";

type Lane = "employer" | "you";

export type SwimlaneRow = {
  id: string;
  label: string;
  /** Who acts first in this row: the line reaches that cell first. */
  first: Lane;
  employer: string;
  you: string;
  youLink?: { label: string; path: string };
};

type SwimlaneProps = {
  lang: Lang;
  /** Names the drawing's gradients (one swimlane per page). */
  id: string;
  lanes: Record<Lane, string>;
  rows: SwimlaneRow[];
  pictogram: PictogramName;
  label: string;
};

/* Each row's gutter is drawn in an 80 × 100 box stretched over the row (its stroke kept even): the line
   comes in at the top, touches the cell that acts first (x 4 or 76, a third down), crosses to the other
   (two thirds down) and leaves at the bottom, between this row's last cell and the next row's first. */
const X: Record<Lane, number> = { employer: 4, you: 76 };
const other = (lane: Lane): Lane => (lane === "employer" ? "you" : "employer");
const curve = (x0: number, y0: number, x1: number, y1: number) => {
  const m = (y0 + y1) / 2;
  return `C${x0} ${m} ${x1} ${m} ${x1} ${y1}`;
};

/**
 * Two parties side by side (9 Dec 2026, plan-A.md › Starting work): "Your employer" and "You" as two
 * lanes, each row a moment with one tint cell in each lane, and a glowing line (indigo, violet, cyan)
 * weaving across the gutter between them in the order things happen, from the moment's 3D object at
 * its head. As it enters, the line draws itself row by row (400ms each) and each cell rises as the
 * line reaches it. Below 1024 the rows stack, each cell with its lane named over it, and the line runs
 * down the left beside them. Without scripts and under reduced motion it is drawn. Screen readers
 * read each row in the order it happens, the lane named in each cell.
 */
export function Swimlane({ lang, id, lanes, rows, pictogram, label }: SwimlaneProps) {
  const n = rows.length;
  return (
    <div data-story-reveal className="site-lanes">
      <div className="site-lanes-head" aria-hidden="true">
        <span className="site-lanes-heading text-content-regular text-secondary" data-lane="employer">
          {lanes.employer}
        </span>
        <span className="site-lanes-origin">
          <GlowPictogram name={pictogram} sizes="(min-width: 1024px) 120px, 80px" surface="white" className="site-lanes-art" />
        </span>
        <span className="site-lanes-heading text-content-regular text-secondary" data-lane="you">
          {lanes.you}
        </span>
      </div>
      <ol aria-label={label} className="site-lanes-rows">
        {rows.map((row, i) => {
          const second = other(row.first);
          const prev = rows[i - 1];
          const next = rows[i + 1];
          const entry = prev ? (X[other(prev.first)] + X[row.first]) / 2 : 40;
          let d = `M${entry} 0 ${curve(entry, 0, X[row.first], 30)} ${curve(X[row.first], 30, X[second], 70)}`;
          if (next) d += ` ${curve(X[second], 70, (X[second] + X[next.first]) / 2, 100)}`;
          const gradient = `${id}-lane-${i}`;
          const cell = (lane: Lane, order: 0 | 1) => {
            const link = lane === "you" ? row.youLink : undefined;
            const body = (
              <>
                <span className="site-lanes-tag text-caption-regular text-secondary">{lanes[lane]}</span>
                <span className="text-site-lead text-primary">{link ? <CardName>{row[lane]}</CardName> : row[lane]}</span>
                {link ? <span className="sr-only">{link.label}</span> : null}
              </>
            );
            const style = { "--d": `${i * 400 + (order === 0 ? 120 : 280)}ms` } as React.CSSProperties;
            return link ? (
              <SiteLink key={lane} lang={lang} path={link.path} data-lane={lane} style={style} className="site-lanes-cell site-tint site-focus-inset group">
                {body}
              </SiteLink>
            ) : (
              <p key={lane} data-lane={lane} style={style} className="site-lanes-cell site-tint">
                {body}
              </p>
            );
          };
          return (
            <li key={row.id} className="site-lanes-row" style={{ "--i": i } as React.CSSProperties}>
              <p className="site-lanes-label text-content-accent text-primary">{row.label}</p>
              <span className="site-lanes-gutter" aria-hidden="true">
                <svg className="site-lanes-svg site-lanes-glow" viewBox="0 0 80 100" preserveAspectRatio="none" focusable="false">
                  <defs>
                    <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
                      <stop offset="0" style={{ stopColor: lineColour(i / n) }} />
                      <stop offset="1" style={{ stopColor: lineColour((i + 1) / n) }} />
                    </linearGradient>
                  </defs>
                  <path d={d} className="site-lanes-path" stroke={`url(#${gradient})`} vectorEffect="non-scaling-stroke" />
                </svg>
                <svg className="site-lanes-svg" viewBox="0 0 80 100" preserveAspectRatio="none" focusable="false">
                  <path d={d} className="site-lanes-path" stroke={`url(#${gradient})`} vectorEffect="non-scaling-stroke" />
                </svg>
              </span>
              {cell(row.first, 0)}
              {cell(second, 1)}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
