import "server-only";
import fs from "node:fs";
import path from "node:path";
import * as seed from "@/content/seed";
import type { Localized } from "@/content/types";
import { t, type Lang } from "@/lib/i18n";

/**
 * The image credits page (/image-credits), built from the existing credit data: the free-licence
 * table and the hero-tile table in public/images/CREDITS.md, and the images (and their `credit`
 * fields) in the seeds. A photo shows no credit where it is used (owner's request, 7 Dec 2026);
 * CC BY and CC BY-SA still ask for author and licence, so every credited image the site uses is
 * listed here, under each page it appears on.
 */

export type CreditRow = {
  /** The file under public/, as the seeds use it ("/images/places/kigali-dusk.webp"). */
  src: string;
  shows: string;
  author: string;
  licence: string;
  licenceUrl?: string;
  /** The original's page (Wikimedia Commons). */
  sourceUrl?: string;
  sourceName?: string;
  /** For a crop or resize made for the site: the file it was made from. */
  derivedFrom?: string;
};

export type CreditGroup = { path: string; title: string; images: CreditRow[] };

const LICENCE_URLS: Record<string, string> = {
  "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, "")
    .split(/\s\|\s/)
    .map((c) => c.trim());
const code = (cell: string) => cell.match(/`([^`]+)`/)?.[1];

/** Every credited file in CREDITS.md, by its public path. */
function readCredits(): Map<string, CreditRow> {
  const text = fs.readFileSync(path.join(process.cwd(), "public/images/CREDITS.md"), "utf8");
  const rows = new Map<string, CreditRow>();
  let section = "";
  for (const line of text.split("\n")) {
    if (line.startsWith("## ")) section = line.slice(3).trim();
    if (!line.startsWith("| `")) continue;
    const c = cells(line);
    const file = code(c[0]);
    if (!file) continue;
    if (section.startsWith("Free-licence photographs") && c.length >= 5) {
      const link = c[4].match(/\[([^\]]+)\]\(([^)]+)\)/);
      rows.set(`/${file}`, {
        src: `/${file}`,
        shows: c[1],
        author: c[2],
        licence: c[3],
        licenceUrl: LICENCE_URLS[c[3]],
        sourceName: link?.[1],
        sourceUrl: link?.[2],
      });
    }
  }
  // Hero tiles cut from a credited photo carry the original's author and licence.
  for (const line of text.split("\n")) {
    if (!line.startsWith("| `hero/")) continue;
    const c = cells(line);
    const file = code(c[0]);
    const from = code(c[2] ?? "");
    const original = from ? rows.get(`/${from}`) : undefined;
    if (file && original) rows.set(`/${file}`, { ...original, src: `/${file}`, derivedFrom: original.src });
  }
  return rows;
}

type Page = { path: string; title: Localized };
type ImageNode = { src: string; credit?: Localized };

const named = (o: { name?: Localized; title?: Localized; meta?: { title: Localized }; hero?: { title: Localized } }): Localized =>
  o.meta?.title ?? o.hero?.title ?? o.title ?? o.name ?? { en: "" };

/**
 * Where each seed export is shown. A credited image in an export not listed here fails the build, so
 * a new page with photos cannot ship without its credits.
 */
