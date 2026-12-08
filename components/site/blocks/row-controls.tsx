"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type RowControlsProps = {
  /** The id of the scrolling row. */
  target: string;
  previousLabel: string;
  nextLabel: string;
  className?: string;
};

function Chevron({ back }: { back?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d={back ? "M12 5l-5 5 5 5" : "M8 5l5 5-5 5"} />
    </svg>
  );
}

/**
 * The previous and next pair for a sideways row (one quiet control): two 36 icon buttons that move
 * the row by one card. The row itself stays a focusable region the keyboard can scroll; these are
 * an extra for pointer users and are greyed out at either end.
 */
export function RowControls({ target, previousLabel, nextLabel, className }: RowControlsProps) {
  const [atStart, setAtStart] = React.useState(true);
  const [atEnd, setAtEnd] = React.useState(false);

  React.useEffect(() => {
    const row = document.getElementById(target);
    if (!row) return;
    const update = () => {
      setAtStart(row.scrollLeft <= 2);
      setAtEnd(row.scrollLeft + row.clientWidth >= row.scrollWidth - 2);
    };
    update();
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      row.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [target]);

  const move = (direction: 1 | -1) => {
    const row = document.getElementById(target);
    const card = row?.querySelector("li");
    if (!row || !card) return;
    const gap = parseFloat(getComputedStyle(card.parentElement as Element).columnGap) || 0;
    row.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap) });
  };

  return (
    <div className={cn("flex gap-8", className)}>
      <button type="button" aria-label={previousLabel} aria-controls={target} disabled={atStart} onClick={() => move(-1)} className="site-quiet-button site-quiet-button-icon focus-visible:focus-ring">
        <Chevron back />
      </button>
      <button type="button" aria-label={nextLabel} aria-controls={target} disabled={atEnd} onClick={() => move(1)} className="site-quiet-button site-quiet-button-icon focus-visible:focus-ring">
        <Chevron />
      </button>
    </div>
  );
}
