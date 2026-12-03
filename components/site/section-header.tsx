import * as React from "react";
import { cn } from "@/lib/cn";

type SectionHeaderProps = {
  id: string;
  heading: string;
  lead?: string;
  /** A small link or button, bottom-aligned to the heading's last line on the right (PATTERNS §1.2). */
  action?: React.ReactNode;
  className?: string;
};

/** The one section header shape: H2 on the left (two lines at most), one quiet action on the right. */
export function SectionHeader({ id, heading, lead, action, className }: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-24 md:flex-row md:items-end md:justify-between", className)}>
      <div className="site-measure flex flex-col gap-16">
        <h2 id={id} className="font-serif text-site-h2 text-primary">
          {heading}
        </h2>
        {lead ? <p className="text-site-lead text-secondary">{lead}</p> : null}
      </div>
      {action ? <div className="flex shrink-0">{action}</div> : null}
    </div>
  );
}
