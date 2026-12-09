import type * as React from "react";
import { Icon } from "@/components/ui/icon";
import { storyIcon } from "@/lib/story-art";

/**
 * A checklist as one tint card (9 Dec 2026): its title and stamp in the head row, then the items as
 * ruled rows, two a row from 768, each with its own line icon (lib/story-art.ts, `group`; an item
 * without a fitting icon has none, never a repeated tick).
 */
export function ChecklistCard({
  heading,
  items,
  group,
  stamp,
}: {
  heading: string;
  items: { id: string; label: string }[];
  group: string;
  stamp?: React.ReactNode;
}) {
  if (items.length === 0) return null;
  return (
    <div className="site-checklist site-tint site-r-card">
      <div className="site-checklist-head">
        <h3 className="site-title-sm text-primary">{heading}</h3>
        {stamp}
      </div>
      <ul className="site-checklist-rows" aria-label={heading}>
        {items.map((item) => {
          const icon = storyIcon(group, item.id);
          return (
            <li key={item.id} className="site-checklist-row">
              {icon ? <Icon name={icon} variant="linear" size={20} className="site-cell-icon" /> : <span />}
              <span className="text-content-regular text-primary">{item.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
