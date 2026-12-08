import { CardName } from "@/components/site/blocks/arrow";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import type { NextItem, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type NextListProps = { lang: Lang; items: Resolved<NextItem>[] };

/**
 * What happens after a task (rollout B, 8 Dec 2026): tint cells in one clipped object, two a row from
 * 768 (an odd last cell spans the row); what happens in full strength and how under it. A cell with a
 * link is that link as a whole, its title carrying the arrow; no buttons in the cells.
 */
export function NextList({ lang, items }: NextListProps) {
  if (items.length === 0) return null;
  return (
    <ul className={cn("site-tint-grid site-r-card", items.length > 1 && "site-fill-row md:grid-cols-2")}>
      {items.map((item) => (
        <li key={item.id} className="site-tint site-cell group relative flex flex-col gap-8">
          <h3 className="site-title-md text-primary">
            {item.link ? (
              <SiteLink lang={lang} path={item.link.path} className="site-stretch rounded-sm">
                <CardName>{item.title}</CardName>
              </SiteLink>
            ) : (
              item.title
            )}{" "}
            <CheckMark lang={lang} check={item.check} refId={item.ref} />
          </h3>
          <p className="text-content-regular text-secondary">{item.body}</p>
          {item.link ? <p className="text-caption-regular text-secondary">{item.link.label}</p> : null}
        </li>
      ))}
    </ul>
  );
}
