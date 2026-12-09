import type * as React from "react";
import { CardName } from "@/components/site/blocks/arrow";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import type { Lang } from "@/lib/i18n";

type Branch = { label: string; title: string; link?: { label: string; path: string } };

type ForkProps = {
  lang: Lang;
  /** Names the drawing's gradient (one fork per page). */
  id: string;
  question: string;
  yes: Branch;
  no: Branch;
  note: { text: string; check?: boolean; ref?: string };
};

function Line({ id, d, className, box = "0 0 100 100" }: { id: string; d: string[]; className: string; box?: string }) {
  const lines = (glow: boolean) => (
    <svg className={glow ? "site-fork-svg site-fork-glow" : "site-fork-svg"} viewBox={box} preserveAspectRatio="none" focusable="false">
      {glow ? (
        <defs>
          <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
            <stop offset="0" style={{ stopColor: "var(--site-story-indigo)" }} />
            <stop offset="0.55" style={{ stopColor: "var(--site-story-violet)" }} />
            <stop offset="1" style={{ stopColor: "var(--site-story-cyan)" }} />
          </linearGradient>
        </defs>
      ) : null}
      {d.map((path) => (
        <path key={path} d={path} className="site-fork-path" stroke={`url(#${id})`} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
  return (
    <span className={className} aria-hidden="true">
      {lines(true)}
      {lines(false)}
    </span>
  );
}

/**
 * The fork (9 Dec 2026, plan-A.md › Hurt at work): one question, and a glowing line that runs down
 * from it and splits into two branches, each ending at the cell that answers it, side by side; a
 * quiet line under both. As it enters the stem draws, then the branches, then the two cells rise.
 * On phones it stays a fork: the left branch turns down into the first cell, the right runs down the
 * right edge past it into the second. Without scripts and under reduced motion it is drawn.
 */
export function Fork({ lang, id, question, yes, no, note }: ForkProps) {
  const cell = (branch: Branch, side: "yes" | "no", i: number) => {
    const body = (
      <>
        <span className="text-content-regular text-secondary">{branch.label}</span>
        <span className="site-title-sm text-primary">{branch.link ? <CardName>{branch.title}</CardName> : branch.title}</span>
        {branch.link ? <span className="sr-only">{branch.link.label}</span> : null}
      </>
    );
    const style = { "--i": i } as React.CSSProperties;
    return (
      <li className="site-fork-branch flex" data-side={side} style={style}>
        {branch.link ? (
          <SiteLink lang={lang} path={branch.link.path} className="site-fork-cell site-tint site-focus-inset group">
            {body}
          </SiteLink>
        ) : (
          <p className="site-fork-cell site-tint">{body}</p>
        )}
      </li>
    );
  };
  return (
    <div data-story-reveal className="site-fork">
      <p className="site-fork-question site-tint site-title-lg text-primary">{question}</p>
      {/* From 1024: the stem from the question's middle, then the two branches to the cells' middles. */}
      <Line id={`${id}-fork-wide`} className="site-fork-line site-fork-line-wide" d={["M50 0 V45 C50 75 25 70 25 100", "M50 45 C50 75 75 70 75 100"]} />
      {/* Phones: the left branch into the first cell; the right one out to the right edge, then down. */}
      <Line id={`${id}-fork-narrow`} className="site-fork-line site-fork-line-narrow" d={["M50 0 V40 C50 70 30 70 30 100", "M50 40 C50 70 100 60 100 100"]} />
      <ul className="site-fork-branches">
        {cell(yes, "yes", 0)}
        {cell(no, "no", 1)}
      </ul>
      <p className="site-fork-note text-site-lead text-secondary">
        {note.text} <CheckMark lang={lang} check={note.check} refId={note.ref} />
      </p>
    </div>
  );
}
