import type { Homepage } from "@/content/types";

/**
 * The homepage (T2). Every fact comes from rssb-web-research/content/topics/**; the section that
 * holds it is named beside each block. Kinyarwanda only where RSSB's own text exists (rssb.rw/rw);
 * everything else falls back to English (TRANSLATION.md).
 */
export const homepage: Homepage = {
  // The brief's organising idea; rw is rssb.rw/rw's own line without its "!" (BRIEF §4).
  headline: { en: "With you at every stage of life", rw: "Buri cyiciro cy’ubuzima tukigendanamo" },
  // The hero's last word rotates through the stages the schemes cover (owner's decision, 7 Dec 2026,
  // from Ishema's rotating word). English only: rw has no rotating form yet, so rw shows its static
  // headline above (TRANSLATION.md).
  headlineRotation: {
    lead: { en: "With you at every stage of" },
    words: [{ en: "life" }, { en: "your career" }, { en: "your family" }, { en: "your savings" }],
  },
  // Owner's wording (7 Dec 2026), under the headline as Ishema has a line under its title. English only
  // (TRANSLATION.md): /rw shows the English line until a Kinyarwanda one is written.
  heroSubheading: { en: "Pensions, health cover, maternity leave and savings, for everyone in Rwanda" },
  // docs/HERO.md › The tiles (owner's Figma frame, 7 Dec 2026). Files and alt text: public/hero/
  // manifest.json. Each caption figure names its figures.ts row (captionFigureId); tile 3's
  // "Rwf 200 a visit" is the Mutuelle outcome in content/seed/schemes.ts (schemes/mutuelle.md).
  heroTiles: {
    rowLabels: [{ en: "What RSSB does for you" }, { en: "What your contributions build" }],
    phoneLabel: { en: "What RSSB does, and what your contributions build" },
    creditsLabel: { en: "Photo credits" },
    // Lead with a person, then product, number, place, pictogram, product, person; the first two
    // are phone-shaped so the third tile shows at 390, a cue to swipe (docs/HERO.md › Built).
    phoneTileIds: [11, 2, 4, 7, 5, 6, 1],
    tiles: [
      {
        id: 1,
        row: 1,
        kind: "person",
        shape: "wide",
        image: { src: "/hero/pierre-celestin.webp", width: 1440, height: 900 },
        caption: { en: "A pension every month, for life" },
        alt: { en: "Pierre Celestin, a retired NGO worker, looking up against a pale sky" },
        path: "/impact/stories/pierre-celestin",
      },
      {
        id: 2,
        row: 1,
        kind: "product",
        shape: "phone",
        video: { webm: "/hero/imisanzu.webm", mp4: "/hero/imisanzu.mp4", poster: "/hero/imisanzu.webp", width: 500, height: 900 },
        caption: { en: "Check every contribution" },
        alt: { en: "A member’s contribution statement scrolling on a phone" },
        path: "/portals/imisanzu",
      },
      {
        id: 3,
        row: 1,
        kind: "place",
        shape: "medium",
        image: { src: "/hero/health-post.webp", width: 1200, height: 900 },
        caption: { en: "Care from Rwf 200 a visit" },
        alt: { en: "The health post in Rugobagoba" },
        path: "/schemes/mutuelle",
        credit: { en: "Health post in Rugobagoba: Patricia Debinta, CC BY-SA 4.0" },
      },
      {
        id: 4,
        row: 1,
        kind: "number",
        shape: "wide",
        caption: { en: "Of Rwanda covered by Mutuelle" },
        path: "/impact/key-figures",
        figureId: "F-10",
      },
      {
        id: 5,
        row: 1,
        kind: "pictogram",
        shape: "phone",
        video: { webm: "/hero/pension-loop.webm", mp4: "/hero/pension-loop.mp4", poster: "/hero/pension-loop.webp", width: 500, height: 900 },
        caption: { en: "Pension" },
        alt: { en: "The pension pictogram, an hourglass, swaying" },
        path: "/schemes/pension",
      },
      {
        id: 6,
        row: 1,
        kind: "product",
        shape: "wide",
        video: { webm: "/hero/ishema.webm", mp4: "/hero/ishema.mp4", poster: "/hero/ishema.webp", width: 1440, height: 900 },
        caption: { en: "From 23 manual steps to 2" },
        alt: { en: "An employer’s payroll file uploading in the monthly declaration" },
        path: "/portals/ishema",
        captionFigureId: "IMP-ISH",
      },
      {
        id: 7,
        row: 2,
        kind: "place",
        shape: "wide",
        image: { src: "/hero/convention-centre.webp", width: 1440, height: 900 },
        caption: { en: "Rwf 3.9 trillion invested for members" },
        alt: { en: "The Kigali Convention Centre from the air" },
        path: "/impact/investment",
        captionFigureId: "F-01",
        credit: { en: "Kigali Convention Centre: Emmanuelkwizera, CC BY-SA 4.0" },
      },
      {
        id: 8,
        row: 2,
        kind: "product",
        shape: "phone",
        video: { webm: "/hero/ejoheza.webm", mp4: "/hero/ejoheza.mp4", poster: "/hero/ejoheza.webp", width: 1000, height: 1800 },
        // F-16 is savers registered: always say registered or active (K-25).
        caption: { en: "4.7 million registered savers" },
        alt: { en: "An amount being typed into the EjoHeza saving screen on a phone" },
        path: "/portals/ejoheza",
        captionFigureId: "F-16",
      },
      {
        id: 9,
        row: 2,
        kind: "pictogram",
        shape: "medium",
        video: { webm: "/hero/maternity-loop.webm", mp4: "/hero/maternity-loop.mp4", poster: "/hero/maternity-loop.webp", width: 1200, height: 900 },
        caption: { en: "14 weeks of paid leave" },
        alt: { en: "The maternity pictogram, a cradle, rocking" },
        path: "/schemes/maternity-leave",
        captionFigureId: "MAT-03",
      },
      {
        id: 10,
        row: 2,
        kind: "product",
        shape: "wide",
        video: { webm: "/hero/kwivuza.webm", mp4: "/hero/kwivuza.mp4", poster: "/hero/kwivuza.webp", width: 1440, height: 900 },
        caption: { en: "Facilities paid in 23 days" },
        alt: { en: "The Kwivuza screen for creating a patient’s voucher" },
        path: "/portals/kwivuza",
        captionFigureId: "F-19",
      },
      {
        id: 11,
        row: 2,
        kind: "person",
        shape: "phone",
        image: { src: "/hero/kankindi.webp", width: 500, height: 900 },
        caption: { en: "Retired, and paid on the first" },
        alt: { en: "Kankindi, a retired teacher" },
        path: "/impact/stories/kankindi",
      },
      {
        id: 12,
        row: 2,
        kind: "place",
        shape: "wide",
        image: { src: "/hero/kigali.webp", width: 1440, height: 900 },
        // A general view of Kigali, not Heza Estate or Vision City: the caption is the portfolio's
        // share in Rwanda, not a housing claim (docs/HERO.md › Built).
        caption: { en: "About 90% of assets invested in Rwanda" },
        alt: { en: "Kigali from the air, with a building under construction beside an avenue" },
        path: "/impact/investment",
        captionFigureId: "F-09",
        credit: { en: "Kigali from the air: Emmanuelkwizera, CC BY-SA 4.0" },
      },
      {
        id: 13,
        row: 2,
        kind: "number",
        shape: "medium",
        caption: { en: "Years of social protection" },
        path: "/about/history",
        figureId: "F-24",
      },
    ],
  },
  hero: {
    // news-timeline.md: 1 Jan 2027, pension contribution rises to 14% (7% + 7%).
    notice: { date: "1 Jan 2027", label: { en: "The pension contribution rises to 14%" }, path: "/impact/projects/pension-reform" },
    // about.md › Summary.
    lead: { en: "Pensions, health insurance, maternity leave, work-injury cover and long-term savings for everyone in Rwanda." },
    searchLabel: { en: "What do you need to do today?" },
    searchPlaceholder: { en: "Search" },
    searchSubmit: { en: "Search" },
    tasksLabel: { en: "Popular" },
    // services/individuals.md › What people come to the site for; services/employers.md › Tasks.
    tasks: [
      { title: { en: "Check my contributions", rw: "Reba imisanzu yawe" }, path: "/services/individuals/check-contributions", icon: "chart" },
      { title: { en: "Get an RSSB number" }, path: "/services/individuals/get-rssb-number", icon: "personalcard" },
      { title: { en: "Pay for Mutuelle" }, path: "/services/individuals/join-and-pay-mutuelle", icon: "health" },
      { title: { en: "Apply for a pension", rw: "Saba pansiyo iyo ari yo yose" }, path: "/services/individuals/apply-old-age-pension", icon: "calendar-tick" },
      { title: { en: "Declare and pay" }, path: "/services/employers/declare-contributions", icon: "receipt-text" },
    ],
  },
  // 9 Dec 2026 (plan-A.md): the newest dated item of the news seed, under the hero as on the inner
  // pages; the news section left the page, so this is its one route to the news.
  latest: { kind: { en: "News" }, label: { en: "Latest news" }, read: { en: "Read the news" } },
  // S75 (plan-A.md). about.md › Summary; about.md › Member-first culture: RSSB's line "Ni mwe
  // tubereyeho!" ("We exist for you!"), posted by RSSB on LinkedIn (raw/social/linkedin-x-facebook-
  // instagram.md). Shown as RSSB's own line in every language, not as a quote.
  statement: {
    heading: { en: "What RSSB is" },
    body: {
      en: "RSSB runs Rwanda’s social security. It was created in 2010, building on social protection that began in 1962. Today it serves the large majority of Rwandans and is the country’s largest institutional investor.",
    },
    line: { text: "Ni mwe tubereyeho!", lang: "rw" },
    lineTranslation: { en: "We exist for you." },
    stamp: { label: { en: "RSSB’s member-first line" }, source: { en: "RSSB on LinkedIn" } },
  },
  // S41: the six life-moment pages, each its hero photo. The link is the old schemes section's.
  moments: {
    heading: { en: "Start from what is happening now" },
    link: { label: { en: "Compare the schemes" }, path: "/schemes" },
  },
  // S26 (the coordinator's change, 9 Dec 2026): the six schemes, in the schemes' order, and the three
  // audience hubs, each its name and its own line icon (lib/story-art.ts › straight).
  straight: {
    heading: { en: "Go straight to" },
    schemeIds: ["pension", "ejoheza", "medical", "mutuelle", "maternity-leave", "occupational-hazards"],
    audienceIds: ["individuals", "employers", "health-facilities"],
  },
  portals: {
    heading: { en: "RSSB’s four online portals" },
    // about.md › Organisation (Digital Factory).
    lead: { en: "Four portals built by RSSB’s own Digital Factory: for members, employers, health facilities and savers." },
    aboutLabel: { en: "About" },
    signInLabel: { en: "Sign in to" },
    forLabel: { en: "For" },
    // digital/ussd.md › Codes and lines: *506# and *909#, as portals.ts › offline words them.
    phoneLineIds: ["506", "909"],
  },
  // S05's lower half (plan-A.md): Kankindi's film (stories.md › S-10, an RSSB video; 9 Dec 2026, so
  // Pierre Celestin, the hero's first tile, is not shown twice), then four figures in sentences
  // (fact-sheet.md › F-05, F-14, F-20, F-23; about.md › Governance and trust).
  trust: {
    heading: { en: "What RSSB pays, and who checks it" },
    storyId: "S-10",
    playLabel: { en: "Play video" },
    cells: [
      { figureId: "F-05", rest: { en: "paid in benefits" } },
      { figureId: "F-14", rest: { en: "members of the pension and occupational hazards schemes" } },
      { figureId: "F-20", rest: { en: "partner health facilities, for RAMA and for Mutuelle de Santé" } },
      { figureId: "F-23", rest: { en: "audit opinion, RSSB’s first. Its accounts are audited by the Office of the Auditor General." } },
    ],
    link: { label: { en: "Key figures" }, path: "/impact/key-figures" },
  },
  investment: {
    heading: { en: "Where members’ contributions are invested" },
    // investment.md › Summary.
    lead: {
      en: "RSSB invests contributions so that pensions and benefits can be paid for decades to come. It is Rwanda’s largest institutional investor.",
    },
    mainFigureId: "F-01",
    figureIds: ["F-02", "F-09"],
    // The convention centre at night (9 Dec 2026): the hero's tiles already show its aerial and Kigali's.
    image: {
      src: "/images/places/kigali-convention-centre-night.webp",
      width: 1920,
      height: 1282,
      alt: { en: "The Kigali Convention Centre’s dome lit at night, behind fountains" },
      // CREDITS.md: IGANZE, CC0. investment.md, news-timeline.md: KCC is RSSB-owned (Jul 2016).
      credit: { en: "Kigali Convention Centre, owned by RSSB. Photo: IGANZE, CC0" },
    },
    portfolioHeading: { en: "Some of the companies in RSSB’s portfolio" },
    companyIds: ["inyange", "bank-of-kigali", "mtn-rwanda", "zipline", "katapult", "tdb"],
    link: { label: { en: "How RSSB invests" }, path: "/impact/investment" },
  },
};
