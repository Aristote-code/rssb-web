import type * as React from "react";
import { Icon } from "@/components/ui/icon";
import type { Resolved, StoryGroup } from "@/content/types";
import { storyIcon } from "@/lib/story-art";

/* From 1024 a group's items run in columns of two rows (at most three columns), and the group spans
   as many of the map's three columns: six items fill the width, four take two thirds, two one third. */
const ROWS = 2;
const COLUMNS = 3;

/**
 * A map of groups as a ruled bento (Framer S22, 9 Dec 2026): one clipped tint object, a cell per
 * group with its line icon over its title, then its items as plain rows with a hairline between them.
 * From 1024 each group is as wide as its items need, so the cells fill their rows without a
 * half-empty column. The group icons come from lib/story-art.ts (`group`).
 */
export function GroupMap({ groups, group, label }: { groups: Resolved<StoryGroup>[]; group: string; label: string }) {
  if (groups.length === 0) return null;
  return (
    <ul aria-label={label} className="site-tint-grid site-r-card site-groups">
      {groups.map((g) => {
        const icon = storyIcon(group, g.id);
        const columns = Math.min(COLUMNS, Math.max(1, Math.ceil(g.items.length / ROWS)));
        return (
          <li key={g.id} className="site-tint site-cell site-group" style={{ "--span": columns } as React.CSSProperties}>
            <div className="flex flex-col gap-16">
              {icon ? <Icon name={icon} variant="linear" size={20} className="site-cell-icon" /> : null}
              <h3 className="site-title-sm text-primary">{g.title}</h3>
            </div>
            <ul className="site-group-items">
              {g.items.map((item) => (
                <li key={item.id} className="site-group-item text-content-regular text-primary">
                  {item.label}
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
