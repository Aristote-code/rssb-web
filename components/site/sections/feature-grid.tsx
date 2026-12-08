import { CardName } from "@/components/site/blocks/arrow";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import type { FeatureItem, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type FeatureGridProps = {
  lang: Lang;
  items: Resolved<FeatureItem>[];
  className?: string;
  /**
   * paragraph: Framer's S27 paragraph grid (section map › "Paragraph facts"): taller cells (200 from
   * 1024), the title at 18 and the paragraph at 18 in the secondary colour, set at the cell's top.
   */
  variant?: "cells" | "paragraph";
};

/* Three across, four when there are four or eight, two when there are two (or four on tablets); one on phones. */
function columns(count: number) {
  if (count === 2) return "md:grid-cols-2";
  if (count % 4 === 0) return "md:grid-cols-2 lg:grid-cols-4";
  if (count === 1) return "";
  return "md:grid-cols-2 lg:grid-cols-3";
}

/**
 * Feature cells (8 Dec 2026): tint cells in one clipped radius-24 object, 2px apart; each a title at 18
 * and a line or two at 16 in the secondary colour. Where an item has a page, the whole cell is the link
 * and its title carries the arrow (the link's own words are read after it). An odd last cell on
 * tablets spans the row, so no gap is left.
 */
export function FeatureGrid({ lang, items, className, variant = "cells" }: FeatureGridProps) {
  if (items.length === 0) return null;
  const paragraph = variant === "paragraph";
  const oddOnTablet = items.length > 2 && items.length % 2 === 1;
  return (
    <ul className={cn("site-tint-grid site-r-card", columns(items.length), paragraph && items.length % 4 === 0 && "lg:grid-cols-2", className)}>
      {items.map((item, i) => {
        const span = cn("flex", oddOnTablet && i === items.length - 1 && "md:col-span-2 lg:col-span-1");
        const inner = (
          <>
            <span className={paragraph ? "site-title-sm text-primary" : "text-highlight-medium text-primary"}>
              {item.link ? <CardName>{item.title}</CardName> : item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
            </span>
            <span className={paragraph ? "site-measure text-site-lead text-secondary" : "text-content-regular text-secondary"}>{item.body}</span>
            {item.link ? <span className="sr-only">{item.link.label}</span> : null}
          </>
        );
        return (
          <li key={item.id} className={span}>
            {item.link ? (
              <SiteLink lang={lang} path={item.link.path} className={cn("site-tint site-cell site-focus-inset group flex w-full flex-col gap-8", paragraph && "site-paragraph-cell")}>
                {inner}
              </SiteLink>
            ) : (
              <div className={cn("site-tint site-cell flex w-full flex-col gap-8", paragraph && "site-paragraph-cell")}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
