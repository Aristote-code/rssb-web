import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Link } from "@/components/ui/link";
import type { Figure, LinkRef, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type BigNumberProps = {
  lang: Lang;
  figure?: Resolved<Figure>;
  /** One sentence under the number: what it is for. */
  line?: string;
  link?: Resolved<LinkRef>;
  className?: string;
};

/**
 * NBIM's one number (PATTERNS T9 §1): what it counts in a small label, the figure at display size in the
 * serif, its date and source directly under it (CPP prints "Fund at September 30" under its number), then
 * one sentence and one link. Left-aligned under a hairline, so it reads as a statement of record, not a
 * ticker. On a dark band it takes the dark tokens. Renders nothing without a figure.
 */
export function BigNumber({ lang, figure, line, link, className }: BigNumberProps) {
  if (!figure) return null;
  return (
    <div className={cn("flex flex-col gap-24 border-t border-default pt-32 lg:flex-row lg:items-end lg:justify-between lg:gap-64", className)}>
      <div className="flex min-w-0 flex-col gap-12">
        <p className="text-highlight-medium text-secondary">{figure.label}</p>
        <p className="font-serif text-site-display tabular-nums text-primary">{figure.value}</p>
        <SourceStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} />
      </div>
      {line || link ? (
        <div className="flex flex-col gap-16 lg:w-5/12 lg:pb-8">
          {line ? <p className="text-site-lead text-secondary">{line}</p> : null}
          {link ? (
            <Link asChild variant="standalone" size="md" arrow="forward">
              <SiteLink lang={lang} path={link.path}>
                {link.label}
              </SiteLink>
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
