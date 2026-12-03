import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import { Link } from "@/components/ui/link";
import type { NextItem, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type NextListProps = { lang: Lang; items: Resolved<NextItem>[] };

/** What happens after a task: a ruled row each, what happens in full strength and how under it. */
export function NextList({ lang, items }: NextListProps) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-col">
      {items.map((item) => (
        <li key={item.id} className="flex flex-col gap-8 border-t border-strong py-24 last:pb-0">
          <h3 className="text-highlight-medium text-primary">
            {item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
          </h3>
          <p className="text-content-regular text-secondary">{item.body}</p>
          {item.link ? (
            <Link asChild variant="standalone" size="sm" arrow="forward" className="mt-4">
              <SiteLink lang={lang} path={item.link.path}>
                {item.link.label}
              </SiteLink>
            </Link>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
