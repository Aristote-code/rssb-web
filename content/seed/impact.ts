import type {
  HowWeInvestPage,
  ImpactOverview,
  ImpactPageUi,
  InvestmentHub,
  KeyFiguresPage,
  Localized,
  PortfolioPage,
  RateTable,
  Stamp,
  StoriesHub,
} from "@/content/types";

/*
 * The Impact section's pages (T6): the overview, the investment hub, the portfolio, how RSSB invests,
 * key figures and the stories hub. Facts from rssb-web-research/content/topics/{impact,investment,
 * fact-sheet,about,news-timeline,stories,laws-and-publications}.md; the topic and heading are named
 * beside each block. Numbers live in figures.ts and investment.ts with their stamps; this file holds the
 * words around them. Kinyarwanda only where RSSB's own text exists (rssb.rw/rw, TRANSLATION.md).
 */

const en = (text: string): Localized => ({ en: text });
const stamp = (asAt: string, source: string, check = false, ref?: string): Stamp => ({ asAt, source: en(source), check, ...(ref ? { ref } : {}) });

export const impactPageUi: ImpactPageUi = {
  breadcrumbHome: en("Home"),
  breadcrumbImpact: en("Impact"),
  breadcrumbInvestment: { en: "Investment", rw: "Ishoramari" },
  breadcrumbStories: en("Stories"),
  breadcrumbProjects: en("Reforms and projects"),
  playLabel: en("Play video"),
  readStory: en("Read story"),
  sourceLabel: en("Source"),
  stepLabel: en("Step"),
  sourceColumn: en("Source"),
  asAtColumn: en("As at"),
  valueColumn: en("Figure"),
  labelColumn: en("What it counts"),
  confidence: { audited: en("Audited"), official: en("RSSB"), press: en("Press"), plan: en("Strategic plan") },
  storyNumbers: en("In numbers"),
  storyScheme: en("The scheme behind the story"),
  storyMore: en("More stories"),
  storyTask: en("Do it yourself"),
  storyRelated: en("Read on"),
  projectSources: en("Sources"),
  otherProjects: en("Other reforms and projects"),
  noticeLabel: en("Latest change"),
  allocationLabel: en("Assets by class"),
  latestSource: en("Source"),
};

/* ---------- /impact (SITEMAP T16) ---------- */

