import type { Homepage } from "@/content/types";

/**
 * The homepage (T2). Every fact comes from rssb-web-research/content/topics/**; the section that
 * holds it is named beside each block. Kinyarwanda only where RSSB's own text exists (rssb.rw/rw);
 * everything else falls back to English (TRANSLATION.md).
 */
export const homepage: Homepage = {
  // The brief's organising idea; rw is rssb.rw/rw's own line without its "!" (BRIEF §4).
  headline: { en: "With you at every stage of life", rw: "Buri cyiciro cy’ubuzima tukigendanamo" },
  // Assets (F-01), members (F-13), Mutuelle coverage (F-10), years of social protection (F-24).
  proofFigureIds: ["F-01", "F-13", "F-10", "F-24"],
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
  proof: { heading: { en: "RSSB in four figures" } },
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
  },
  stories: {
    heading: { en: "Members, pensioners and the companies RSSB invests in" },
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
};
