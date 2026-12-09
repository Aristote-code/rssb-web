import type * as React from "react";
import { Numeral } from "@/components/site/story/numeral";

export type LinePoint = {
  id: string;
  /** Where the point sits in time (a year; a financial year at its middle) and its value (0 to `max`). */
  at: number;
  value: number;
  /** As written: the value ("77.9%") and its period ("2018/19"). */
  display: string;
  label: string;
  /** The latest point: the gold "now" marker and the large numeral. */
  current?: boolean;
  /** A point stepped down where points crowd: "medium" a smaller numeral, "minor" its dot with a small label ("79.6%, ~2020"). */
  weight?: "medium" | "minor";
};

type LineTimelineProps = {
  /** Names the drawing's gradient (one per page). */
  id: string;
  points: LinePoint[];
  /** The time axis, first and last year: the points are placed to scale along it. */
  span: [number, number];
  max?: number;
  /** What the line measures ("Share of the population covered"): read before the points. */
  label: string;
};

/* The line is drawn in a 1000 × 1000 box stretched over the plot, its stroke kept even
   (non-scaling-stroke); the dots and the labels are placed over it by percentage. */
const BOX = 1000;

/**
 * A line through points in time (Framer S33 / N06, 9 Dec 2026), on the dark stage: one glowing line
 * (indigo, violet, cyan) rising through each point to scale, a white dot on each and the gold "now"
 * marker on the latest. Each point has its period in small type over its value as a numeral on ink,
 * the latest at 128 where the line ends, the line running into it; the others sit under their point,
 * or over it where the line rises below (the odd points). Where points crowd, one can step down to a
 * smaller numeral (medium, 48) or to its dot and a small label (minor). As it enters the line draws itself from the left (1.4s) and each point and
 * label appears as the line reaches it. Below 1024 the labels leave the drawing for a grid under it.
 * Without scripts and under reduced motion it is drawn. The drawing is decorative: the points are
 * also an ordered list, read in order.
 */
export function LineTimeline({ id, points, span, max = 100, label }: LineTimelineProps) {
  const [from, to] = span;
  const x = (p: LinePoint) => ((p.at - from) / (to - from)) * 100;
  const y = (p: LinePoint) => (1 - p.value / max) * 100;
  const d = points.map((p, i) => `${i === 0 ? "M" : "L"}${(x(p) * BOX) / 100} ${(y(p) * BOX) / 100}`).join(" ");
  const last = points.length - 1;
  const place = (i: number) => (i === last ? "end" : i % 2 === 1 ? "above" : "below");
  const at = (p: LinePoint) => ({ "--x": x(p), "--y": y(p) }) as React.CSSProperties;
  const gradient = `${id}-line-gradient`;
  return (
    <figure data-story-reveal className="site-line">
      <figcaption className="sr-only">{label}</figcaption>
      <div className="site-line-chart" aria-hidden="true">
        <div className="site-line-plot">
          <div className="site-line-draw">
            {/* The glow is the same line, wide and blurred (a CSS blur on its own drawing, so the stretch
                of the box does not distort it); the gradient defined here serves both. */}
            <svg className="site-line-svg site-line-glow" viewBox={`0 0 ${BOX} ${BOX}`} preserveAspectRatio="none" focusable="false">
              <defs>
                <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={BOX} y2="0">
                  <stop offset="0" style={{ stopColor: "var(--site-story-indigo)" }} />
                  <stop offset="0.55" style={{ stopColor: "var(--site-story-violet)" }} />
                  <stop offset="1" style={{ stopColor: "var(--site-story-cyan)" }} />
                </linearGradient>
              </defs>
              <path d={d} className="site-line-path" stroke={`url(#${gradient})`} vectorEffect="non-scaling-stroke" />
            </svg>
            <svg className="site-line-svg" viewBox={`0 0 ${BOX} ${BOX}`} preserveAspectRatio="none" focusable="false">
              <path d={d} className="site-line-path" stroke={`url(#${gradient})`} vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          {points.map((p) => (
            <span key={p.id} className="site-line-dot" data-current={p.current ? "" : undefined} style={at(p)} />
          ))}
          {points.map((p, i) =>
            p.weight === "minor" ? (
              <p key={p.id} className="site-line-label text-caption-regular site-on-dark-soft" data-place={place(i)} style={at(p)}>
                {p.display}, {p.label}
              </p>
            ) : (
              <p key={p.id} className="site-line-label" data-place={place(i)} data-current={p.current ? "" : undefined} style={at(p)}>
                <span className="text-site-lead site-on-dark-soft">{p.label}</span>
                <Numeral as="span" value={p.display} tone="ink" size={p.current ? 128 : p.weight === "medium" ? 48 : 40} />
              </p>
            ),
          )}
        </div>
      </div>
      <ol className="site-line-list">
        {points.map((p) =>
          p.weight === "minor" ? (
            <li key={p.id} className="text-caption-regular site-on-dark-soft">
              {p.display}, {p.label}
            </li>
          ) : (
            <li key={p.id} className="flex flex-col gap-4">
              <span className="text-site-lead site-on-dark-soft">{p.label}</span>
              <Numeral as="span" value={p.display} tone="ink" size={p.current ? 72 : 40} />
            </li>
          ),
        )}
      </ol>
    </figure>
  );
}