export const impactOverview: ImpactOverview = {
  meta: {
    title: en("Impact"),
    description: en("What RSSB’s work adds up to: assets invested for members, benefits paid, health cover, stories and reforms, each figure dated and sourced."),
  },
  hero: {
    // impact.md › Summary.
    title: en("What members’ contributions add up to"),
    lead: en("Pensions paid every month, health cover for most of Rwanda, services that moved online, and members’ savings invested at home for the long term."),
    bigNumber: {
      figureId: "F-01",
      // investment.md › Summary.
      line: en("Managed by RSSB for its members, and invested so that pensions and benefits can be paid for decades to come."),
      link: { label: en("How the money is invested"), path: "/impact/investment" },
    },
  },
  doors: {
    heading: en("Where to go from here"),
    items: [
      {
        id: "investment",
        title: { en: "Investment", rw: "Ishoramari" },
        line: en("How members’ money is invested, and where"),
        path: "/impact/investment",
        image: {
          src: "/images/places/kigali-convention-centre-dome.webp",
          width: 1920,
          height: 2560,
          alt: en("The dome of the Kigali Convention Centre seen from the street"),
          credit: en("Photo: Schlawgclart, CC0"),
        },
      },
      { id: "key-figures", title: en("Key figures"), line: en("Every headline number, with its date and source"), path: "/impact/key-figures", figureId: "F-05" },
      {
        id: "stories",
        title: en("Stories"),
        line: en("Pensioners, a portfolio company, Mutuelle at 25"),
        path: "/impact/stories",
        image: { src: "/posters/wY-q77l9OB4-card.webp", width: 1280, height: 608, alt: en("Pierre Celestin, a retired NGO worker, outdoors") },
      },
      { id: "reforms", title: en("Reforms and projects"), line: en("What is changing, from when, and for whom"), path: "/impact/projects/pension-reform", figureId: "PEN-RATE" },
    ],
  },
  outcomes: {
    // impact.md › Money to members, Health coverage, Faster service, Savings.
    heading: en("What it adds up to"),
    cells: [
      { id: "benefits", value: en("Rwf 223 billion"), text: en("paid to members in benefits, double the 2019 figure"), stamp: stamp("FY2024/25", "RSSB results", true), path: "/impact/key-figures" },
      { id: "mutuelle", value: en("88.3%"), text: en("of Rwandans covered by Mutuelle de Santé"), stamp: stamp("FY2024/25", "RSSB", true), path: "/impact/stories/mutuelle-at-25" },
      { id: "facilities", value: en("23 days"), text: en("to pay a health facility, down from up to 6 months"), stamp: stamp("FY2024/25", "RSSB results", true), path: "/impact/stories/zero-paper-zero-trip" },
      { id: "ejoheza", value: en("4.7 million"), text: en("EjoHeza savers registered, about 4 million active"), stamp: stamp("11 Dec 2025", "RSSB", true, "K-25"), path: "/schemes/ejoheza" },
    ],
    // Rollout C (S57): photographs behind two of the four numbers, the same stand-ins the homepage's
    // numbers use for the same subjects (rssb.rw's pension and Mutuelle page photos).
    photos: [
      {
        cellId: "benefits",
        image: { src: "/images/people/rssb-pension-woman-on-phone.webp", width: 1600, height: 1067, alt: en("An older woman smiling as she talks on a phone") },
        position: "74% 40%",
      },
      {
        cellId: "mutuelle",
        image: { src: "/images/people/rssb-father-and-child.webp", width: 1920, height: 1280, alt: en("A father carrying his small child along a path") },
        position: "62% 30%",
      },
    ],
  },
  latest: {
    heading: en("Latest"),
    // news-timeline.md, rows marked ✓.
    newsIds: ["2026-09-bkgi", "2026-06-assets", "2026-05-heza-estate"],
    link: { label: en("All news"), path: "/news" },
  },
  projects: { heading: en("Reforms and projects"), lead: en("What is changing in each scheme, from when, and what to do about it.") },
  explore: {
    heading: en("Keep exploring"),
    links: [
      { label: en("Schemes"), line: en("Six schemes, from health cover to pension"), path: "/schemes" },
      { label: en("Portals"), line: en("Imisanzu, Ishema, Kwivuza and EjoHeza"), path: "/portals" },
      { label: en("Services"), line: en("Every task, for members, employers and facilities"), path: "/services" },
    ],
  },
};

/* ---------- /impact/investment (SITEMAP T9) ---------- */

