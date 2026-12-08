import { IndexGrid, type IndexCell } from "@/components/site/blocks/index-grid";
import type { Lang } from "@/lib/i18n";

export type CrossLinkCell = { id: string; title: string; line: string; path: string };

/**
 * K6 cross-link grid, the page foot (FRAMER-STUDY §4): the K2 frame with five columns of 240, a name and
 * one line per cell, each cell one link; ten cells. Two columns from 768, one on phones. On a page that
 * is one of the ten, leave its own cell out and put its parent in its place.
 */
export function CrossLinkGrid({ lang, links, label }: { lang: Lang; links: CrossLinkCell[]; label?: string }) {
  const cells: IndexCell[] = links.map((l) => ({ id: l.id, title: l.title, line: l.line, path: l.path }));
  return <IndexGrid lang={lang} cells={cells} columns={5} label={label} />;
}
