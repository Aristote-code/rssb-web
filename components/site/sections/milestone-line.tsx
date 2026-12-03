import type * as React from "react";
import { CheckMark } from "@/components/site/check-mark";
import { Reveal } from "@/components/site/reveal";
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
};

/**
 * Dated milestones on one horizontal line: the homepage lifeline's line and nodes (globals.css ›
 * Lifeline), a column per milestone from 1024, scrolling sideways with snap on phones and tablets (the
 * region is focusable so the keyboard can scroll it). Each has its date, what happened, one line and
 * its source.
 */
export function MilestoneLine({ lang, items, regionLabel, inverse }: MilestoneLineProps) {
  if (items.length === 0) return null;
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
      <Reveal as="ol" className="site-milestones relative flex w-max lg:grid lg:w-full" style={{ "--site-columns": items.length } as React.CSSProperties}>
        {items.map((item) => (
          <li key={item.id} className="site-lifeline-item relative flex flex-col gap-24 pr-24">
            <span aria-hidden="true" className="site-lifeline-line absolute block" />
            <span aria-hidden="true" className="site-lifeline-node relative flex items-center justify-center">
              <Icon name={item.icon as IconName} variant="bulk" size={20} className="text-icon-brand" />
            </span>
            <div className="flex flex-col gap-12">
              <p className="font-mono text-site-stamp text-muted">{item.date}</p>
              <h3 className="text-highlight-medium text-primary">
                {item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
              </h3>
              <p className="text-caption-regular text-secondary">{item.body}</p>
              <p className="font-mono text-site-stamp text-muted">{item.source}</p>
            </div>
          </li>
        ))}
      </Reveal>
    </div>
  );
}
