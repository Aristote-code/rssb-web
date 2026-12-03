import type { CeoMessage, HelpTopic, Investment, Leader, NewsItem, Publication, SchemeGroupInfo, Story } from "@/content/types";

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

// stories.md: only RSSB-published stories (S-10, S-11) and a company fact (S-13). First names only,
// as given there. No quotes: none is published for these people.
export const stories: Story[] = [
  {
    id: "S-11",
    slug: "pierre-celestin",
    title: { en: "Meet Pierre Celestin" },
    summary: { en: "Pierre Celestin, a retired NGO worker, receives his pension every month" },
    // stories.md › Story ideas (Pensioners) and S-09: pensions are now monthly, and RAMA continues after retirement.
    body: { en: "RSSB now pays pensions every month, and pensioners can keep their RAMA medical cover after they retire. Pierre Celestin tells his story in an RSSB video." },
    topic: { en: "Pension" },
    who: { en: "Pierre Celestin" },
    role: { en: "Retired NGO worker" },
    date: "11 Feb 2025",
    source: { en: "RSSB video" },
    figureIds: [],
    videoId: "wY-q77l9OB4",
    videoTitle: "Meet Pierre Celestin, a retired NGO worker receiving his monthly pension",
    poster: {
      // The YouTube poster without its letterbox bars (cropped from posters/wY-q77l9OB4.webp).
      src: "/posters/wY-q77l9OB4-card.webp",
      width: 1280,
      height: 608,
      alt: { en: "Pierre Celestin outdoors, looking into the distance" },
    },
    check: false,
  },
  {
    id: "S-10",
    slug: "kankindi",
    title: { en: "Meet Kankindi" },
    summary: { en: "Kankindi, a retired teacher, is benefiting from her pension" },
    topic: { en: "Pension" },
    who: { en: "Kankindi" },
    role: { en: "Retired teacher" },
    date: "11 Feb 2025",
    source: { en: "RSSB video" },
    figureIds: [],
    videoId: "ztOBk10428I",
    videoTitle: "Meet Kankindi, a retired teacher who is benefiting from her pension",
    poster: {
      // The YouTube poster without its branded frame (cropped from posters/ztOBk10428I.webp).
      src: "/posters/ztOBk10428I-card.webp",
      width: 1200,
      height: 650,
      alt: { en: "Kankindi, in glasses, listening during her interview" },
    },
    check: false,
  },
  {
    id: "S-13",
    slug: "inyange-industries",
    title: { en: "Inyange Industries" },
    summary: { en: "Inyange Industries, an RSSB portfolio company, more than doubled its revenue in four years" },
    topic: { en: "Investment" },
    who: { en: "Inyange Industries" },
    role: { en: "Food and beverages" },
    date: "2025",
    source: { en: "IGIHE" },
    figureIds: ["S-13"],
    logo: { src: "/images/portfolio/inyange.webp", width: 228, height: 200, alt: { en: "" } },
    check: true,
  },
];

// investment.md › Portfolio (public information only). Logos: public/images/portfolio/ (CREDITS.md).
export const investment: Investment = {
  allocation: [],
  companies: [
    {
      id: "inyange",
      slug: "inyange-industries",
      name: "Inyange Industries",
      sector: { en: "Food and beverages" },
      summary: { en: "Co-investor since 2014" },
      logo: { src: "/images/portfolio/inyange.webp", width: 228, height: 200, alt: { en: "Inyange Industries" } },
      check: false,
    },
    {
      id: "bank-of-kigali",
      slug: "bank-of-kigali",
      name: "Bank of Kigali",
      sector: { en: "Financial services" },
      summary: { en: "In the portfolio through BK Group" },
      logo: { src: "/images/portfolio/bank-of-kigali.svg", width: 81, height: 41, alt: { en: "Bank of Kigali" } },
      check: false,
    },
    {
      id: "mtn-rwanda",
      slug: "mtn-rwanda",
      name: "MTN Rwanda",
      sector: { en: "Telecoms" },
      summary: { en: "Named in the portfolio" },
      logo: { src: "/images/portfolio/mtn-rwanda.svg", width: 81, height: 40, alt: { en: "MTN Rwanda" } },
      check: false,
    },
    {
      id: "zipline",
      slug: "zipline",
      name: "Zipline",
      sector: { en: "Drone logistics" },
      summary: { en: "Investor since 2016" },
      logo: { src: "/images/portfolio/zipline.svg", width: 81, height: 41, alt: { en: "Zipline" } },
      check: false,
    },
    {
      id: "katapult",
      slug: "katapult-africa",
      name: "Katapult Africa",
      sector: { en: "Venture capital" },
      summary: { en: "Co-lead investor since 2022" },
      logo: { src: "/images/portfolio/katapult.webp", width: 424, height: 200, alt: { en: "Katapult Africa" } },
      check: false,
    },
    {
      id: "tdb",
      slug: "tdb",
      name: "Trade and Development Bank",
      sector: { en: "Development finance" },
      summary: { en: "Named in the portfolio" },
      logo: { src: "/images/portfolio/tdb.webp", width: 271, height: 186, alt: { en: "Trade and Development Bank" } },
      check: false,
    },
  ],
};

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
];

// TODO(T7): reports, statements and laws from topics/laws-and-publications.md.
export const publications: Publication[] = [];

// TODO(T7): answers by scheme from topics/faq.md.
export const helpTopics: HelpTopic[] = [];
