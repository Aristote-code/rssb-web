import type * as React from "react";
import { GlowPictogram } from "@/components/site/story/glow-pictogram";

type UntangleProps = {
  before: { label: string; start: string; end: string; loops: string[] };
  after: { label: string; stations: string[] };
  label: string;
};

type Shape = { width: number; height: number; from: number; to: number; middle: number; ratio: number };

/* Wide (from 768) and narrow drawings of the knotted path: a looped curve (a prolate trochoid) with one
   loop per old step, drawn between two straight runs from "Your payroll" to "Paid". */
const WIDE: Shape = { width: 1200, height: 300, from: 80, to: 1120, middle: 150, ratio: 2.4 };
const NARROW: Shape = { width: 350, height: 120, from: 28, to: 322, middle: 64, ratio: 3 };

function knot(shape: Shape, loops: number) {
  const { width, from, to, middle, ratio } = shape;
  const r = (to - from) / (2 * Math.PI * loops);
  const d = r * ratio;
  const x0 = from + r * Math.PI;
  const point = (t: number) => [x0 + r * t - d * Math.sin(t), middle - d * Math.cos(t)];
  const steps = loops * 48;
  const start = -Math.PI;
  const end = Math.PI * (2 * loops - 1);
  const pts: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const [x, y] = point(start + ((end - start) * i) / steps);
    pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  const path = `M4 ${(middle + d).toFixed(1)} L${pts.join(" L")} L${(width - 4).toFixed(1)} ${(middle + d).toFixed(1)}`;
  const tops = Array.from({ length: loops }, (_, k) => ({ x: x0 + r * 2 * Math.PI * k, top: middle - d, bottom: middle + d }));
  return { path, tops, d };
}

const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(2)}%`;

/**
 * The untangle (9 Dec 2026, plan-B.md › Ishema): two whole paths from your payroll to paid, one over
 * the other. Before Ishema a grey line knots through seven loops, one per old step, each numbered and
 * labelled (above and below in turn from 768, as a numbered list under it on phones). With Ishema a
 * straight glowing line with what happens on it, ending at the employers object. As it enters the
 * knotted line draws slowly along its loops, each label appearing as it passes; then the straight line
 * draws in a moment and the object rises. The difference in time is the point. Drawn and still without
 * scripts and under reduced motion.
 */
export function Untangle({ before, after, label }: UntangleProps) {
  const wide = knot(WIDE, before.loops.length);
  const narrow = knot(NARROW, before.loops.length);
  const [first, middle, last] = after.stations;
  const n = before.loops.length;
  return (
    <div data-story-reveal className="site-untangle" role="group" aria-label={label}>
      <div className="site-untangle-row">
        <p className="site-untangle-label text-content-accent text-secondary">{before.label}</p>
        <div className="site-untangle-before">
          <div className="site-untangle-ends text-content-regular text-secondary" aria-hidden="true">
            <span>{before.start}</span>
            <span>{before.end}</span>
          </div>
          {[
            { shape: WIDE, k: wide, className: "site-untangle-draw site-untangle-draw-wide" },
            { shape: NARROW, k: narrow, className: "site-untangle-draw site-untangle-draw-narrow" },
          ].map(({ shape, k, className }) => (
            <div key={className} className={className} style={{ aspectRatio: `${shape.width} / ${shape.height}` } as React.CSSProperties} aria-hidden="true">
              <svg viewBox={`0 0 ${shape.width} ${shape.height}`} focusable="false">
                <path d={k.path} pathLength={1} className="site-untangle-knot" />
                <circle cx={4} cy={shape.middle + k.d} r={4} className="site-untangle-node" />
                <circle cx={shape.width - 4} cy={shape.middle + k.d} r={4} className="site-untangle-node" />
              </svg>
              {k.tops.map((top, i) => (
                <span
                  key={i}
                  className="site-untangle-num"
                  style={{ left: pct(top.x, shape.width), top: pct(top.top, shape.height), "--i": i, "--n": n } as React.CSSProperties}
                >
                  {i + 1}
                </span>
              ))}
              {shape === WIDE ? (
                <>
                  <span className="site-untangle-end text-content-regular text-secondary" data-side="start" style={{ top: pct(shape.middle + k.d, shape.height) }}>
                    {before.start}
                  </span>
                  <span className="site-untangle-end text-content-regular text-secondary" data-side="end" style={{ top: pct(shape.middle + k.d, shape.height) }}>
                    {before.end}
                  </span>
                </>
              ) : null}
              {shape === WIDE
                ? k.tops.map((top, i) => (
                    <span
                      key={`l${i}`}
                      className="site-untangle-loop text-caption-regular text-primary"
                      data-side={i % 2 === 0 ? "above" : "below"}
                      style={{ left: pct(top.x, shape.width), top: pct(i % 2 === 0 ? top.top : top.bottom, shape.height), "--i": i, "--n": n } as React.CSSProperties}
                    >
                      {before.loops[i]}
                    </span>
                  ))
                : null}
            </div>
          ))}
          {/* The steps as a list: read by screen readers everywhere, shown on phones. */}
          <ol className="site-untangle-list">
            {before.loops.map((loop, i) => (
              <li key={i} className="text-content-regular text-primary" style={{ "--i": i, "--n": n } as React.CSSProperties}>
                <span className="site-untangle-num site-untangle-num-static" aria-hidden="true">
                  {i + 1}
                </span>
                {loop}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="site-untangle-row">
        <p className="site-untangle-label text-content-accent text-primary">{after.label}</p>
        <div className="site-untangle-after">
          <div className="site-untangle-line" aria-hidden="true">
            <span className="site-untangle-bar" />
            <span className="site-untangle-dot" data-at="start" />
            <span className="site-untangle-dot" data-at="end" />
            {middle ? <span className="site-untangle-on text-caption-regular text-primary">{middle}</span> : null}
            <GlowPictogram name="employers" sizes="(min-width: 1024px) 120px, 80px" surface="white" className="site-untangle-art" />
          </div>
          <ol className="site-untangle-stations">
            {[first, middle, last].map((station, i) =>
              station ? (
                <li key={i} className="text-content-regular text-primary" data-at={i === 0 ? "start" : i === 1 ? "middle" : "end"}>
                  {station}
                </li>
              ) : null,
            )}
          </ol>
        </div>
      </div>
    </div>
  );
}