function pages(home: Localized): [unknown, (item: never) => Page][] {
  const one = (p: string, title: Localized) => () => ({ path: p, title });
  return [
    [seed.homepage, one("/", home)],
    // The homepage's audience switch shows each audience hub's photo.
    ...seed.audiences.map((a) => [a.image, one("/", home)] as [unknown, () => Page]),
    // The homepage's life-stage row shows each life moment's hero photo (8 Dec 2026).
    ...seed.lifeMoments.map((l) => [l.page?.hero.image, one("/", home)] as [unknown, () => Page]),
    [seed.schemesOverview, one("/schemes", named(seed.schemesOverview as never))],
    ...seed.schemes.map((s) => [s, one(`/schemes/${s.slug}`, s.name)] as [unknown, () => Page]),
    ...seed.audiences.map((a) => [a, one(`/${a.slug}`, named(a as never))] as [unknown, () => Page]),
    ...seed.lifeMoments.map((l) => [l, one(`/life/${l.slug}`, named(l as never))] as [unknown, () => Page]),
    ...seed.stories.map((s) => [s, one(`/impact/stories/${s.slug}`, s.title)] as [unknown, () => Page]),
    ...seed.projects.map((p) => [p, one(`/impact/projects/${p.slug}`, p.name)] as [unknown, () => Page]),
    ...seed.news.filter((n) => n.slug && n.article).map((n) => [n, one(`/news/${n.slug}`, n.title)] as [unknown, () => Page]),
    [seed.impactOverview, one("/impact", named(seed.impactOverview as never))],
    [seed.investmentHub, one("/impact/investment", named(seed.investmentHub as never))],
    // The landmarks (Kigali Convention Centre) are shown on the investment hub.
    [seed.investment, one("/impact/investment", named(seed.investmentHub as never))],
    [seed.portfolioPage, one("/impact/investment/portfolio", named(seed.portfolioPage as never))],
    [seed.howWeInvest, one("/impact/investment/how-we-invest", named(seed.howWeInvest as never))],
    [seed.keyFiguresPage, one("/impact/key-figures", named(seed.keyFiguresPage as never))],
    [seed.storiesHub, one("/impact/stories", named(seed.storiesHub as never))],
    [seed.aboutPage, one("/about", named(seed.aboutPage as never))],
    [seed.historyPage, one("/about/history", named(seed.historyPage as never))],
    [seed.careersPage, one("/careers", named(seed.careersPage as never))],
  ];
}

/** Every { src, credit? } object under `node`. */
function images(node: unknown, out: ImageNode[] = [], seen = new Set<unknown>()): ImageNode[] {
  if (!node || typeof node !== "object" || seen.has(node)) return out;
  seen.add(node);
  if (Array.isArray(node)) {
    node.forEach((n) => images(n, out, seen));
    return out;
  }
  const o = node as Record<string, unknown>;
  if (typeof o.src === "string" && /^\/(images|hero)\//.test(o.src)) out.push({ src: o.src, credit: o.credit as Localized | undefined });
  Object.values(o).forEach((v) => images(v, out, seen));
  return out;
}

/** The credits, grouped by page in the order of the site map, each page's images once. */
export function getImageCredits(lang: Lang, homeTitle: string): { groups: CreditGroup[]; count: number } {
  const rows = readCredits();
  const mapped = new Set<unknown>();
  const groups = new Map<string, CreditGroup>();
  const all = new Set<string>();

  const add = (page: Page, img: ImageNode) => {
    const row = rows.get(img.src) ?? (img.credit ? { src: img.src, shows: "", author: t(img.credit, lang), licence: "" } : undefined);
    if (!row) return; // RSSB's own pictures and those made for RSSB need no credit.
    const group = groups.get(page.path) ?? { path: page.path, title: t(page.title, lang), images: [] };
    if (!group.images.some((r) => r.src === row.src)) group.images.push(row);
    groups.set(page.path, group);
    all.add(row.src);
  };

  for (const [node, page] of pages({ en: homeTitle })) {
    mapped.add(node);
    images(node).forEach((img) => add(page(undefined as never), img));
  }

  // Guard: a credited image anywhere else in the seeds must have a page above.
  for (const [name, value] of Object.entries(seed)) {
    const list = Array.isArray(value) ? value : [value];
    for (const item of list) {
      if (mapped.has(item) || name === "timeline") continue;
      const stray = images(item).find((img) => rows.has(img.src) || img.credit);
      if (stray) throw new Error(`image-credits: ${stray.src} in seed "${name}" has no page in lib/image-credits.ts`);
    }
  }

  return { groups: [...groups.values()], count: all.size };
}
