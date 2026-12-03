import type { NewsItem, Resolved } from "@/content/types";

/** Where a news entry leads: its article, else the page that tells the whole story, else the feed. */
export function newsPath(item: Pick<Resolved<NewsItem>, "slug" | "path" | "article">): string {
  if (item.slug && item.article) return `/news/${item.slug}`;
  return item.path ?? "/news";
}
