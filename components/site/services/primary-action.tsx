import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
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
 * happens when there is nothing to open. It sits on the stage: the main way in is the white filled
 * button, the second a quiet button or a line.
 */
export function PrimaryAction({ lang, action, quiet = false, dialLabel, newTabLabel, className }: PrimaryActionProps) {
  if (action.kind === "portal") {
    if (quiet) {
      return (
        <p className={cn("flex flex-wrap items-center gap-x-12 gap-y-4", className)}>
          <a href={action.url} target="_blank" rel="noopener noreferrer" className="site-quiet-button site-button-lg text-content-regular focus-visible:focus-ring focus-visible:focus-ring-inverse">
            {action.label}
            <span className="sr-only"> {newTabLabel}</span>
          </a>
          <span className="text-caption-regular site-on-dark-faint">{action.host}</span>
        </p>
      );
    }
    return (
      <div data-primary-action="" className={cn("flex flex-col items-start gap-8", className)}>
        <a href={action.url} target="_blank" rel="noopener noreferrer" className="site-solid-button text-content-regular focus-visible:focus-ring focus-visible:focus-ring-inverse">
          {action.label}
          <span className="sr-only"> {newTabLabel}</span>
          <svg aria-hidden="true" viewBox="0 0 20 20" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 4H4.5A.5.5 0 0 0 4 4.5v11a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 .5-.5V12M11 4h5v5M16 4l-7 7" />
          </svg>
        </a>
        <span className="text-caption-regular site-on-dark-faint">{action.host}</span>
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
    <div data-primary-action={quiet ? undefined : ""} className={cn("flex flex-col gap-4", className)}>
      <p className="text-content-accent text-primary">{action.label}</p>
      <p className="text-content-regular text-secondary">
        {action.text}
      </p>
      {action.link ? (
        <div className="flex pt-8">
          <SiteLink lang={lang} path={action.link.path} className="site-quiet-button text-caption-regular focus-visible:focus-ring focus-visible:focus-ring-inverse">
            {action.link.label}
          </SiteLink>
        </div>
      ) : null}
    </div>
  );
}
