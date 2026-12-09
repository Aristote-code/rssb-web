import { Icon } from "@/components/ui/icon";
import { storyIcon } from "@/lib/story-art";
import { cn } from "@/lib/cn";

/**
 * A use-case grid (Framer S28, 9 Dec 2026): one clipped tint object of short cells, three across from
 * 1024, each a 20px line pictogram over a title. On a grey band the cells turn white. The icons come
 * from lib/story-art.ts, keyed by `group` (a group's one icon, `group:*`, serves every cell).
 */
export function TitleCells({ group, items, label, className }: { group: string; items: { id: string; title: string }[]; label: string; className?: string }) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className={cn("site-tint-grid site-r-card site-title-cells", className)}>
      {items.map((item) => {
        const icon = storyIcon(group, item.id);
        return (
          <li key={item.id} className="site-tint site-cell site-title-cell">
            {icon ? <Icon name={icon} variant="linear" size={20} className="site-cell-icon" /> : null}
            <span className="site-title-sm text-primary">{item.title}</span>
          </li>
        );
      })}
    </ul>
  );
}
