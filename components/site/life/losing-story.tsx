import { SectionBand } from "@/components/site/sections/section-band";
import { NumberedSteps } from "@/components/site/story/numbered-steps";
import { SpecRows } from "@/components/site/story/spec-rows";
import type { LosingStory, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/**
 * Losing a loved one, told quietly (plan-A.md › Losing a loved one): who in the family can claim and
 * what, as plain rows, then where to start. No device, no numerals, no gradient and no motion but the
 * shared rise-in.
 */
export function LosingStoryView({ lang, story }: { lang: Lang; story: Resolved<LosingStory> }) {
  const { who, steps } = story;
  return (
    <>
      <SectionBand id="who-can-claim" heading={who.heading} lead={who.lead}>
        <SpecRows lang={lang} rows={who.rows} label={who.heading} />
      </SectionBand>
      <SectionBand id="where-to-start" heading={steps.heading} lead={steps.lead} layout="split">
        <NumberedSteps lang={lang} steps={steps.items} label={steps.heading} />
      </SectionBand>
    </>
  );
}
