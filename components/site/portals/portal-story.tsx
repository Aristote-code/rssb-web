import type { Portal, PortalStory, Resolved } from "@/content/types";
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
  void lang;
  void portal;
  switch (story.kind) {
    default:
      return null;
  }
}
