import type * as React from "react";
import { Numeral } from "@/components/site/story/numeral";

export type CurvePoint = {
  id: string;
  value: number;
  /** As written: "Rwf 48.7 billion". */
  display: string;
  /** The date it is true for: "30 Jun 2024". */
  asAt: string;
};

type AreaCurveProps = {
  /** Names the drawing's gradients (one per page). */
  id: string;
  /** In time order, evenly spaced (one a year). Only the first and the last are labelled. */
  points: CurvePoint[];
  /** What the curve counts ("Member savings, audited"): over the last value. */
  measure: string;
  /** The last value's stamp, under it. */
  stamp?: React.ReactNode;
  /** The drawing read in words, before the points. */
  label: string;
};

/* The curve is drawn in a 1000 × 1000 box stretched over the plot, its stroke kept even
   (non-scaling-stroke); the dots are placed over it by percentage. */
const BOX = 1000;

/** A smooth path through the points that never overshoots them (monotone cubic, Fritsch–Carlson). */
function smooth(xs: number[], ys: number[]): string {
  const n = xs.length;
  if (n < 2) return "";
  const dx = xs.slice(1).map((x, i) => x - xs[i]);
  const slope = ys.slice(1).map((y, i) => (y - ys[i]) / dx[i]);
  const m = xs.map((_, i) => (i === 0 ? slope[0] : i === n - 1 ? slope[n - 2] : slope[i - 1] * slope[i] <= 0 ? 0 : (slope[i - 1] + slope[i]) / 2));
  for (let i = 0; i < n - 1; i++) {
    if (slope[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / slope[i];
    const b = m[i + 1] / slope[i];
    const h = a * a + b * b;
    if (h > 9) {
      const t = 3 / Math.sqrt(h);
      m[i] = t * a * slope[i];
      m[i + 1] = t * b * slope[i];
    }
  }
  const f = (v: number) => Math.round(v * 10) / 10;
  let d = `M${f(xs[0])} ${f(ys[0])}`;
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i] / 3;
    d += ` C${f(xs[i] + h)} ${f(ys[i] + m[i] * h)} ${f(xs[i + 1] - h)} ${f(ys[i + 1] - m[i + 1] * h)} ${f(xs[i + 1])} ${f(ys[i + 1])}`;
  }
  return d;
}

/**
 * A glowing area curve (9 Dec 2026), on the dark stage: one smooth line rising through the values to
 * scale, its stroke the glowing gradient (indigo, violet, cyan), the area under it filled with violet
 * fading to nothing at the baseline. Only its ends are labelled: the first value small at its foot, the
 * last as a numeral on ink at 128 over the end of the line, with what it counts and its stamp. As it
 * enters the line draws itself from the left (1.6s), the fill rises under it and the last value
 * appears as the line reaches it. Without scripts and under reduced motion it is drawn. The drawing is
 * decorative: the values are also a list, read in order.
 */
export function AreaCurve({ id, points, measure, stamp, label }: AreaCurveProps) {
  if (points.length < 2) return null;
  const first = points[0];
  const last = points[points.length - 1];
  const max = Math.max(...points.map((p) => p.value));
  const xs = points.map((_, i) => (i / (points.length - 1)) * BOX);
  const ys = points.map((p) => (1 - p.value / max) * BOX);
  const line = smooth(xs, ys);
  const area = `${line} L${BOX} ${BOX} L0 ${BOX} Z`;
  const stroke = `${id}-curve-stroke`;
  const fill = `${id}-curve-fill`;
  const at = (i: number) => ({ "--x": (xs[i] / BOX) * 100, "--y": (ys[i] / BOX) * 100 }) as React.CSSProperties;
  return (
    <figure data-story-reveal className="site-curve">
      <figcaption className="sr-only">{label}</figcaption>
      <div className="site-curve-end">
        <p className="text-site-lead site-on-dark-soft">{measure}</p>
        <Numeral value={last.display} tone="ink" size={128} aria-hidden />
        {stamp}
      </div>
      <div className="site-curve-chart" aria-hidden="true">
        <div className="site-curve-plot">
          <div className="site-curve-draw">
            {/* The glow is the same line, wide and blurred, in its own drawing; the gradients defined here serve all three. */}
            <svg className="site-curve-svg site-curve-glow" viewBox={`0 0 ${BOX} ${BOX}`} preserveAspectRatio="none" focusable="false">
              <defs>
                <linearGradient id={stroke} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={BOX} y2="0">
                  <stop offset="0" style={{ stopColor: "var(--site-story-indigo)" }} />
                  <stop offset="0.55" style={{ stopColor: "var(--site-story-violet)" }} />
                  <stop offset="1" style={{ stopColor: "var(--site-story-cyan)" }} />
                </linearGradient>
                <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" style={{ stopColor: "var(--site-story-violet)", stopOpacity: 0.42 }} />
                  <stop offset="0.6" style={{ stopColor: "var(--site-story-indigo)", stopOpacity: 0.12 }} />
                  <stop offset="1" style={{ stopColor: "var(--site-story-indigo)", stopOpacity: 0 }} />
                </linearGradient>
              </defs>
              <path d={line} className="site-curve-line" stroke={`url(#${stroke})`} vectorEffect="non-scaling-stroke" />
            </svg>
            <svg className="site-curve-svg" viewBox={`0 0 ${BOX} ${BOX}`} preserveAspectRatio="none" focusable="false">
              <path d={area} className="site-curve-area" fill={`url(#${fill})`} />
              <path d={line} className="site-curve-line" stroke={`url(#${stroke})`} vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <span className="site-curve-dot" style={at(0)} />
          <span className="site-curve-dot" data-end="" style={at(points.length - 1)} />
        </div>
        <p className="site-curve-start text-caption-regular site-on-dark-soft">
          {first.display}, {first.asAt}
        </p>
      </div>
      <ol className="sr-only">
        {points.map((p, i) => (
          <li key={p.id}>{i === 0 || i === points.length - 1 ? `${p.asAt}: ${p.display}` : p.display}</li>
        ))}
      </ol>
    </figure>
  );
}
