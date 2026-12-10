import { QuietLink } from "@/components/site/blocks/quiet-button";
import { LifeCells } from "@/components/site/life/life-cells";
import { SectionBand } from "@/components/site/sections/section-band";
import { NumberedSteps } from "@/components/site/story/numbered-steps";
import { OutcomeCells } from "@/components/site/story/outcome-cells";
import { SalaryLoop } from "@/components/site/story/salary-loop";
import type { HavingABabyStory, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { MOMENT_PICTOGRAMS } from "@/lib/story-art";

/**
 * Having a baby, told as its own story (plan-A.md › Having a baby): what you get, who pays you while
 * you are on leave (the key device), what you and your employer do, and your baby's health cover.
 */
export function HavingABabyStoryView({ lang, story }: { lang: Lang; story: Resolved<HavingABabyStory> }) {
  const { outcomes, loop, steps, cover } = story;
  return (
    <>
      <SectionBand id="what-you-get" heading={outcomes.heading} lead={outcomes.lead}>
        <OutcomeCells lang={lang} cells={outcomes.items} label={outcomes.heading} />
      </SectionBand>
      <SectionBand
        id="your-salary"
        heading={loop.heading}
        lead={loop.lead}
        action={
          <QuietLink lang={lang} path={loop.action.path}>
            {loop.action.label}
          </QuietLink>
        }
      >
        <SalaryLoop
          lang={lang}
          id="having-a-baby"
          nodes={{ you: loop.you, employer: loop.employer, rssb: loop.rssb }}
          salary={loop.salary}
          claim={loop.claim}
          repay={loop.repay}
          repayStamp={loop.repayStamp}
          pictogram={MOMENT_PICTOGRAMS["having-a-baby"]}
          label={loop.heading}
        />
      </SectionBand>
      <SectionBand id="what-to-do" heading={steps.heading} lead={steps.lead} layout="split">
        <NumberedSteps lang={lang} steps={steps.items} label={steps.heading} />
      </SectionBand>
      <SectionBand
        id="baby-cover"
        heading={cover.heading}
        lead={cover.lead}
        action={
          <QuietLink lang={lang} path={cover.action.path}>
            {cover.action.label}
          </QuietLink>
        }
      >
        <LifeCells lang={lang} items={cover.items} label={cover.heading} />
      </SectionBand>
    </>
  );
}
