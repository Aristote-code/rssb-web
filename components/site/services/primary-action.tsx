import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import type { PrimaryAction as PrimaryActionData, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type PrimaryActionProps = {
  lang: Lang;
  action: Resolved<PrimaryActionData>;
  /** The quieter second way in, under the first. */
  quiet?: boolean;
  /** "Dial", read before a code. */
  dialLabel: string;
  /** "(opens in a new tab)". */
  newTabLabel: string;
  className?: string;
};

/**
 * A service page's one primary action, which is always the place to do the task: another site opened
 * in a new tab (its address under the button), a USSD code to dial shown large in mono, or where it
 * happens when there is nothing to open. Quiet, it is the second way in: a standalone link or a line.
 */
export function PrimaryAction({ lang, action, quiet = false, dialLabel, newTabLabel, className }: PrimaryActionProps) {
  if (action.kind === "portal") {
    if (quiet) {
      return (
        <p className={cn("flex flex-wrap items-center gap-x-8 gap-y-4", className)}>
          <Link href={action.url} variant="standalone" size="md" external newTabLabel={newTabLabel}>
            {action.label}
          </Link>
          <span className="font-mono text-site-stamp text-muted">{action.host}</span>
        </p>
      );
    }
    return (
      <div data-primary-action="" className={cn("flex flex-col items-start gap-8", className)}>
        <Button asChild variant="primary" size="lg" trailingIcon="export">
          <a href={action.url} target="_blank" rel="noopener noreferrer">
            {action.label}
            <span className="sr-only"> {newTabLabel}</span>
          </a>
        </Button>
        <span className="font-mono text-site-stamp text-muted">{action.host}</span>
      </div>
    );
  }
  if (action.kind === "dial") {
    return (
      <div data-primary-action={quiet ? undefined : ""} className={cn("flex flex-col gap-4", className)}>
        <p className={quiet ? "text-caption-medium text-secondary" : "text-content-accent text-primary"}>{action.label}</p>
        <p className={cn("font-mono tabular-nums text-primary", quiet ? "text-site-h3" : "text-site-h2")}>
          <span className="sr-only">{dialLabel} </span>
          {action.code}
        </p>
        {action.note ? <p className="text-caption-regular text-secondary">{action.note}</p> : null}
      </div>
    );
  }
  return (
    <div data-primary-action={quiet ? undefined : ""} className={cn("flex flex-col gap-4", quiet && "border-t border-default pt-16", className)}>
      <p className="text-content-accent text-primary">{action.label}</p>
      <p className="text-content-regular text-secondary">
        {action.text}
      </p>
      {action.link ? (
        <Link asChild variant="standalone" size="sm" arrow="forward" className="mt-4">
          <SiteLink lang={lang} path={action.link.path}>
            {action.link.label}
          </SiteLink>
        </Link>
      ) : null}
    </div>
  );
}
