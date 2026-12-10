import { HavingABabyStoryView } from "@/components/site/life/having-a-baby-story";
import { HurtAtWorkStoryView } from "@/components/site/life/hurt-at-work-story";
import { LosingStoryView } from "@/components/site/life/losing-story";
import { RetiringStoryView } from "@/components/site/life/retiring-story";
import { SavingStoryView } from "@/components/site/life/saving-story";
import { StartingWorkStoryView } from "@/components/site/life/starting-work-story";
import type { LifeStory, Resolved, Story } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/** What a life-moment composition may need besides its own copy. */
export type LifeStoryContext = { stories: Resolved<Story>[]; playLabel: string };

/**
 * The middle of a life-moment page told as its own story (9 Dec 2026): one composition per moment, in
 * components/site/life/<slug>-story.tsx, each with its own key device (plan-A.md). The hero and the
 * moment cards around it are the template's.
 */
export function LifeStoryView({ lang, story, context }: { lang: Lang; story: Resolved<LifeStory>; context: LifeStoryContext }) {
  switch (story.kind) {
    case "starting-work":
      return <StartingWorkStoryView lang={lang} story={story} />;
    case "having-a-baby":
      return <HavingABabyStoryView lang={lang} story={story} />;
    case "hurt-at-work":
      return <HurtAtWorkStoryView lang={lang} story={story} />;
    case "saving-on-your-own":
      return <SavingStoryView lang={lang} story={story} />;
    case "retiring":
      return <RetiringStoryView lang={lang} story={story} context={context} />;
    case "losing-a-loved-one":
      return <LosingStoryView lang={lang} story={story} />;
    default:
      return null;
  }
}
