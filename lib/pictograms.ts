import type { PictogramName } from "@/content/types";
import type { IconName } from "@/components/ui/icon";

export type PictogramArt = { kind: "image"; src: string; width: number; height: number } | { kind: "icon"; icon: IconName };

/**
 * The one pictogram map (BRIEF §7). Pension is the rendered Blender object; the others use a
 * design-system bulk icon until their renders are approved (task A2). Swap an entry for an image
 * and every page follows.
 */
export const pictograms: Record<PictogramName, PictogramArt> = {
  pension: { kind: "image", src: "/pictograms/pension.webp", width: 800, height: 800 },
  ejoheza: { kind: "icon", icon: "wallet-money" },
  medical: { kind: "icon", icon: "health" },
  mutuelle: { kind: "icon", icon: "heart" },
  "maternity-leave": { kind: "icon", icon: "profile-2user" },
  "occupational-hazards": { kind: "icon", icon: "shield-tick" },
  individuals: { kind: "icon", icon: "user" },
  employers: { kind: "icon", icon: "buildings" },
  "health-facilities": { kind: "icon", icon: "hospital" },
};
