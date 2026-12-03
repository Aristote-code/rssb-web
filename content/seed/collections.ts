import type { CeoMessage, SchemeGroupInfo } from "@/content/types";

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

// Leadership and board live in ./about.ts, news in ./news.ts, publications and laws in
// ./publications.ts, and the help centre in ./help.ts (T7).
