import { CheckMark } from "@/components/site/check-mark";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import type { NextItem, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type NextListProps = { lang: Lang; items: Resolved<NextItem>[] };

/** What happens after a task: a tint row each in one clipped object, what happens in full strength and how under it. */
export function NextList({ lang, items }: NextListProps) {
  if (items.length === 0) return null;
  return (
    <ul className="site-tint-grid site-r-card">
      {items.map((item) => (
        <li key={item.id} className="site-tint site-row-cell flex flex-col gap-8">
          <h3 className="text-highlight-medium text-primary">
            {item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
          </h3>
          <p className="text-content-regular text-secondary">{item.body}</p>
          {item.link ? (
            <div className="mt-4 flex">
              <QuietLink lang={lang} path={item.link.path}>
                {item.link.label}
              </QuietLink>
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
