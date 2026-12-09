import type { PictogramName } from "@/content/types";
import type { IconName } from "@/components/ui/icon";

export type PictogramArt = { kind: "image"; src: string; width: number; height: number } | { kind: "icon"; icon: IconName };

/**
 * The one pictogram map (BRIEF §7). Every entry is a rendered Blender object from one shared scene
 * (rssb-web-research/pictograms/build_all.py), 800 × 800. An entry may still be `{ kind: "icon", icon }`
 * to fall back to a design-system bulk icon. Swap an entry and every page follows.
 */
export const pictograms: Record<PictogramName, PictogramArt> = {
  pension: { kind: "image", src: "/pictograms/pension.webp", width: 800, height: 800 },
  ejoheza: { kind: "image", src: "/pictograms/ejoheza.webp", width: 800, height: 800 },
  medical: { kind: "image", src: "/pictograms/medical.webp", width: 800, height: 800 },
  mutuelle: { kind: "image", src: "/pictograms/mutuelle.webp", width: 800, height: 800 },
  "maternity-leave": { kind: "image", src: "/pictograms/maternity-leave.webp", width: 800, height: 800 },
  "occupational-hazards": { kind: "image", src: "/pictograms/occupational-hazards.webp", width: 800, height: 800 },
  individuals: { kind: "image", src: "/pictograms/individuals.webp", width: 800, height: 800 },
  employers: { kind: "image", src: "/pictograms/employers.webp", width: 800, height: 800 },
  "health-facilities": { kind: "image", src: "/pictograms/health-facilities.webp", width: 800, height: 800 },
  // Story objects (8 Dec 2026), from the same scene: shown at story moments (journey stops, chapters).
  salary: { kind: "image", src: "/pictograms/salary.webp", width: 800, height: 800 },
  calendar: { kind: "image", src: "/pictograms/calendar.webp", width: 800, height: 800 },
  family: { kind: "image", src: "/pictograms/family.webp", width: 800, height: 800 },
  shield: { kind: "image", src: "/pictograms/shield.webp", width: 800, height: 800 },
  briefcase: { kind: "image", src: "/pictograms/briefcase.webp", width: 800, height: 800 },
  // EjoHeza's goals (9 Dec 2026): a house with no heart (the heart makes it Mutuelle's), a stack of books.
  house: { kind: "image", src: "/pictograms/house.webp", width: 800, height: 800 },
  book: { kind: "image", src: "/pictograms/book.webp", width: 800, height: 800 },
};
