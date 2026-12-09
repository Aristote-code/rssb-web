import type * as React from "react";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { GlowPictogram } from "@/components/site/story/glow-pictogram";
import type { PictogramName, Resolved, Stamp } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { lineColour } from "@/lib/story-art";

type SalaryLoopProps = {
  lang: Lang;
  /** Names the drawing's gradients (one loop per page). */
  id: string;
  nodes: { you: string; employer: string; rssb: string };
  /** The three flows, in the order they happen, each a whole sentence. */
  salary: string;
  claim: string;
  repay: string;
  repayStamp: Resolved<Stamp>;
  pictogram: PictogramName;
  label: string;
};

type Flow = "salary" | "claim" | "repay";
type Point = [number, number];
type Layout = {
  box: [number, number];
  ring: { c: Point; r: number };
  you: Point;
  /** Each flow's path, its arrowhead at its middle, and where its label sits (wide only). */
  paths: Record<Flow, string>;
  arrows: Record<Flow, string>;
};

/* The ring runs between your employer (its right) and RSSB (its left): the claim goes over the top,
   the repayment comes back under it; your salary leaves the employer on a straight line to you. */
const WIDE: Layout = {
  box: [1000, 520],
  ring: { c: [330, 250], r: 160 },
  you: [850, 250],
  paths: {
    salary: "M490 250 L850 250",
    claim: "M490 250 A160 160 0 0 0 170 250",
    repay: "M170 250 A160 160 0 0 0 490 250",
  },
  arrows: { salary: "M662 242 L670 250 L662 258", claim: "M338 82 L330 90 L338 98", repay: "M322 402 L330 410 L322 418" },
};
const NARROW: Layout = {
  box: [360, 520],
  ring: { c: [170, 170], r: 120 },
  you: [290, 450],
  paths: {
    salary: "M290 170 L290 450",
    claim: "M290 170 A120 120 0 0 0 50 170",
    repay: "M50 170 A120 120 0 0 0 290 170",
  },
  arrows: { salary: "M282 302 L290 310 L298 302", claim: "M178 42 L170 50 L178 58", repay: "M162 282 L170 290 L162 298" },
};
const FLOWS: Flow[] = ["salary", "claim", "repay"];

function Drawing({ id, layout, nodes, pictogram, labels, wide }: { id: string; layout: Layout; nodes: SalaryLoopProps["nodes"]; pictogram: PictogramName; labels?: React.ReactNode; wide: boolean }) {
  const [w, h] = layout.box;
  const { c, r } = layout.ring;
  const at = ([x, y]: Point) => ({ left: `${(x / w) * 100}%`, top: `${(y / h) * 100}%` });
  const ends: Record<Flow, [Point, Point]> = {
    salary: [[c[0] + r, c[1]], layout.you],
    claim: [[c[0] + r, c[1]], [c[0] - r, c[1]]],
    repay: [[c[0] - r, c[1]], [c[0] + r, c[1]]],
  };
  const grad = (f: Flow) => `${id}-${wide ? "wide" : "narrow"}-${f}`;
  const lines = (glow: boolean) => (
    <svg className={glow ? "site-loop-svg site-loop-glow" : "site-loop-svg"} viewBox={`0 0 ${w} ${h}`} focusable="false">
      {glow ? (
        <defs>
          {FLOWS.map((f, i) => (
            <linearGradient key={f} id={grad(f)} gradientUnits="userSpaceOnUse" x1={ends[f][0][0]} y1={ends[f][0][1]} x2={ends[f][1][0]} y2={ends[f][1][1]}>
              <stop offset="0" style={{ stopColor: lineColour(i / 3) }} />
              <stop offset="1" style={{ stopColor: lineColour((i + 1) / 3) }} />
            </linearGradient>
          ))}
        </defs>
      ) : null}
      {FLOWS.map((f, i) => (
        <g key={f} className="site-loop-flow" style={{ "--k": i } as React.CSSProperties}>
          <path d={layout.paths[f]} pathLength={100} className="site-loop-path" stroke={`url(#${grad(f)})`} />
          {glow ? null : <path d={layout.arrows[f]} className="site-loop-arrow" stroke={`url(#${grad(f)})`} />}
          {glow ? null : <path d={layout.paths[f]} pathLength={100} className="site-loop-dot" data-last={i === FLOWS.length - 1 ? "" : undefined} />}
        </g>
      ))}
    </svg>
  );
  return (
    <div className={wide ? "site-loop-stage site-loop-wide" : "site-loop-stage site-loop-narrow"} style={{ aspectRatio: `${w} / ${h}` }} aria-hidden="true">
      {lines(true)}
      {lines(false)}
      <span className="site-loop-art" style={at(c)}>
        <GlowPictogram name={pictogram} sizes={wide ? "160px" : "96px"} surface="white" className="site-loop-object" />
      </span>
      <span className="site-loop-node" data-node="rssb" style={at([c[0] - r, c[1]])}>
        {nodes.rssb}
      </span>
      <span className="site-loop-node" data-node="employer" style={at([c[0] + r, c[1]])}>
        {nodes.employer}
      </span>
      <span className="site-loop-node" data-node="you" style={at(layout.you)}>
        {nodes.you}
      </span>
      {labels}
    </div>
  );
}

