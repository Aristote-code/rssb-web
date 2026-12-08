import { CardName } from "@/components/site/blocks/arrow";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { SiteLink } from "@/components/site/site-link";
import type { Figure, LinkRef, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type BigNumberProps = {
  lang: Lang;
  figure?: Resolved<Figure>;
  /** One sentence beside the number: what it is for. */
  line?: string;
  link?: Resolved<LinkRef>;
  className?: string;
};

/**
 * One number given the room (8 Dec 2026): an ink card (soft on the stage, as in the Impact hero), the
 * value as large as the homepage's numbers (64, 104 from 1024), what it counts under it at 76% and the
 * quiet stamp; the one sentence on the right from 1024, and where the card leads as "Name →" at its
 * foot, the whole card being the link. Renders nothing without a figure.
 */
export function BigNumber({ lang, figure, line, link, className }: BigNumberProps) {
  if (!figure) return null;
  return (
    <div className={cn("site-ink site-r-card group relative flex flex-col gap-32 p-24 md:p-40 lg:flex-row lg:items-end lg:justify-between lg:gap-64", className)}>
      <div className="flex min-w-0 flex-col gap-12">
        <p className={cn("site-number-value site-on-dark", figure.value.length > 12 && "site-number-value-long")}>{figure.value}</p>
        <p className="text-content-regular site-on-dark-soft">{figure.label}</p>
        <QuietStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} />
      </div>
      {line || link ? (
        <div className="flex flex-col gap-16 lg:w-5/12">
          {line ? <p className="text-site-lead site-on-dark-soft">{line}</p> : null}
          {link ? (
            <SiteLink lang={lang} path={link.path} className="site-stretch text-content-regular site-on-dark">
              <CardName>{link.label}</CardName>
            </SiteLink>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
