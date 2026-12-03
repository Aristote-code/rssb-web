import type { SearchEntry, SearchGroup } from "@/content/types";

/** Lower case, accents off, punctuation to spaces: "Santé" and "sante" match. */
export function normalise(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9*#]+/g, " ")
    .trim();
}

export type SearchHit = SearchEntry & { score: number };

const GROUP_BOOST: Record<SearchGroup, number> = { schemes: 4, portals: 4, tasks: 2, pages: 0 };

/**
 * Scores every entry against the query: each word must appear in the title, the words people search with,
 * the description or the section; a word at the start of a title word counts most. Results come back best
 * first. Runs in well under a millisecond on the site's index (about 120 entries).
 */
export function search(entries: SearchEntry[], query: string): SearchHit[] {
  const words = normalise(query).split(" ").filter((w) => w.length > 0);
  if (words.length === 0) return [];
  const hits: SearchHit[] = [];
  for (const entry of entries) {
    const title = ` ${normalise(entry.title)}`;
    const keywords = ` ${normalise(entry.keywords ?? "")}`;
    const description = ` ${normalise(entry.description)}`;
    const section = ` ${normalise(entry.section)}`;
    let score = 0;
    let all = true;
    for (const w of words) {
      const start = ` ${w}`;
      let s = 0;
      if (title.includes(start)) s += 10;
      else if (title.includes(w)) s += 5;
      if (keywords.includes(start)) s += 4;
      else if (keywords.includes(w)) s += 2;
      if (description.includes(start)) s += 2;
      else if (description.includes(w)) s += 1;
      if (section.includes(start)) s += 1;
      if (s === 0) {
        all = false;
        break;
      }
      score += s;
    }
    if (!all) continue;
    if (normalise(entry.title) === words.join(" ")) score += 20;
    // On a tie, a scheme or portal named by the query beats a page that mentions it, and a task beats a page.
    score += GROUP_BOOST[entry.group];
    hits.push({ ...entry, score });
  }
  return hits.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
}

/**
 * Hits by group (Tasks, Schemes, Portals, Pages), empty groups left out. The group holding the best match
 * comes first ("ishema" puts Portals on top, "certificate" Tasks); the others follow in the page's order.
 */
export function groupHits(hits: SearchHit[], order: SearchGroup[]): { group: SearchGroup; hits: SearchHit[] }[] {
  const groups = order.map((group) => ({ group, hits: hits.filter((h) => h.group === group) })).filter((g) => g.hits.length > 0);
  const best = groups.reduce((top, g, i) => (g.hits[0].score > groups[top].hits[0].score ? i : top), 0);
  return groups.length > 1 ? [groups[best], ...groups.filter((_, i) => i !== best)] : groups;
}
