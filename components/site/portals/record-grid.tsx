import type * as React from "react";

type RecordGridProps = {
  /** The twelve month initials, January first. */
  months: string[];
  firstRow: string;
  lastRow: string;
  legend: { first: string; next: string; now: string; gap: string };
  gapTag: string;
  window: string;
  nowLabel: string;
  label: string;
};

/* One person's record, drawn (not data): six years of months, read left to right and down. The first
   employer pays until early in the third year, the next until early in the fifth, the employer now since;
   one month in the last twelve was taken from the pay and never paid. */
const YEARS = 6;
const NEXT_FROM = 2 * 12 + 4;
const NOW_FROM = 4 * 12 + 3;
const GAP = 5 * 12 + 6;

type Tone = "first" | "next" | "now" | "gap";

function toneOf(n: number): Tone {
  if (n === GAP) return "gap";
  if (n >= NOW_FROM) return "now";
  if (n >= NEXT_FROM) return "next";
  return "first";
}

/**
 * The contribution record (9 Dec 2026, plan-B.md › Imisanzu): a calendar of one person's months, twelve
 * columns headed by the month initials, the first row five years ago and the last this year. Each
 * month is filled in its employer's one flat colour (the strong tint, pale violet, indigo for the
 * employer now), so a paid month never looks weaker than another; one month in the last twelve stays
 * hollow with a dashed indigo edge, tagged, the only month that looks different; a
 * 2px indigo outline runs round the last twelve months, labelled; the record stops at "Now". The key
 * sits beside it. No amounts, names or other numbers. As it enters the months fill in reading order,
 * 10ms apart, then the outline draws and the labels appear. Cells keep their size on every screen:
 * the grid shares the width, so all twelve months stay in view on a phone and nothing scrolls sideways.
 */
export function RecordGrid({ months, firstRow, lastRow, legend: names, gapTag, window: windowLabel, nowLabel, label }: RecordGridProps) {
  const cells = Array.from({ length: YEARS * 12 }, (_, n) => ({ n, tone: toneOf(n) }));
  const gapCol = GAP % 12;
  return (
    <figure data-story-reveal className="site-record site-tint site-r-card" aria-label={label}>
      <div className="site-record-draw" aria-hidden="true">
        <div className="site-record-months">
          {months.map((m, i) => (
            <span key={i} className="text-site-stamp text-secondary">
              {m}
            </span>
          ))}
        </div>
        <p className="site-record-row-label text-site-stamp text-secondary">{firstRow}</p>
        <div className="site-record-grid">
          {cells.slice(0, (YEARS - 1) * 12).map((cell) => (
            <span key={cell.n} className="site-record-cell" data-tone={cell.tone} style={{ "--n": cell.n } as React.CSSProperties} />
          ))}
        </div>
        <div className="site-record-last-head">
          <p className="text-site-stamp text-secondary">{lastRow}</p>
          <p className="site-record-window-label text-site-stamp text-primary">{windowLabel}</p>
        </div>
        <div className="site-record-window">
          <div className="site-record-grid">
            {cells.slice((YEARS - 1) * 12).map((cell) => (
              <span key={cell.n} className="site-record-cell" data-tone={cell.tone} style={{ "--n": cell.n } as React.CSSProperties} />
            ))}
          </div>
          <span className="site-record-outline" />
        </div>
        <div className="site-record-foot">
          <p className="site-record-tag text-site-stamp text-primary" style={{ "--at": `${((gapCol + 0.5) / 12) * 100}%` } as React.CSSProperties}>
            {gapTag}
          </p>
          <p className="site-record-now text-site-stamp text-primary">{nowLabel}</p>
        </div>
      </div>
      <figcaption>
        <span className="sr-only">{windowLabel}. {gapTag}</span>
        <ul className="site-record-key">
          {(["first", "next", "now", "gap"] as const).map((tone) => (
            <li key={tone} className="text-content-regular text-primary">
              <span className="site-record-swatch site-record-cell" data-tone={tone} aria-hidden="true" />
              {names[tone]}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
