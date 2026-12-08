import * as React from "react";
import { cn } from "@/lib/cn";

type BlockHeaderProps = {
  id: string;
  heading: string;
  /** One line at most (20 to 30 words). Leave it out when it would repeat the heading. */
  lead?: string;
  /** The section's one action: at the right end of the heading's line from 768, under the heading on phones. */
  action?: React.ReactNode;
  /** Hide the heading visually (it still names the section for screen readers). */
  hidden?: boolean;
  className?: string;
};

/**
 * A section title (FRAMER-STUDY §3.5, §3.8): the H2 on two lines, 480 wide at most, nothing above it;
 * one quiet action on the same line at the right; one line of lead under it at most.
 */
export function BlockHeader({ id, heading, lead, action, hidden = false, className }: BlockHeaderProps) {
  if (hidden) {
    return (
      <h2 id={id} className="sr-only">
        {heading}
      </h2>
    );
  }
  return (
    <div className={cn("flex flex-col gap-16", className)}>
      <div className="flex flex-col gap-16 md:flex-row md:items-end md:justify-between md:gap-40">
        <h2 id={id} className="site-measure-narrow text-site-h2 text-primary">
          {heading}
        </h2>
        {action ? <div className="hidden shrink-0 md:flex">{action}</div> : null}
      </div>
      {lead ? <p className="site-measure text-site-lead text-secondary">{lead}</p> : null}
      {action ? <div className="flex md:hidden">{action}</div> : null}
    </div>
  );
}
