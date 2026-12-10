import { QuietLink } from "@/components/site/blocks/quiet-button";
import { LifeCells } from "@/components/site/life/life-cells";
import { SectionBand } from "@/components/site/sections/section-band";
import { Swimlane } from "@/components/site/story/swimlane";
import type { Resolved, StartingWorkStory } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { MOMENT_PICTOGRAMS } from "@/lib/story-art";

/**
 * Starting work, told as its own story (plan-A.md › Starting work): what a job gives you, then you and
 * your employer side by side from day one (the key device), then two things people miss.
 */
export function StartingWorkStoryView({ lang, story }: { lang: Lang; story: Resolved<StartingWorkStory> }) {
  const { gives, lanes, goodToKnow } = story;
  return (
    <>
      <SectionBand id="what-a-job-gives" heading={gives.heading} lead={gives.lead}>
        <LifeCells lang={lang} items={gives.items} label={gives.heading} variant="use" group="starting-gives" />
      </SectionBand>
      <SectionBand
        id="you-and-your-employer"
        heading={lanes.heading}
        lead={lanes.lead}
        action={
          <QuietLink lang={lang} path={lanes.action.path}>
            {lanes.action.label}
          </QuietLink>
        }
      >
        <Swimlane
          lang={lang}
          id="starting-work"
          lanes={{ employer: lanes.employer, you: lanes.you }}
          rows={lanes.rows}
          pictogram={MOMENT_PICTOGRAMS["starting-work"]}
          label={lanes.heading}
        />
      </SectionBand>
      <SectionBand id="good-to-know" heading={goodToKnow.heading} lead={goodToKnow.lead}>
        <LifeCells lang={lang} items={goodToKnow.items} label={goodToKnow.heading} />
      </SectionBand>
    </>
  );
}