export const investmentHub: InvestmentHub = {
  meta: {
    title: { en: "Investment", rw: "Ishoramari rya RSSB" },
    description: en("How RSSB invests members’ contributions: Rwf 3.9 trillion under management at 30 June 2026, where it is invested, the landmarks it built and how decisions are checked."),
  },
  hero: {
    title: en("Members’ money, invested for the long term"),
    // investment.md › Summary.
    lead: en("RSSB invests members’ contributions so they grow, and pensions and benefits can be paid for decades to come. It is Rwanda’s largest institutional investor."),
    image: {
      src: "/images/places/kigali-convention-centre-aerial.webp",
      width: 1920,
      height: 1280,
      alt: en("The domed Kigali Convention Centre and its gardens seen from the air, with the city behind"),
      // CREDITS.md: Emmanuelkwizera, CC BY-SA 4.0.
      credit: en("Kigali Convention Centre, owned by RSSB. Photo: Emmanuelkwizera, CC BY-SA 4.0"),
    },
    actions: [{ label: en("See the portfolio"), path: "/impact/investment/portfolio" }],
  },
  numbers: {
    heading: en("Where members’ contributions are invested"),
    lead: en("What RSSB manages, what it earned in its last financial year, and how much of it stays in Rwanda."),
    figureIds: ["F-01", "F-02", "F-09"],
    // Rollout C (S23): F-01 on the RSSB-owned convention centre, F-09 (invested in Rwanda) over Kigali.
    photos: [
      {
        figureId: "F-01",
        image: {
          src: "/images/places/kigali-convention-centre-night.webp",
          width: 1920,
          height: 1282,
          alt: en("The Kigali Convention Centre dome lit at night, with fountains in front"),
          credit: en("Photo: IGANZE, CC0"),
        },
        position: "50% 40%",
      },
      {
        figureId: "F-09",
        image: {
          src: "/images/places/kigali-city-aerial.webp",
          width: 1920,
          height: 1322,
          alt: en("A high view over a Kigali avenue and the city centre"),
          credit: en("Photo: Emmanuelkwizera, CC BY-SA 4.0"),
        },
        position: "50% 30%",
      },
    ],
  },
  growth: {
    heading: en("Growth, year by year"),
    // investment.md › Growth story (copy-ready): the turnaround, as the CEO explains it.
    lead: en("RSSB’s chief executive puts the turnaround down to four changes:"),
    seriesId: "total-assets",
    points: [
      en("A long-term focus, with more long-term fixed income"),
      en("A strict viability test for every new investment"),
      en("Turning round the investments that did badly"),
      en("Selling mature investments at a profit"),
    ],
    pointsStamp: stamp("Sep 2025", "RSSB CEO, in the press"),
  },
  returns: {
    heading: en("Return, year by year"),
    lead: en("What each financial year earned, newest first. These are results, not targets."),
    seriesId: "returns",
  },
  allocation: {
    heading: en("Where the money is"),
    // investment.md › Where the money is.
    lead: en("Most is in government and company bonds, Treasury bills and cash. The rest is in company shares and in property."),
    sectorsLabel: en("Shares are held in companies across 11 sectors, among them"),
    sectors: [
      en("Financial services"),
      en("Real estate"),
      en("Technology and telecoms"),
      en("Health care"),
      en("Hospitality"),
      en("Consumer staples"),
      en("Energy"),
      en("Manufacturing"),
    ],
    sectorsStamp: stamp("Undated", "rssb.rw", true, "Q-23"),
  },
  landmarks: {
    heading: en("Places members’ money paid for"),
    lead: en("Buildings and projects RSSB owns or developed, from Kigali’s convention centre to homes for families."),
    link: { label: en("All companies and projects"), path: "/impact/investment/portfolio" },
  },
  deals: {
    heading: en("What RSSB did in 2026"),
    lead: en("It took full ownership of companies it already held, bought an insurer, and anchored a fund for small businesses."),
    // investment.md › Strategy from 2026.
    strategy: en("The plan from 2026: get more value from the businesses RSSB already owns, and possibly list some on the Rwanda or Nairobi stock exchanges."),
    strategyStamp: stamp("Sep 2026", "The New Times"),
  },
  portfolio: {
    heading: en("Some of the companies in the portfolio"),
    companyIds: ["inyange", "bank-of-kigali", "mtn-rwanda", "zipline", "katapult", "tdb"],
    link: { label: en("See the whole portfolio"), path: "/impact/investment/portfolio" },
  },
  governance: {
    heading: en("How decisions are checked"),
    lead: en("RSSB is a public body. It invests under a written policy, and its accounts are audited every year."),
    items: [
      {
        id: "policy",
        title: en("A written investment policy"),
        body: en("The Investment Policy Statement sets where members’ money may go, and rules out hedge funds."),
        link: { label: en("How we invest"), path: "/impact/investment/how-we-invest" },
      },
      {
        id: "viability",
        title: en("A test for every new deal"),
        body: en("Every new investment has to pass a strict viability test before it goes ahead."),
        check: true,
        ref: "Q-27",
      },
      {
        id: "audit",
        title: en("A clean audit opinion"),
        body: en("The Office of the Auditor General audits RSSB’s accounts. For 2024/25 it gave RSSB its first unqualified opinion."),
        link: { label: en("Governance and trust"), path: "/about/governance-and-trust" },
      },
      {
        id: "supervision",
        title: en("Supervised by government"),
        body: en("The Ministry of Finance (MINECOFIN) supervises RSSB, and the National Bank of Rwanda supervises the pension sector."),
      },
    ],
  },
};

