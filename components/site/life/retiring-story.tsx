import { LifeCells } from "@/components/site/life/life-cells";
import type { LifeStoryContext } from "@/components/site/life/life-story";
import { SectionBand } from "@/components/site/sections/section-band";
import { StoryFeature } from "@/components/site/sections/story-feature";
import { NumberedSteps } from "@/components/site/story/numbered-steps";
import { TurnCard } from "@/components/site/story/turn-card";
import type { Resolved, RetiringStory } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/**
 * Retiring, told as its own story (plan-A.md › Retiring): Kankindi's film first, then the card that
 * turns from your working life to your pension (the key device), what to do and when, and two things
 * people miss.
 */
export function RetiringStoryView({ lang, story, context }: { lang: Lang; story: Resolved<RetiringStory>; context: LifeStoryContext }) {
  const { card, steps, goodToKnow } = story;
  const film = context.stories.find((s) => s.id === story.storyId);
  return (
    <>
      {film ? (
        <SectionBand id="story" heading={story.storyHeading}>
          <StoryFeature
            lang={lang}
            playLabel={context.playLabel}
            story={{
              id: film.id,
              topic: film.topic,
              title: film.summary,
              body: film.body,
              who: film.who,
              role: film.role,
              date: film.date,
              source: film.source,
              check: film.check,
              videoId: film.videoId,
              videoTitle: film.videoTitle ?? film.title,
              poster: film.poster,
            }}
          />
        </SectionBand>
      ) : null}
      <SectionBand id="what-changes" heading={card.heading} lead={card.lead}>
        <TurnCard lang={lang} front={card.front} back={card.back} label={card.heading} />
      </SectionBand>
      <SectionBand id="what-to-do" heading={steps.heading} lead={steps.lead} layout="split">
        <NumberedSteps lang={lang} steps={steps.items} label={steps.heading} />
      </SectionBand>
      <SectionBand id="good-to-know" heading={goodToKnow.heading} lead={goodToKnow.lead}>
        <LifeCells lang={lang} items={goodToKnow.items} label={goodToKnow.heading} />
      </SectionBand>
    </>
  );
}
