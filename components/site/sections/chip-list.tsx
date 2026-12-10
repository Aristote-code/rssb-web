import { CheckMark } from "@/components/site/check-mark";
import type { ChipGroup, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type ChipListProps = { lang: Lang; groups: Resolved<ChipGroup>[] };

/**
 * Works with (8 Dec 2026): the systems, banks and partners a portal connects to, as quiet chips (the
 * tint, radius 8, no border) under their group's name; groups set apart by space, not rules. Names only:
 * no logos until RSSB supplies them.
 */
export function ChipList({ lang, groups }: ChipListProps) {
  const filled = groups.filter((g) => g.chips.length > 0);
  if (filled.length === 0) return null;
  return (
    <div className="flex flex-col gap-32">
      {filled.map((group) => (
        <div key={group.id} className="flex flex-col gap-12">
          <h3 className="text-content-regular text-secondary">{group.label}</h3>
          <ul className="flex flex-wrap gap-8">
            {group.chips.map((chip) => (
              <li key={chip.label} className="site-chip-quiet text-content-regular">
                {chip.label} <CheckMark lang={lang} check={chip.check} refId={chip.ref} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