/* ---------- /impact/investment/portfolio ---------- */

export const portfolioPage: PortfolioPage = {
  meta: {
    title: en("Portfolio"),
    description: en("The companies, funds and projects RSSB invests members’ money in, by sector, with RSSB’s stake where it is public."),
  },
  hero: {
    title: en("Companies and projects in the portfolio"),
    lead: en("The businesses, funds and buildings RSSB invests members’ money in, as public sources name them, by sector. RSSB’s stake is shown where it has been published."),
  },
  count: {
    heading: en("The portfolio in numbers"),
    figureId: "F-07",
    // fact-sheet F-07; conflicts K-06.
    note: en("RSSB’s count before its 2026 acquisitions. The cards below are the companies, funds and projects named in public sources."),
    noteRef: "Q-20",
  },
  list: {
    heading: en("Every company and project, by sector"),
    filterLabel: en("Filter the portfolio"),
    sectorLabel: en("Sector"),
    countOne: en("1 company or project"),
    countOther: en("{count} companies and projects"),
    clearLabel: en("Clear all"),
    emptyLabel: en("Nothing in this sector yet"),
    positionLabel: en("RSSB’s part"),
    sinceLabel: en("Since"),
  },
  explore: {
    heading: en("Keep exploring"),
    links: [
      { label: { en: "Investment", rw: "Ishoramari" }, line: en("What RSSB manages, earns and holds"), path: "/impact/investment" },
      { label: en("How we invest"), line: en("The process, the policy and who oversees it"), path: "/impact/investment/how-we-invest" },
      { label: en("Key figures"), line: en("Every headline number, dated and sourced"), path: "/impact/key-figures" },
    ],
  },
};

/* ---------- /impact/investment/how-we-invest ---------- */

const holdings2024: RateTable = {
  id: "holdings-2024",
  caption: en("RSSB’s investments at 30 June 2024, audited, in Rwf billion"),
  columns: [
    { id: "what", label: en("Holding") },
    { id: "amount", label: en("Rwf billion"), align: "end" },
  ],
  // investment.md › Where the money is: audited make-up at 30 Jun 2024 (FS 2023/24, read by OCR).
  rows: [
    { id: "equities", cells: { what: en("Shares in companies"), amount: en("724.7") } },
    { id: "t-bonds", cells: { what: en("Treasury bonds"), amount: en("573.9") } },
    { id: "deposits", cells: { what: en("Deposits"), amount: en("350.3") } },
    { id: "property", cells: { what: en("Investment property, plus 24.0 under construction"), amount: en("197.2") } },
    { id: "c-bonds", cells: { what: en("Corporate bonds"), amount: en("98.3") } },
    { id: "cp", cells: { what: en("Commercial paper"), amount: en("97.0") } },
    { id: "t-bills", cells: { what: en("Treasury bills"), amount: en("93.3") } },
    { id: "loans", cells: { what: en("Loans"), amount: en("81.0") } },
  ],
  stamp: { asAt: "30 Jun 2024", source: en("audited, financial statements 2023/24"), check: true, ref: "Q-83" },
  layout: "numeric",
};

const policy2020: RateTable = {
  id: "ips-2020",
  caption: en("Target shares in the Investment Policy Statement for the pension scheme, 2020"),
  columns: [
    { id: "what", label: en("Kind of investment") },
    { id: "target", label: en("Target share"), align: "end" },
  ],
  // investment.md › How RSSB invests: Investment Policy Statement (2020).
  rows: [
    { id: "strategic", cells: { what: en("Strategic investments in the national interest"), target: en("20%") } },
    { id: "real-estate", cells: { what: en("Real estate"), target: en("15%") } },
    { id: "gov-bonds", cells: { what: en("Government bonds"), target: en("15%") } },
    { id: "deposits", cells: { what: en("Fixed deposits"), target: en("15%") } },
    { id: "equities", cells: { what: en("Shares in companies"), target: en("15%") } },
    { id: "corp-bonds", cells: { what: en("Corporate bonds"), target: en("5%") } },
    { id: "funds", cells: { what: en("Funds"), target: en("5%") } },
    { id: "cash", cells: { what: en("Cash"), target: en("5%") } },
    { id: "commodities", cells: { what: en("Commodities"), target: en("2%") } },
  ],
  stamp: { asAt: "2020", source: en("Investment Policy Statement"), check: true },
  note: en("Targets set in 2020, not today’s split, which is shown on the investment page."),
  layout: "numeric",
};

