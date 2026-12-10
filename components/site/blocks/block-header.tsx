import * as React from "react";
import { cn } from "@/lib/cn";

type BlockHeaderProps = {
  id: string;
  heading: string;
  /** One line at most. Leave it out when it would repeat the heading. */
  lead?: string;
  /** The section's one quiet action: at the right end of the heading row, level with the H2's last line (under the heading on phones). */
  action?: React.ReactNode;
  /** On the dark stage: the heading white, the lead at 65% white. */
  onDark?: boolean;
  className?: string;
};

/**
 * A section head (BRIEF "Design language, 8 Dec 2026" rule 5): the H2 on two lines at most at the left,
 * one lead line in the secondary colour, and the one quiet action at the right end of the row.
 * Nothing above it.
 */
export function BlockHeader({ id, heading, lead, action, onDark = false, className }: BlockHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-16 md:flex-row md:items-end md:justify-between md:gap-40", className)}>
      <div className="flex flex-col gap-16">
        <h2 id={id} className={cn("site-measure-narrow text-site-h2", onDark ? "site-on-dark" : "text-primary")}>
          {heading}
        </h2>
        {lead ? <p className={cn("site-measure text-site-lead", onDark ? "site-on-dark-faint" : "text-secondary")}>{lead}</p> : null}
      </div>
      {action ? <div className="flex shrink-0 md:pb-4">{action}</div> : null}
    </div>
  );
}
