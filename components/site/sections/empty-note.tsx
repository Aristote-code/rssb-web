import type * as React from "react";
import { CheckMark } from "@/components/site/check-mark";
import { EmptyState } from "@/components/ui/empty-state";
import type { IconName } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

type EmptyNoteProps = {
  lang: Lang;
  title: string;
  body: string;
  /** "empty": nothing here yet; "no-results": a search or filter matched nothing. */
  variant?: "empty" | "no-results";
  icon?: IconName;
  /** One link or Button: where to look instead. */
  action?: React.ReactNode;
  check?: boolean;
  refId?: string;
  titleAs?: "h2" | "h3";
  className?: string;
};

/**
 * An honest "nothing here" (the design-system EmptyState, centred, in a hairline box): what is not here,
 * why, and where to look instead. For open roles when none are open, a search with no results, a list a
 * filter has emptied.
 */
export function EmptyNote({ lang, title, body, variant = "empty", icon, action, check, refId, titleAs = "h3", className }: EmptyNoteProps) {
  return (
    <div className={cn("rounded-xl border border-default", className)}>
      {/* RSSB-GAP: illustration · EmptyState media for "no open roles" and "no search results" · the icon holder is used until the illustration set has these scenarios */}
      <EmptyState
        variant={variant}
        icon={icon}
        titleAs={titleAs}
        title={title}
        description={
          <>
            {body} <CheckMark lang={lang} check={check} refId={refId} />
          </>
        }
        actions={action}
      />
    </div>
  );
}
