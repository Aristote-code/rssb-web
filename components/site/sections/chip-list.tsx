import { CheckMark } from "@/components/site/check-mark";
import type { ChipGroup, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type ChipListProps = { lang: Lang; groups: Resolved<ChipGroup>[] };

/**
 * Works with (PATTERNS T5 §6): the systems, banks and partners a portal connects to, as plain muted
 * text in labelled groups (no pills), one ruled row per group. Names only: no logos until RSSB supplies them.
 */
export function ChipList({ lang, groups }: ChipListProps) {
  const filled = groups.filter((g) => g.chips.length > 0);
  if (filled.length === 0) return null;
  return (
    <div className="flex flex-col">
      {filled.map((group) => (
        <div key={group.id} className="flex flex-col gap-16 border-t border-default py-24 md:flex-row md:gap-24">
          <h3 className="text-content-accent text-primary md:w-1/4">{group.label}</h3>
          <ul className="flex flex-wrap gap-x-24 gap-y-8 text-content-regular text-secondary md:w-3/4">
            {group.chips.map((chip) => (
              <li key={chip.label}>
                {chip.label} <CheckMark lang={lang} check={chip.check} refId={chip.ref} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
