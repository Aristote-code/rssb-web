import type { CeoMessage, HelpTopic, Leader, NewsItem, Publication, SchemeGroupInfo } from "@/content/types";

/*
 * Card-level content for the homepage (T2), from rssb-web-research/content/topics/**. Later tasks
 * add the page-level fields (T3 schemes, T4 portals, T5 audiences and services, T6 stories and
 * investment, T7 news, leadership, publications, help).
 */

export const schemeGroups: SchemeGroupInfo[] = [
  { id: "retirement-and-savings", name: { en: "Retirement and savings" } },
  { id: "health", name: { en: "Health" } },
  { id: "family-and-work", name: { en: "Family and work" } },
];

// The six schemes and their pages live in ./schemes.ts (T3).

// The four portals and their pages live in ./portals.ts (T4).

// The audiences and their hubs live in ./audiences.ts, the life moments in ./life-moments.ts and the
// services in ./services.ts (T5).

// The stories live in ./stories.ts and the investment collection in ./investment.ts (T6).

// about.md › Member-first culture: the CEO's line "Ni mwe tubereyeho!" ("We exist for you!"); the
// "!" is dropped per BRIEF §4. Title in Kinyarwanda from rssb.rw/rw ("Umuyobozi Mukuru").
export const ceoMessage: CeoMessage = {
  quote: { text: "Ni mwe tubereyeho", lang: "rw" },
  translation: { en: "We exist for you" },
  name: "Regis Rugemanshuro",
  role: { en: "Chief Executive Officer", rw: "Umuyobozi Mukuru" },
  portrait: {
    src: "/images/leadership/regis-rugemanshuro.webp",
    width: 1080,
    height: 1098,
    alt: { en: "Regis Rugemanshuro, RSSB’s Chief Executive Officer" },
  },
  source: { en: "RSSB, Customer Service Week" },
  check: false,
};

// TODO(T7): board and senior management from topics/about.md.
export const leadership: Leader[] = [];

// news-timeline.md, rows marked ✓, newest first. Headlines in our words.
export const news: NewsItem[] = [
  {
    id: "2026-11-pension-oh-separate",
    slug: "pension-and-work-injury-declared-separately",
    title: { en: "Employers now declare pension and work-injury cover separately" },
    summary: { en: "From the November 2026 declaration, each has its own payment number and receipt." },
    date: "Nov 2026",
    sortDate: "2026-11",
    source: "Ishema",
    check: false,
  },
  {
    id: "2026-09-financial-statements",
    slug: "financial-statements-2024-25",
    title: { en: "Financial statements for 2024/25 are published" },
    summary: { en: "The accounts for the year to June 2025, the first to receive an unqualified audit opinion." },
    date: "Sep 2026",
    sortDate: "2026-09-30",
    source: "rssb.rw publications",
    check: false,
  },
  {
    id: "2026-09-bkgi",
    slug: "rssb-buys-bk-general-insurance",
    title: { en: "RSSB buys BK General Insurance" },
    summary: { en: "The insurer will be combined with SONARWA General." },
    date: "1 Sep 2026",
    sortDate: "2026-09-01",
    source: "The New Times",
    check: false,
  },
  {
    id: "2026-06-assets",
    slug: "assets-reach-rwf-3-9-trillion",
    title: { en: "Assets reach Rwf 3.9 trillion" },
    summary: { en: "The return for the year to June 2026 was 12.8%." },
    date: "30 Jun 2026",
    sortDate: "2026-06-30",
    source: "IGIHE",
    check: false,
  },
  {
    id: "2026-05-heza-estate",
    slug: "heza-estate-unveiled",
    title: { en: "Heza Estate unveiled in Batsinda" },
    summary: { en: "548 middle-income homes from RSSB, near completion." },
    date: "7 May 2026",
    sortDate: "2026-05-07",
    source: "KT Press",
    check: false,
  },
];

// TODO(T7): reports, statements and laws from topics/laws-and-publications.md.
export const publications: Publication[] = [];

// TODO(T7): answers by scheme from topics/faq.md.
export const helpTopics: HelpTopic[] = [];