export const howWeInvest: HowWeInvestPage = {
  meta: {
    title: en("How we invest"),
    description: en("How RSSB chooses, spreads and checks its investments: the process, the policy, who oversees it and the documents behind it."),
  },
  hero: {
    title: en("How RSSB invests members’ money"),
    lead: en("Every investment has to help pay pensions and benefits for decades. This is how RSSB chooses its investments, spreads them and checks them."),
  },
  process: {
    heading: en("Four steps for every investment"),
    // investment.md › How RSSB invests: Process (rssb.rw).
    steps: [
      { id: "identify", title: en("Find the opportunity"), body: en("Identify opportunities, and check that they fit RSSB’s sustainability goals.") },
      { id: "research", title: en("Research the risk"), body: en("Study the market and assess the risks") },
      { id: "diversify", title: en("Spread the money"), body: en("Diversify, and back new ideas") },
      { id: "invest", title: en("Invest"), body: en("Invest with confidence, under strong governance") },
    ],
    stamp: stamp("Dec 2026", "rssb.rw"),
  },
  turnaround: {
    heading: en("What turned returns around"),
    lead: en("RSSB’s chief executive names four changes behind the stronger returns of recent years."),
    // investment.md › Growth story: the turnaround, as the CEO explains it.
    items: [
      { id: "long-term", title: en("A long-term focus"), body: en("More of the money in long-term fixed income.") },
      { id: "viability", title: en("A strict viability test"), body: en("Every new investment has to pass it before it goes ahead.") },
      { id: "turn-round", title: en("Fixing what did badly"), body: en("Investments that under-performed were turned round") },
      { id: "exits", title: en("Selling at the right time"), body: en("Mature investments were sold at a profit") },
    ],
    stamp: stamp("Sep 2025", "RSSB CEO, in the press"),
  },
  classes: {
    heading: en("What RSSB holds"),
    lead: en("The audited breakdown at 30 June 2024, the latest one with every holding listed."),
    table: holdings2024,
  },
  policy: {
    heading: en("The investment policy"),
    lead: en("The Investment Policy Statement for the pension scheme, adopted in 2020, sets a target share for each kind of investment."),
    table: policy2020,
    points: [
      { id: "no-hedge", title: en("No hedge funds"), body: en("The policy rules them out") },
      { id: "active", title: en("An active owner"), body: en("RSSB aims to be an active equity investor in the companies it holds.") },
    ],
  },
  oversight: {
    heading: en("Who oversees it"),
    // about.md › Leadership, Board, Governance and trust; partnerships.md › Government.
    lead: en("The people and bodies that answer for RSSB’s investments."),
    items: [
      { id: "board", title: en("Board of Directors"), body: en("RSSB’s board, under its acting chair Marcel Mukeshimana, oversees the organisation."), check: true, ref: "Q-04" },
      { id: "deputy-ceo", title: en("Deputy CEO, Investments"), body: en("Michelle Umurungi has led RSSB’s investments since June 2026.") },
      { id: "risk", title: en("Chief Risk Officer"), body: en("Lise Mugisha leads risk management across RSSB") },
      { id: "supervision", title: en("Government supervision"), body: en("The Ministry of Finance supervises RSSB; the National Bank of Rwanda supervises the pension sector.") },
      { id: "audit", title: en("Independent audit"), body: en("The Office of the Auditor General audits the accounts. For 2024/25 RSSB received its first unqualified opinion.") },
      { id: "deals", title: en("How deals are approved"), body: en("Each deal is assessed for viability and risk before RSSB commits members’ money."), check: true, ref: "Q-27" },
    ],
  },
  strategy: {
    heading: en("From 2026"),
    // investment.md › Strategy from 2026; about.md › Strategy.
    body: en("RSSB’s new five-year strategy aims to get more value from the businesses it already owns and to seek sustainable long-term returns, with possible listings on the Rwanda or Nairobi stock exchanges."),
    stamp: stamp("Sep 2026", "The New Times"),
  },
  documents: {
    heading: en("Policy and statements"),
    // laws-and-publications.md › Strategy and policy; Financial statements and annual reports. No file links: RSSB has not yet hosted them (Q-83).
    items: [
      { id: "ips-2020", title: en("Investment Policy Statement, pension scheme"), kind: en("Policy"), issuer: en("RSSB"), date: "2020", status: en("Current") },
      { id: "sp-2020", title: en("Strategic Plan 2020–2025"), kind: en("Strategy"), issuer: en("RSSB"), date: "2020" },
      { id: "fs-2025", title: en("Financial statements, FY2024/25"), kind: en("Financial statements"), issuer: en("RSSB"), date: "Sep 2026", status: en("Published"), check: true, ref: "Q-83" },
      { id: "fs-2024", title: en("Annual report and financial statements, FY2023/24"), kind: en("Financial statements"), issuer: en("RSSB"), date: "FY2023/24" },
      { id: "fs-2023", title: en("Financial statements, FY2022/23"), kind: en("Financial statements"), issuer: en("RSSB"), date: "FY2022/23" },
      { id: "fs-2022", title: en("Financial statements, FY2021/22"), kind: en("Financial statements"), issuer: en("RSSB"), date: "FY2021/22" },
      { id: "fs-2020", title: en("Financial statements, FY2019/20"), kind: en("Financial statements"), issuer: en("RSSB"), date: "FY2019/20" },
    ],
  },
  explore: {
    heading: en("Keep exploring"),
    links: [
      { label: { en: "Investment", rw: "Ishoramari" }, line: en("What RSSB manages, earns and holds"), path: "/impact/investment" },
      { label: en("Portfolio"), line: en("Every company and project, by sector"), path: "/impact/investment/portfolio" },
      { label: en("Governance and trust"), line: en("Audit, data protection and accountability"), path: "/about/governance-and-trust" },
    ],
  },
};

