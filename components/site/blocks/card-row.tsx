import * as React from "react";
import { cn } from "@/lib/cn";

/**
 * A sideways row of tall cards (Framer's story-card row, FRAMER-STUDY §1.5 I): cards 360 wide (280 on
 * phones) and 384 tall at least (320 on phones), 8 apart, in one row that scrolls sideways and snaps, running to the viewport's
 * right edge. It never drifts. The region is focusable so the keyboard can scroll it.
 */
export function CardRow({ label, ordered = false, children, className }: { label: string; ordered?: boolean; children: React.ReactNode; className?: string }) {
  const List = ordered ? "ol" : "ul";
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className={cn("site-card-row -mx-16 overflow-x-auto px-16 pb-16 focus-visible:focus-ring sm:-mx-24 sm:px-24", className)}
    >
      <List className="flex w-max gap-8">{children}</List>
    </div>
  );
}

/** One item of a CardRow: an optional line above the card (the lifeline's node), then the card itself. */
export function CardRowItem({ above, children, className }: { above?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <li className={cn("site-card-row-item relative flex flex-col gap-16", className)}>
      {above}
      <div className="site-card-row-card flex flex-1 flex-col gap-24 rounded-xl border border-default bg-surface p-24 md:p-32">{children}</div>
    </li>
  );
}
