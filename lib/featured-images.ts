import "server-only";
import type { FeaturedImages } from "@/components/site/shell/site-header";
import type { NavMenu, Resolved } from "@/content/types";
import { getNewsArticle, getStory } from "@/lib/content";
import type { Lang } from "@/lib/i18n";

/**
 * The picture for each menu's "Latest" card: the photo of the page the item links to, where that page
 * has one in public/images (a news article's photo, a story's photo). Otherwise none: the card is
 * text only, never a stand-in picture.
 */
export async function getFeaturedImages(lang: Lang, nav: Resolved<NavMenu>[]): Promise<FeaturedImages> {
  const out: FeaturedImages = {};
  for (const menu of nav) {
    const path = menu.featured?.path;
    if (!path) continue;
    const news = path.match(/^\/news\/([^/]+)$/);
    const story = path.match(/^\/impact\/stories\/([^/]+)$/);
    const image = news
      ? (await getNewsArticle(lang, news[1]))?.article?.image
      : story
        ? (await getStory(lang, story[1]))?.image
        : undefined;
    if (image && image.src.startsWith("/images/")) out[menu.id] = image;
  }
  return out;
}