/**
 * The salary loop (9 Dec 2026, plan-A.md › Having a baby): who pays you while you are on maternity
 * leave. Your employer, RSSB and you as three discs; a ring between your employer and RSSB, the claim
 * going over it and the repayment coming back under it, and your salary leaving your employer on a
 * straight line to you; the moment's 3D object in the ring. Each flow is a whole sentence beside its
 * line (in a list under the drawing below 1024, each with a short piece of its line's colour). As it
 * enters, the salary draws first and "You" lights, then the claim, then the repayment, 400ms each,
 * with one glowing dot riding them back to your employer. Without scripts and under reduced motion
 * all is drawn, with no dot. The drawings are decorative: the three sentences are read in order.
 */
export function SalaryLoop({ lang, id, nodes, salary, claim, repay, repayStamp, pictogram, label }: SalaryLoopProps) {
  const text: Record<Flow, string> = { salary, claim, repay };
  const stamp = <QuietStamp lang={lang} asAt={repayStamp.asAt} source={repayStamp.source} sourceLong={repayStamp.sourceLong} check={repayStamp.check} tone="light" />;
  const [w, h] = WIDE.box;
  const place = (x: number, y: number) => ({ left: `${(x / w) * 100}%`, top: `${(y / h) * 100}%` });
  const wideLabels = (
    <>
      <p className="site-loop-label text-site-lead text-primary" data-place="above" style={{ ...place(670, 226), "--k": 0 } as React.CSSProperties}>
        {salary}
      </p>
      <p className="site-loop-label text-site-lead text-primary" data-place="above" style={{ ...place(330, 72), "--k": 1 } as React.CSSProperties}>
        {claim}
      </p>
      <span className="site-loop-label flex flex-col items-center gap-8" data-place="below" style={{ ...place(330, 428), "--k": 2 } as React.CSSProperties}>
        <span className="text-site-lead text-primary">{repay}</span>
        {stamp}
      </span>
    </>
  );
  return (
    <figure data-story-reveal className="site-loop">
      <Drawing id={id} layout={WIDE} nodes={nodes} pictogram={pictogram} labels={wideLabels} wide />
      <Drawing id={id} layout={NARROW} nodes={nodes} pictogram={pictogram} wide={false} />
      <ol aria-label={label} className="site-loop-list">
        {FLOWS.map((f, i) => (
          <li key={f} className="site-loop-item">
            <span className="site-loop-swatch" aria-hidden="true" style={{ "--from": lineColour(i / 3), "--to": lineColour((i + 1) / 3) } as React.CSSProperties} />
            <span className="flex flex-col gap-8">
              <span className="text-site-lead text-primary">{text[f]}</span>
              {f === "repay" ? stamp : null}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
