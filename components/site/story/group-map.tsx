import { Icon } from "@/components/ui/icon";
import type { Resolved, StoryGroup } from "@/content/types";
import { storyIcon } from "@/lib/story-art";

/**
 * A map of groups as a ruled bento (Framer S22, 9 Dec 2026): one clipped tint object, the first group
 * a tall cell at the left, the others stacked at the right; each group's line icon and title, then its
 * items as white rows, each with the item group's icon. The icons come from lib/story-art.ts: `group`
 * for the groups' own, `itemGroup` for their items'.
 */
export function GroupMap({ groups, group, itemGroup, label }: { groups: Resolved<StoryGroup>[]; group: string; itemGroup: string; label: string }) {
  if (groups.length === 0) return null;
  return (
    <ul aria-label={label} className="site-tint-grid site-r-card site-groups" data-count={groups.length}>
      {groups.map((g) => {
        const icon = storyIcon(group, g.id);
        return (
          <li key={g.id} className="site-tint site-cell site-group">
            <div className="flex flex-col gap-16">
              {icon ? <Icon name={icon} variant="linear" size={20} className="site-cell-icon" /> : null}
              <h3 className="site-title-sm text-primary">{g.title}</h3>
            </div>
            <ul className="site-group-items">
              {g.items.map((item) => {
                const mark = storyIcon(itemGroup, item.id);
                return (
                  <li key={item.id} className="site-group-item text-content-regular">
                    {mark ? <Icon name={mark} variant="linear" size={20} /> : null}
                    <span>{item.label}</span>
                  </li>
                );
              })}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
