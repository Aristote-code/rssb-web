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
  // "RSSB in numbers" (8 Dec 2026): Mutuelle coverage (F-10), benefits paid (F-05), years of social
  // protection (F-24). F-13 (members) is undated, so it is no longer on the homepage; F-01 (assets)
  // is the investment section's main figure.
  proofFigureIds: ["F-10", "F-05", "F-24"],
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
        video: { webm: "/hero/ejoheza.webm", mp4: "/hero/ejoheza.mp4", poster: "/hero/ejoheza.webp", width: 500, height: 900 },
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
  proof: {
    heading: { en: "RSSB in numbers" },
    // The existing label for the key figures page (impact.ts, about.ts, news.ts).
    link: { label: { en: "Key figures" }, path: "/impact/key-figures" },
    // One photograph behind each figure, chosen by meaning (stand-ins: RSSB's own photographs from
    // rssb.rw and credited free-licence photos, public/images/CREDITS.md).
    photos: [
      {
        figureId: "F-10",
        // rssb.rw's Mutuelle de Santé page photo.
        image: { src: "/images/people/rssb-father-and-child.webp", width: 1920, height: 1280, alt: { en: "A father carrying his small child along a path" } },
        position: "62% 30%",
      },
      {
        figureId: "F-05",
        // rssb.rw's maternity leave page photo.
        image: { src: "/images/people/rssb-maternity-couple.webp", width: 1298, height: 1329, alt: { en: "A man and a woman standing together in an office" } },
        position: "50% 20%",
      },
      {
        figureId: "F-24",
        image: {
          src: "/images/people/elderly-woman-kigali.webp",
          width: 1920,
          height: 2560,
          alt: { en: "An elderly woman walking with a stick in Kigali" },
          credit: { en: "Photo: Adam Jones, CC BY-SA 2.0" },
        },
        position: "50% 12%",
      },
    ],
  },
  audiences: {
    heading: { en: "Start with who you are" },
    tabsLabel: { en: "Who is it for" },
    hubLabel: { en: "Everything for" },
    signInLabel: { en: "Sign in to" },
  },
  schemes: {
    heading: { en: "The six schemes RSSB runs" },
    // about.md › Summary.
    lead: { en: "Each scheme covers a different part of life, from a visit to the health centre to retirement." },
    link: { label: { en: "Compare the schemes" }, path: "/schemes" },
  },
  lifeline: {
    heading: { en: "RSSB at every stage of life" },
    // services/individuals.md › Life moments.
    lead: { en: "What RSSB does for you, from your first job to the day your family needs it most." },
    regionLabel: { en: "Six stages of life, scroll sideways for more" },
    schemesLabel: { en: "What covers you" },
  },
  portals: {
    heading: { en: "RSSB’s four online portals" },
    // about.md › Organisation (Digital Factory).
    lead: { en: "Four portals built by RSSB’s own Digital Factory: for members, employers, health facilities and savers." },
    aboutLabel: { en: "About" },
    signInLabel: { en: "Sign in to" },
    forLabel: { en: "For" },
    // FRAMER-STUDY §6 row 5: Ishema's 23 manual steps to 2 (IMP-ISH), Kwivuza's 23 days (F-19),
    // EjoHeza's 4.7 million registered savers (F-16). Imisanzu has no dated figure in the library.
    panelFigureIds: [
      { portalId: "ishema", figureId: "IMP-ISH" },
      { portalId: "kwivuza", figureId: "F-19" },
      { portalId: "ejoheza", figureId: "F-16" },
    ],
  },
  stories: {
    heading: { en: "Stories from members and companies" },
    link: { label: { en: "All stories" }, path: "/impact/stories" },
    // stories.md: S-10 and S-11 are RSSB-published; S-13 is a company fact.
    featuredId: "S-11",
    otherIds: ["S-10", "S-13"],
    playLabel: { en: "Play video" },
  },
  investment: {
    heading: { en: "Where members’ contributions are invested" },
    // investment.md › Summary.
    lead: {
      en: "RSSB invests contributions so that pensions and benefits can be paid for decades to come. It is Rwanda’s largest institutional investor.",
    },
    mainFigureId: "F-01",
    figureIds: ["F-02", "F-09"],
    image: {
      src: "/images/places/kigali-convention-centre-aerial.webp",
      width: 1920,
      height: 1280,
      alt: { en: "The domed Kigali Convention Centre and its gardens seen from the air, with the city behind" },
      // CREDITS.md: Emmanuelkwizera, CC BY-SA 4.0. news-timeline.md: KCC is RSSB-owned (Jul 2016).
      credit: { en: "Kigali Convention Centre, owned by RSSB. Photo: Emmanuelkwizera, CC BY-SA 4.0" },
    },
    // F-09 (share invested in Rwanda) sits on a photograph of Kigali.
    sideImage: {
      src: "/images/places/kigali-city-aerial.webp",
      width: 1920,
      height: 1322,
      alt: { en: "A high view over a Kigali avenue and the city centre" },
      credit: { en: "Photo: Emmanuelkwizera, CC BY-SA 4.0" },
    },
    portfolioHeading: { en: "Some of the companies in RSSB’s portfolio" },
    companyIds: ["inyange", "bank-of-kigali", "mtn-rwanda", "zipline", "katapult", "tdb"],
    link: { label: { en: "How RSSB invests" }, path: "/impact/investment" },
  },
  trust: {
    heading: { en: "Who leads RSSB, and who checks its accounts" },
    auditFigureId: "F-23",
    // about.md › Governance and trust; fact-sheet F-23 (FY2024/25, RSSB's first unqualified opinion).
    auditHeading: { en: "A clean audit opinion" },
    auditLine: { en: "RSSB’s first unqualified audit opinion, for the 2024/25 financial year." },
    // about.md › Governance and trust.
    auditBody: { en: "RSSB’s accounts are audited by the Office of the Auditor General." },
    link: { label: { en: "Governance and trust" }, path: "/about/governance-and-trust" },
  },
  news: {
    heading: { en: "Latest from RSSB" },
    link: { label: { en: "All news" }, path: "/news" },
    count: 3,
  },
  // FRAMER-STUDY §6 row 10: the site's ten doors. The heading is new (English only, TRANSLATION.md).
  // Every title and line is an existing string: menu and footer names and one-liners in
  // site-settings.ts, and the lines of schemes.ts (compare section), services.ts (list heading and
  // moments lead), portals.ts (overview title) and news.ts (explore links). Kinyarwanda where those
  // strings have it.
  doors: {
    heading: { en: "Everything RSSB does" },
    items: [
      { id: "schemes", title: { en: "Schemes" }, line: { en: "Who each scheme covers, who pays, and where to start" }, path: "/schemes" },
      { id: "services", title: { en: "Services" }, line: { en: "Every task, by who it’s for" }, path: "/services" },
      { id: "portals", title: { en: "Portals" }, line: { en: "Do it online, with no paper and no trip" }, path: "/portals" },
      { id: "life-moments", title: { en: "Life moments" }, line: { en: "What RSSB does for you, and what to do, in order" }, path: "/services#moments" },
      { id: "impact", title: { en: "Impact" }, line: { en: "What members’ money builds" }, path: "/impact" },
      { id: "investment", title: { en: "Investment", rw: "Ishoramari" }, line: { en: "How members' money grows Rwanda" }, path: "/impact/investment" },
      { id: "stories", title: { en: "Stories" }, line: { en: "Members, employers, companies" }, path: "/impact/stories" },
      { id: "news", title: { en: "News and updates" }, line: { en: "Dated news and milestones" }, path: "/news" },
      { id: "publications", title: { en: "Publications", rw: "Inyandiko zatangajwe" }, line: { en: "Reports and financial statements" }, path: "/publications" },
      { id: "help", title: { en: "Help centre" }, line: { en: "Answers by scheme" }, path: "/help" },
    ],
  },
};
