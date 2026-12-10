import type * as React from "react";
import { lineColour } from "@/lib/story-art";

export type WeekRun = {
  /** The run's last unit (week 6, week 14); a run starts after the one before it. */
  to: number;
  label: string;
  /** The accented run: filled with the glowing line; the others are tint. */
  accent: boolean;
};

type WeekTrackProps = {
  /** How many units (14 weeks). */
  total: number;
  runs: WeekRun[];
  /** The line over every unit, and its label ("Full salary, every week"). */
  line: string;
  /** The gold marker at the start of a unit (7), with its label ("From week 7"). */
  marker?: { at: number; label: string };
  /** The track read in words, for screen readers. */
  label: string;
};

/* The grid rows. From 768: the labels, the line, the cells, their numbers, the runs' labels. Below,
   the units are two rows (half each), each under its own stretch of the line, then the runs as a legend. */
const WIDE = { line: 2, cells: 3, numbers: 4, runs: 5 };
const NARROW = { line: [2, 5], cells: [3, 6], numbers: [4, 7], runs: 8 };

/**
 * A track of units in runs (Framer N07's bars laid end to end, 9 Dec 2026): one cell a unit, numbered
 * under it, across the container (about 80 each at 1440, 8 apart, radius 12); a run in tint, the
 * accented run in the glowing line, running indigo to cyan across its cells; one thin line over all of
 * them with its label; the one gold marker at the start of a unit, with its label; each run's label
 * under its cells. As it enters the cells fill one by one, 50ms apart, then the marker and the labels
 * appear. Below 768 the units are two rows and the run labels a legend, so the whole comparison stays
 * in view. Without scripts and under reduced motion it is drawn. The drawing is hidden from screen
 * readers: `label` says it.
 */
export function WeekTrack({ total, runs, line, marker, label }: WeekTrackProps) {
  const startOf = (index: number) => (index === 0 ? 1 : runs[index - 1].to + 1);
  const runIndexOf = (unit: number) => {
    const i = runs.findIndex((r) => unit <= r.to);
    return i === -1 ? runs.length - 1 : i;
  };
  const half = Math.ceil(total / 2);
  const units = Array.from({ length: total }, (_, i) => i + 1);
  const place = (unit: number, wideRow: number, narrowRows: number[]) =>
    ({
      "--col": unit,
      "--row": wideRow,
      "--ncol": ((unit - 1) % half) + 1,
      "--nrow": unit <= half ? narrowRows[0] : narrowRows[1],
    }) as React.CSSProperties;
  return (
    <figure data-story-reveal className="site-weeks" style={{ "--units": total, "--half": half } as React.CSSProperties}>
      <figcaption className="sr-only">{label}</figcaption>
      <div className="site-weeks-plot" aria-hidden="true">
        <p className="site-weeks-line-label text-caption-regular text-secondary">{line}</p>
        <span className="site-weeks-line" style={{ "--row": WIDE.line, "--nrow": NARROW.line[0] } as React.CSSProperties} />
        <span className="site-weeks-line" data-second="" style={{ "--nrow": NARROW.line[1] } as React.CSSProperties} />
        {marker ? (
          <span
            className="site-weeks-marker"
            style={{ "--col": marker.at, "--ncol": ((marker.at - 1) % half) + 1, "--nrow": marker.at <= half ? 1 : 4 } as React.CSSProperties}
          >
            <span className="site-weeks-marker-label text-caption-medium text-primary">{marker.label}</span>
          </span>
        ) : null}
        {units.map((unit, i) => {
          const r = runIndexOf(unit);
          const run = runs[r];
          const start = startOf(r);
          const count = run.to - start + 1;
          const k = unit - start;
          const style = {
            ...place(unit, WIDE.cells, NARROW.cells),
            "--i": i,
            ...(run.accent ? { "--from": lineColour(k / count), "--to": lineColour((k + 1) / count) } : {}),
          } as React.CSSProperties;
          return (
            <span key={unit} className="site-week" data-accent={run.accent ? "" : undefined} style={style}>
              <span className="site-week-fill" />
            </span>
          );
        })}
        {units.map((unit) => (
          <span key={unit} className="site-week-number text-caption-regular text-secondary" style={place(unit, WIDE.numbers, NARROW.numbers)}>
            {unit}
          </span>
        ))}
        {runs.map((run, r) => (
          <p
            key={run.to}
            className="site-weeks-run text-content-regular text-primary"
            data-accent={run.accent ? "" : undefined}
            style={{ "--from": startOf(r), "--to": run.to + 1, "--row": WIDE.runs, "--nrow": NARROW.runs + r } as React.CSSProperties}
          >
            {run.label}
          </p>
        ))}
      </div>
    </figure>
  );
}