/* ---------- /impact/key-figures (SITEMAP T17) ---------- */

/** One row of Money by year: the financial year, then a value per column ("—" where none is published). */
const ledgerRow = (id: string, fy: string, values: string[], source: string, check: boolean) => ({
  id,
  check,
  ...(check ? { ref: "Q-83" } : {}),
  cells: {
    fy: en(fy),
    assets: en(values[0]),
    net: en(values[1]),
    contributions: en(values[2]),
    benefits: en(values[3]),
    returns: en(values[4]),
    income: en(values[5]),
    ejoheza: en(values[6]),
    source: en(source),
  },
});

export const keyFiguresPage: KeyFiguresPage = {
  meta: {
    title: en("Key figures"),
    description: en("Every headline figure RSSB publishes about members, money, investment and service, each with the date it is true for and its source, and the figures by year."),
  },
  hero: {
    title: en("Every figure, with its date and source"),
    lead: en("The numbers RSSB publishes about its members, money, investments and service. Each shows the date it is true for and where it comes from."),
  },
  // fact-sheet.md › Headline figures (latest). F-22 (Net Promoter Score) waits for permission (Q-12); F-25 is not an RSSB figure.
  // Rollout C (S57): each group opens with its headline figures set large, on a photograph where a
  // stand-in of the right subject exists (RSSB's own scheme-page photos and credited free-licence photos).
  groups: [
    {
      id: "members",
      heading: en("Members and coverage"),
      figureIds: ["F-13", "F-14", "F-15", "F-10", "F-11", "F-12", "F-16"],
      leads: [
        {
          figureId: "F-13",
          image: { src: "/images/people/market-hall.webp", width: 1920, height: 1440, alt: en("Inside the Kimironko market hall"), credit: en("Photo: Hanay, CC BY-SA 3.0") },
          position: "50% 50%",
        },
        {
          figureId: "F-10",
          image: { src: "/images/people/rssb-father-and-child.webp", width: 1920, height: 1280, alt: en("A father carrying his small child along a path") },
          position: "62% 30%",
        },
      ],
    },
    {
      id: "money",
      heading: en("Contributions and benefits"),
      figureIds: ["F-04", "F-05", "PEN-01", "PEN-02", "F-21", "F-17"],
      leads: [
        {
          figureId: "F-04",
          image: { src: "/images/people/builders-brick-wall.webp", width: 1920, height: 1280, alt: en("Two men building a brick wall"), credit: en("Photo: Masako Kato, CC BY-SA 4.0") },
          position: "50% 40%",
        },
        {
          figureId: "F-05",
          image: { src: "/images/people/rssb-pension-woman-on-phone.webp", width: 1600, height: 1067, alt: en("An older woman smiling as she talks on a phone") },
          position: "74% 40%",
        },
      ],
    },
    {
      id: "investment",
      heading: { en: "Investment", rw: "Ishoramari" },
      figureIds: ["F-01", "F-02", "F-03", "F-06", "F-07", "F-08", "F-09"],
      leads: [
        {
          figureId: "F-01",
          image: {
            src: "/images/places/kigali-convention-centre-night.webp",
            width: 1920,
            height: 1282,
            alt: en("The Kigali Convention Centre dome lit at night, with fountains in front"),
            credit: en("Photo: IGANZE, CC0"),
          },
          position: "50% 40%",
        },
        { figureId: "F-02" },
      ],
    },
    {
      id: "service",
      heading: en("Service"),
      figureIds: ["F-19", "F-18", "F-20", "MAT-01", "F-23", "F-24"],
      leads: [
        {
          figureId: "F-19",
          image: { src: "/images/places/health-post-rugobagoba.webp", width: 1920, height: 1440, alt: en("A health post building in Rugobagoba"), credit: en("Photo: Patricia Debinta, CC BY-SA 4.0") },
          position: "50% 50%",
        },
        { figureId: "F-23" },
      ],
    },
  ],
  chart: {
    heading: en("Paid to members, year by year"),
    lead: en("Pensions, medical care, maternity leave and work-injury benefits, in years to 30 June."),
    seriesId: "benefits-paid",
  },
  tables: {
    heading: en("By year"),
    lead: en("Each value with the date it is true for and its source. Audited values come from the financial statements."),
    seriesIds: ["total-assets", "contributions", "returns", "net-investment-returns", "mutuelle-coverage", "ejoheza-savings"],
  },
  ledger: {
    heading: en("Money by year, in one table"),
    lead: en("From RSSB’s financial statements, in Rwf billion, for years to 30 June. The last two years are RSSB’s own figures until the audited values are added."),
    // fact-sheet.md › Money by year (Frw bn, financial years ending 30 June). Audited values read by OCR (check).
    table: {
      id: "money-by-year",
      caption: en("Money by year, in Rwf billion, financial years to 30 June"),
      columns: [
        { id: "fy", label: en("Financial year") },
        { id: "assets", label: en("Total assets"), align: "end" },
        { id: "net", label: en("Net assets for benefits"), align: "end" },
        { id: "contributions", label: en("Contributions"), align: "end" },
        { id: "benefits", label: en("Benefits paid"), align: "end" },
        { id: "returns", label: en("Net investment returns"), align: "end" },
        { id: "income", label: en("Net income"), align: "end" },
        { id: "ejoheza", label: en("EjoHeza savings"), align: "end" },
        { id: "source", label: en("Source") },
      ],
      rows: [
        ledgerRow("2019", "FY2018/19", ["1,162.6", "1,120.2", "181.0", "104.0", "54.1", "138.3", "0.1"], "Audited", true),
        ledgerRow("2020", "FY2019/20", ["1,406.2", "1,365.9", "213.0", "112.1", "137.8", "243.0", "4.1"], "Audited", true),
        ledgerRow("2021", "FY2020/21", ["1,535.9", "1,489.3", "247.4", "128.1", "19.5", "121.8", "14.8"], "Audited", true),
        ledgerRow("2022", "FY2021/22", ["1,776.4", "1,725.0", "284.4", "143.6", "106.6", "233.7", "27.7"], "Audited", true),
        ledgerRow("2023", "FY2022/23", ["2,059.3", "2,001.4", "347.6", "167.2", "104.9", "276.2", "38.8"], "Audited", true),
        ledgerRow("2024", "FY2023/24", ["2,482.5", "2,419.6", "388.3", "186.4", "240.1", "418.0", "48.7"], "Audited", true),
        ledgerRow("2025", "FY2024/25", ["~3,100", "—", "515", "223", "~401", "—", "—"], "RSSB, in the press", true),
        ledgerRow("2026", "FY2025/26", ["~3,900", "—", "—", "—", "~438", "—", "—"], "RSSB", false),
      ],
      stamp: { asAt: "FY2018/19 to FY2025/26", source: en("financial statements; RSSB results"), check: true, ref: "Q-83" },
      note: en("“—”: not yet published. “~”: rounded by RSSB."),
      layout: "text",
    },
  },
  reading: {
    heading: en("How to read these figures"),
    items: [
      { id: "dates", title: en("Dates"), body: en("Each figure shows the date or year it is true for. RSSB’s financial year runs from 1 July to 30 June: FY2024/25 ended on 30 June 2025.") },
      {
        id: "audited",
        title: en("Audited or not"),
        body: en("“Audited” figures come from financial statements audited by the Office of the Auditor General. The others are RSSB’s own, from rssb.rw or given in the press, until audited figures replace them."),
      },
      {
        id: "members",
        title: en("Members"),
        body: en("“12 million+ members” adds up the people each scheme covers. Someone in two schemes is counted twice, so it is not a count of people."),
        check: true,
        ref: "Q-01",
      },
      { id: "savers", title: en("Registered and active"), body: en("EjoHeza counts registered savers and active savers separately. Every EjoHeza figure here says which one it is.") },
    ],
  },
};

