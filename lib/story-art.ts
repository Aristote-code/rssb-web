import type { IconName } from "@/components/ui/icon";
import type { PictogramName } from "@/content/types";

/**
 * Presentation for the storytelling pages (8 Dec 2026, the schemes showcase), kept out of the content
 * library so the seed stays words and facts, as lib/task-icons.ts does for the task lists.
 */

/** The 3D object at each stop of the life journey, keyed by the life moment's slug. */
export const MOMENT_PICTOGRAMS: Record<string, PictogramName> = {
  "starting-work": "briefcase",
  "having-a-baby": "maternity-leave",
  "hurt-at-work": "occupational-hazards",
  "saving-on-your-own": "ejoheza",
  retiring: "pension",
  "losing-a-loved-one": "family",
};

/** The hues of the colour field that blooms inside a card (app/globals.css › Storytelling). */
export type FieldHue = "indigo" | "violet" | "cyan" | "gold";
/** Where the bloom bleeds in from. The words sit at the opposite side, on near-solid ink. */
export type FieldFrom = "top-right" | "top-left" | "top" | "right";
export type Field = { hue: FieldHue; from: FieldFrom; second?: "cyan" };

/* Whole class names (Tailwind keeps a components-layer class only when it finds it written out). */
const FIELD_HUE: Record<FieldHue, string> = {
  indigo: "site-field-indigo",
  violet: "site-field-violet",
  cyan: "site-field-cyan",
  gold: "site-field-gold",
};
const FIELD_FROM: Record<FieldFrom, string> = {
  "top-right": "site-field-from-top-right",
  "top-left": "site-field-from-top-left",
  top: "site-field-from-top",
  right: "site-field-from-right",
};
const FIELD_SECOND: Record<NonNullable<Field["second"]>, string> = { cyan: "site-field-second-cyan" };

/** The classes for a colour field on an ink card. */
export function fieldClasses(field: Field) {
  return ["site-field", FIELD_HUE[field.hue], FIELD_FROM[field.from], field.second ? FIELD_SECOND[field.second] : ""].filter(Boolean).join(" ");
}

/**
 * Each scheme's cell in the schemes bento, keyed by scheme id: its width, its colour field, and for the
 * wide cell its object large at the right-centre with the number at 160.
 */
export const SCHEME_BENTO: Record<string, { span: "wide" | "third" | "full"; field: Field; large?: boolean; dial?: boolean }> = {
  pension: { span: "wide", field: { hue: "indigo", from: "top-right" }, large: true },
  medical: { span: "third", field: { hue: "cyan", from: "top-right" } },
  mutuelle: { span: "third", field: { hue: "violet", from: "top-right" } },
  "maternity-leave": { span: "third", field: { hue: "gold", from: "top-right" } },
  "occupational-hazards": { span: "third", field: { hue: "indigo", from: "top-right" } },
  // The phone dialling the code: EjoHeza is saved into by phone.
  ejoheza: { span: "full", field: { hue: "violet", from: "right", second: "cyan" }, dial: true },
};

/** The report cards' fields in order: a different corner and hue for each of the three cards. */
export const REPORT_FIELDS: Field[] = [
  { hue: "indigo", from: "top-left" },
  { hue: "cyan", from: "top" },
  { hue: "violet", from: "top-right" },
];

/**
 * The small line pictogram above a cell's title (Framer's convert and startups cells: a 20px line icon
 * in the secondary colour), keyed "<group>:<item id>". A cell missing here has no icon.
 */
export const STORY_ICONS: Record<string, IconName> = {
  // Pension › once you retire
  "retired:medical": "health",
  "retired:life-certificate": "user-tick",
  "retired:back-to-work": "briefcase",
  // Pension › what you and your employer pay (the three cells under the table)
  "contributions:medical": "health",
  "contributions:voluntary": "wallet-add",
  "contributions:oh": "shield-tick",
  // Pension › working on your own
  "voluntary:who": "profile-2user",
  "voluntary:skip": "calendar-edit",
  "voluntary:salary": "trend-up",
  "voluntary:where": "location",
  // Pension › the chapters' evidence rows (invalidity, family)
  "evidence:certificate": "document-text",
  "evidence:spouse": "heart",
  "evidence:children": "people",
  "evidence:parents": "profile-2user",
  // Medical scheme › the bill's header
  "bill:title": "receipt-text",
  // Medical scheme › who it covers
  "medical-who:public": "bank",
  "medical-who:private": "briefcase",
  "medical-who:families": "people",
  "medical-who:pensioners": "wallet-money",
  // Medical scheme › what it covers: each group's icon (its items are plain rows)
  "care:care": "hospital",
  "care:treatment": "health",
  "care:devices": "eye",
  // Medical scheme › medicines, now without paper
  "medicines:eprescription": "document-text",
  "medicines:home": "home",
  "medicines:order": "call",
  "medicines:delivery": "location",
  // Mutuelle de Santé › the household: one person per token, the check each one gets when paid
  "household:member": "user",
  "household:check": "tick-circle",
  // Maternity leave › when a birth is difficult: the special cases branching off the weeks
  "birth-cases:complications": "hospital",
  "birth-cases:premature": "timer",
  "birth-cases:stillbirth": "heart",
  "birth-cases:mother": "profile-2user",
  // Maternity leave › the documents your employer uploads
  "uploads:payslip": "receipt-text",
  "uploads:birth-certificate": "document-text",
  "uploads:form": "edit",
  "uploads:medical": "health",
  // Occupational hazards › covered on the job, on the way and on the road
  "covered:job": "briefcase",
  "covered:commute": "location",
  "covered:trip": "map",
  "covered:illness": "health",
  // EjoHeza › the ways to save (the first cell, *506#, has the code as a numeral instead)
  "ways:momo": "wallet-money",
  "ways:web": "global",
  "ways:standing": "calendar-tick",
  "ways:saye": "card",
  "ways:groups": "people",
  "ways:others": "user-add",
  // Starting work › what a job gives you
  "starting-gives:pension": "calendar-tick",
  "starting-gives:oh": "shield-tick",
  "starting-gives:rama": "health",
  // Homepage › go straight to: the six schemes and the three audience hubs, each its own icon
  "straight:pension": "calendar-tick",
  "straight:ejoheza": "wallet-add",
  "straight:medical": "health",
  "straight:mutuelle": "home",
  "straight:maternity-leave": "heart",
  "straight:occupational-hazards": "shield-tick",
  "straight:individuals": "user",
  "straight:employers": "building",
  "straight:health-facilities": "hospital",
};

/**
 * The glowing line's colour at `t` (0 at its start, 1 at its end): indigo, violet at 0.55, then cyan,
 * as CSS. For drawings cut into pieces (a run of cells, a row of dots) that read as one line.
 */
export function lineColour(t: number): string {
  const x = Math.min(1, Math.max(0, t));
  const pct = (n: number) => `${Math.round(n * 1000) / 10}%`;
  if (x <= 0.55) return `color-mix(in oklab, var(--site-story-violet) ${pct(x / 0.55)}, var(--site-story-indigo))`;
  return `color-mix(in oklab, var(--site-story-cyan) ${pct((x - 0.55) / 0.45)}, var(--site-story-violet))`;
}

/** The icon for an item of a group: its own (`group:id`), else the group's one icon for every item (`group:*`). */
export function storyIcon(group: string, id: string): IconName | undefined {
  return STORY_ICONS[`${group}:${id}`] ?? STORY_ICONS[`${group}:*`];
}
