import { CheckMark } from "@/components/site/check-mark";
import { Icon } from "@/components/ui/icon";
import type { FeatureItem, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { storyIcon } from "@/lib/story-art";
import { cn } from "@/lib/cn";

/**
 * Tint cells with a small line pictogram above each title (Framer's convert and startups cells,
 * 8 Dec 2026): one clipped radius-24 object, 2px apart; the 20px line icon in the secondary colour,
 * the title at 18 and a line or two at 16. The icons come from lib/story-art.ts, keyed by `group`.
 */
export function IconCells({ lang, group, items, className }: { lang: Lang; group: string; items: Resolved<FeatureItem>[]; className?: string }) {
  if (items.length === 0) return null;
  return (
    <ul className={cn("site-tint-grid site-r-card", items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2", className)}>
      {items.map((item) => {
        const icon = storyIcon(group, item.id);
        return (
          <li key={item.id} className="flex">
            <div className="site-tint site-cell flex w-full flex-col gap-8">
              {icon ? <Icon name={icon} variant="linear" size={20} className="site-cell-icon mb-16" /> : null}
              <span className="site-title-sm text-primary">
                {item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
              </span>
              <span className="text-content-regular text-secondary">{item.body}</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
