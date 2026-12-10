import { GlowPictogram } from "@/components/site/story/glow-pictogram";
import { Icon } from "@/components/ui/icon";
import type { PictogramName } from "@/content/types";
import { storyIcon } from "@/lib/story-art";

/**
 * Where a cover applies, as a ruled bento (Framer S22, 9 Dec 2026): one clipped tint object, a cell per
 * case with its own line icon over its title. From 1024 the first cell is the larger, two thirds of the
 * first row, the 3D object (200, with its glow) standing at its right; the next fills the row; the last
 * two share the second row. One column below 640, two from 640. The icons come from lib/story-art.ts
 * (`group`).
 */
export function CoverBento({
  items,
  group,
  pictogram,
  label,
}: {
  items: { id: string; title: string }[];
  group: string;
  pictogram: PictogramName;
  label: string;
}) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className="site-tint-grid site-r-card site-cover">
      {items.map((item, i) => {
        const icon = storyIcon(group, item.id);
        return (
          <li key={item.id} className="site-tint site-cell site-cover-cell" data-lead={i === 0 ? "" : undefined}>
            {i === 0 ? <GlowPictogram name={pictogram} sizes="(min-width: 1024px) 200px, 120px" surface="white" className="site-cover-art" /> : null}
            <div className="site-cover-words">
              {icon ? <Icon name={icon} variant="linear" size={20} className="site-cell-icon" /> : null}
              <h3 className="site-title-sm text-primary">{item.title}</h3>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
