import { CardName } from "@/components/site/blocks/arrow";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import { Icon } from "@/components/ui/icon";
import type { LifeCell, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { storyIcon } from "@/lib/story-art";
import { cn } from "@/lib/cn";

type LifeCellsProps = {
  lang: Lang;
  items: Resolved<LifeCell>[];
  label: string;
  /**
   * paragraph: Framer's S27 paragraph grid, the title at 18 and the sentence at 18 in the secondary
   * colour. use: Framer's S28 use-case cells, the same with a 20px line icon above the title (its own,
   * from lib/story-art.ts, keyed `group:id`; a cell without one has none).
   */
  variant?: "paragraph" | "use";
  group?: string;
};

/**
 * A life-moment page's cells (9 Dec 2026): tint cells in one clipped radius-24 object, 2px apart, two
 * or three across from 768, one on phones. A cell whose sentence states a figure carries its quiet
 * stamp; a cell with a page is the whole link, its title with the arrow.
 */
export function LifeCells({ lang, items, label, variant = "paragraph", group }: LifeCellsProps) {
  if (items.length === 0) return null;
  const three = items.length === 3;
  return (
    <ul aria-label={label} className={cn("site-tint-grid site-r-card", three ? "md:grid-cols-3" : "md:grid-cols-2")}>
      {items.map((item) => {
        const icon = variant === "use" && group ? storyIcon(group, item.id) : undefined;
        const inner = (
          <>
            {icon ? <Icon name={icon} variant="linear" size={20} className="site-cell-icon" /> : null}
            <span className="flex flex-col gap-8">
              <span className="site-title-sm text-primary">
                {item.link ? <CardName>{item.title}</CardName> : item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
              </span>
              <span className="text-site-lead text-secondary">{item.body}</span>
              {item.link ? <span className="sr-only">{item.link.label}</span> : null}
            </span>
            {item.stamp ? (
              <QuietStamp lang={lang} asAt={item.stamp.asAt} source={item.stamp.source} sourceLong={item.stamp.sourceLong} check={item.stamp.check} tone="light" className="mt-auto" />
            ) : null}
          </>
        );
        const classes = cn("site-tint site-cell site-life-cell flex w-full flex-col gap-24", variant === "use" && "site-life-cell-use");
        return (
          <li key={item.id} className="flex">
            {item.link ? (
              <SiteLink lang={lang} path={item.link.path} className={cn(classes, "site-focus-inset group")}>
                {inner}
              </SiteLink>
            ) : (
              <div className={classes}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
