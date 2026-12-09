import { EjohezaStory } from "@/components/site/portals/ejoheza-story";
import { ImisanzuStory } from "@/components/site/portals/imisanzu-story";
import { IshemaStory } from "@/components/site/portals/ishema-story";
import { KwivuzaStory } from "@/components/site/portals/kwivuza-story";
import type { Portal, PortalStory, Resolved } from "@/content/types";
import { getFigures } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";

type PortalStoryViewProps = {
  lang: Lang;
  portal: Resolved<Portal>;
  story: Resolved<PortalStory>;
};

/**
 * A portal page told as its own story (batch B, 9 Dec 2026, plan-B.md): the sections between the hero
 * and the questions, one composition per portal (components/site/portals/<slug>-story.tsx). The route
 * keeps the hero, the questions with the help lines beside them, and the other portals and schemes.
 */
export async function PortalStoryView({ lang, portal, story }: PortalStoryViewProps) {
  const page = portal.page;
  if (!page) return null;
  switch (story.kind) {
    case "imisanzu":
      return <ImisanzuStory lang={lang} story={story} page={page} figures={await getFigures(lang, story.pilot.figureIds)} />;
    case "ishema": {
      const dictionary = getDictionary(lang);
      return (
        <IshemaStory
          lang={lang}
          story={story}
          page={page}
          figures={await getFigures(lang, story.figures.figureIds)}
          playLabel={dictionary.play}
          newTabLabel={dictionary.newTab}
        />
      );
    }
    case "kwivuza": {
      const [result] = await getFigures(lang, [story.stack.result.figureId]);
      return <KwivuzaStory lang={lang} story={story} result={result} />;
    }
    case "ejoheza":
      return <EjohezaStory lang={lang} story={story} playLabel={getDictionary(lang).play} />;
    default:
      return null;
  }
}
