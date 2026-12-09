import { SiteLink } from "@/components/site/site-link";
import { Icon } from "@/components/ui/icon";
import type { Lang } from "@/lib/i18n";
import { storyIcon } from "@/lib/story-art";

/**
 * A compact list of doors (Framer S26 "The list goes on", 9 Dec 2026): a list, not cards. One ruled
 * block with hairlines between its cells (the owner's 9 Dec allowance for S26), three a row from 768 and
 * one on phones; each cell 64 tall, its own 20px line icon (lib/story-art.ts, `group:id`) and the name
 * at 16, the whole cell the link, a grey fill on hover. No arrows, pictures or numbers.
 */
export function LinkList({ lang, items, group, label }: { lang: Lang; items: { id: string; title: string; path: string }[]; group: string; label: string }) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className="site-link-list">
      {items.map((item) => {
        const icon = storyIcon(group, item.id);
        return (
          <li key={item.id} className="flex">
            <SiteLink lang={lang} path={item.path} className="site-link-list-cell site-focus-inset group">
              {icon ? <Icon name={icon} variant="linear" size={20} className="site-cell-icon shrink-0" /> : null}
              <span className="min-w-0 flex-1 text-content-accent text-primary">{item.title}</span>
            </SiteLink>
          </li>
        );
      })}
    </ul>
  );
}
