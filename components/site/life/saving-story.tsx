import { LifeCells } from "@/components/site/life/life-cells";
import { SectionBand } from "@/components/site/sections/section-band";
import { GlassColumns } from "@/components/site/story/glass-columns";
import { NumberedSteps } from "@/components/site/story/numbered-steps";
import type { Resolved, SavingStory } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/**
 * Saving on your own, told as its own story (plan-A.md › Saving on your own): two ways to save, drawn
 * as two glass columns filling to their own rhythm (the key device), then more from EjoHeza, then how
 * to start.
 */
export function SavingStoryView({ lang, story }: { lang: Lang; story: Resolved<SavingStory> }) {
  const { columns, more, steps } = story;
  return (
    <>
      <SectionBand id="two-ways" heading={columns.heading} lead={columns.lead}>
        <GlassColumns lang={lang} items={columns.items} skipped={columns.skipped} label={columns.heading} />
      </SectionBand>
      <SectionBand id="more-from-ejoheza" heading={more.heading} lead={more.lead}>
        <LifeCells lang={lang} items={more.items} label={more.heading} />
      </SectionBand>
      <SectionBand id="how-to-start" heading={steps.heading} lead={steps.lead} layout="split">
        <NumberedSteps lang={lang} steps={steps.items} label={steps.heading} />
      </SectionBand>
    </>
  );
}
