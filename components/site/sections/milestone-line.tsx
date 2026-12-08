import type * as React from "react";
import { CheckMark } from "@/components/site/check-mark";
import { Icon, type IconName } from "@/components/ui/icon";
import type { Milestone, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type MilestoneLineProps = {
  lang: Lang;
  items: Resolved<Milestone>[];
  /** Names the scrolling region on phones. */
  regionLabel: string;
  /** On an indigo band: the inverse focus ring. */
  inverse?: boolean;
  /**
   * line (default): the lifeline's hairline with icon discs. cells (rollout B, 8 Dec 2026): one cell per
   * milestone in one row, no line and no icons; soft cards on the stage (`inverse`), tint cells on white.
   */
  variant?: "line" | "cells";
};

/**
 * Dated milestones on one horizontal line: the homepage lifeline's line and nodes in the tint colour (globals.css ›
 * Lifeline), a column per milestone from 1024, scrolling sideways with snap on phones and tablets (the
 * region is focusable so the keyboard can scroll it). Each has its date, what happened, one line and
 * its source.
 */
export function MilestoneLine({ lang, items, regionLabel, inverse, variant = "line" }: MilestoneLineProps) {
  if (items.length === 0) return null;
  if (variant === "cells") {
    return (
      <ol
        aria-label={regionLabel}
        className={cn("site-milestone-cells", inverse ? "gap-8" : "site-tint-grid site-r-card")}
        style={{ "--site-columns": items.length } as React.CSSProperties}
      >
        {items.map((item) => (
          <li key={item.id} className={cn("site-cell flex flex-col gap-12", inverse ? "site-soft site-r-card" : "site-tint")}>
            <p className={cn("text-caption-regular tabular-nums", inverse ? "site-on-dark-faint" : "text-secondary")}>{item.date}</p>
            <h3 className={cn("site-title-sm", inverse ? "site-on-dark" : "text-primary")}>
              {item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
            </h3>
            <p className={cn("text-content-regular", inverse ? "site-on-dark-soft" : "text-secondary")}>{item.body}</p>
            <p className={cn("mt-auto pt-8 text-site-stamp", inverse ? "site-on-dark-faint" : "text-muted")}>{item.source}</p>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <div
      role="region"
      aria-label={regionLabel}
      tabIndex={0}
      className={cn(
        "site-lifeline -mx-16 overflow-x-auto px-16 pb-8 focus-visible:focus-ring sm:-mx-24 sm:px-24 lg:mx-0 lg:overflow-visible lg:px-0",
        inverse && "focus-visible:focus-ring-inverse",
      )}
    >
      <ol className="site-milestones relative flex w-max lg:grid lg:w-full" style={{ "--site-columns": items.length } as React.CSSProperties}>
        {items.map((item) => (
          <li key={item.id} className="site-lifeline-item relative flex flex-col gap-24 pr-24">
            <span aria-hidden="true" className="site-lifeline-line absolute block" />
            <span aria-hidden="true" className="site-lifeline-node relative flex items-center justify-center">
              <Icon name={item.icon as IconName} variant="bulk" size={20} className="text-icon-brand" />
            </span>
            <div className="flex flex-col gap-12">
              <p className="text-caption-regular tabular-nums text-secondary">{item.date}</p>
              <h3 className="text-highlight-medium text-primary">
                {item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
              </h3>
              <p className="text-content-regular text-secondary">{item.body}</p>
              <p className="text-caption-regular text-secondary">{item.source}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
