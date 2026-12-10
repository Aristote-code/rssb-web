"use client";

import * as React from "react";

type LitStatementProps = {
  body: string;
  /** RSSB's own line, in its language ("rw"), then its English. */
  line: { text: string; lang: string };
  translation: string;
  stamp: { label: string; source: string };
};

/* The words at the lighting edge, in the brand indigo (Framer's blue edge). */
const EDGE = 3;

function Words({ text, from }: { text: string; from: number }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <React.Fragment key={i}>
          {i > 0 ? " " : null}
          <span data-word={from + i} className="site-lit-word">
            {word}
          </span>
        </React.Fragment>
      ))}
    </>
  );
}

/**
 * A statement that lights up as you scroll (Framer S75, 9 Dec 2026): two short paragraphs set large,
 * nothing else. Each word starts in a grey that still reads (5:1 on white) and turns to the text
 * colour in reading order as the block travels up the viewport, the last few at the edge in indigo;
 * the closing line, RSSB's own, stays indigo once lit. Only forward: a lit word stays lit. Without
 * scripts, under reduced motion, or when the block is already on screen at load, every word is lit.
 * The words are spans inside real paragraphs, so they are read as plain text.
 */
export function LitStatement({ body, line, translation, stamp }: LitStatementProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const bodyCount = body.split(" ").length;
  const lineCount = line.text.split(" ").length;

  React.useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (root.getBoundingClientRect().top < window.innerHeight) return;
    const words = Array.from(root.querySelectorAll<HTMLElement>("[data-word]"));
    let lit = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const vh = window.innerHeight;
      // From the block's top at 80% of the viewport to its foot at 50%.
      const progress = (vh * 0.8 - rect.top) / (vh * 0.3 + rect.height);
      const next = Math.max(lit, Math.round(Math.min(1, Math.max(0, progress)) * words.length));
      if (next === lit && lit !== 0) return;
      lit = next;
      words.forEach((word, i) => {
        const state = i < lit - EDGE || lit === words.length ? "on" : i < lit ? "edge" : "";
        if (word.dataset.state !== state) word.dataset.state = state;
      });
      if (lit === words.length) {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
      }
    };
    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };
    root.setAttribute("data-armed", "");
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="site-lit">
      <p className="site-lit-text">
        <Words text={body} from={0} />
      </p>
      <p className="site-lit-text site-lit-line">
        <span lang={line.lang}>
          <Words text={line.text} from={bodyCount} />
        </span>{" "}
        <Words text={translation} from={bodyCount + lineCount} />
      </p>
      <p className="site-lit-stamp text-site-stamp text-muted">
        {stamp.label} · {stamp.source}
      </p>
    </div>
  );
}