/* ---------- /impact/stories (SITEMAP T7) ---------- */

export const storiesHub: StoriesHub = {
  meta: {
    title: en("Stories"),
    description: en("Pensioners in their own words, a company members’ money helped grow, Mutuelle de Santé at 25 and the move to paperless service."),
  },
  hero: {
    title: en("What RSSB changes, one story at a time"),
    lead: en("Pensioners in RSSB’s own videos, a company members’ money helped grow, and how Mutuelle de Santé and the portals changed everyday life."),
  },
  featuredId: "S-11",
  // The four-cell strip (PATTERNS §5.1): one number per story, each stamped.
  strip: [
    { id: "inyange", value: en("Rwf 68.9 billion"), text: en("Inyange’s revenue in 2025, up from Rwf 28 billion in 2021"), stamp: stamp("2025", "IGIHE", true), path: "/impact/stories/inyange-industries" },
    { id: "mutuelle", value: en("88.3%"), text: en("of Rwandans covered by Mutuelle de Santé"), stamp: stamp("FY2024/25", "RSSB", true), path: "/impact/stories/mutuelle-at-25" },
    { id: "facilities", value: en("23 days"), text: en("to pay a health facility, down from up to 6 months"), stamp: stamp("FY2024/25", "RSSB results", true), path: "/impact/stories/zero-paper-zero-trip" },
    { id: "pension", value: en("~Rwf 33,000"), text: en("minimum pension a month, up from Rwf 13,000 in 2018"), stamp: stamp("2026", "BNR, in the press", true), path: "/impact/stories/kankindi" },
  ],
  list: {
    heading: en("More stories"),
    filterLabel: en("Filter stories"),
    topicLabel: en("Scheme"),
    countOne: en("1 story"),
    countOther: en("{count} stories"),
    clearLabel: en("Clear all"),
    emptyLabel: en("No stories for this scheme yet"),
    readLabel: en("Read story"),
  },
  topics: [
    { id: "pension", name: en("Pension") },
    { id: "mutuelle", name: en("Mutuelle de Santé") },
    { id: "investment", name: { en: "Investment", rw: "Ishoramari" } },
    { id: "portals", name: en("Portals") },
  ],
};
