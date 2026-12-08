import type {
  AboutPage,
  CareersPage,
  GovernancePage,
  HistoryPage,
  Leader,
  LeadershipPage,
  Localized,
  PrivacyPage,
  Stamp,
  TimelineEntry,
} from "@/content/types";

/*
 * About RSSB (SITEMAP T13, T14, T15), from rssb-web-research/content/topics/{about,news-timeline,careers,
 * contact,laws-and-publications,partnerships,fact-sheet}.md, corrections.md and conflicts.md; the
 * leaders' short biographies from RSSB's own page (raw/rssb-rw/senior-management.md, read 2 Dec 2026)
 * and the privacy page from RSSB's published notice (raw/rssb-rw/privacy-policy.md). Kinyarwanda only
 * where RSSB's own text exists (rssb.rw/rw, TRANSLATION.md).
 */

const en = (text: string): Localized => ({ en: text });
const stamp = (asAt: string, source: string, check = false, ref?: string): Stamp => ({ asAt, source: en(source), check, ...(ref ? { ref } : {}) });
const entry = (id: string, date: string, title: string, body: string, source: string, extra: Partial<TimelineEntry> = {}): TimelineEntry => ({
  id,
  date,
  title: en(title),
  body: en(body),
  source: en(source),
  ...extra,
});

/* ---------- History: about.md › History and news-timeline.md (rows marked ✓), oldest first ---------- */

export const historyPage: HistoryPage = {
  meta: {
    title: en("Our history"),
    description: en("Social protection in Rwanda from 1962 to today: the funds that became RSSB, the laws behind it and the milestones since, each dated and sourced."),
  },
  hero: {
    title: en("62 years of social protection"),
    lead: en("Social security in Rwanda began in 1962. RSSB was created in 2010 from the two funds that ran it, and has grown into one board for pensions, health cover, maternity leave, work-injury cover and long-term savings."),
  },
  eras: [
    {
      id: "beginnings",
      years: "1962–2009",
      title: en("Two funds, one purpose"),
      lead: en("A pension fund and a health insurer for public servants grow side by side."),
      entries: [
        entry("1962", "1962", "Social security begins", "The Caisse Sociale du Rwanda (CSR) is founded. The pension rate set then stays the same until 2025.", "RSSB pension reform FAQs, 2024", { icon: "calendar-tick" }),
        entry("1974", "22 Aug 1974", "A decree-law organises social security", "It sets up the pension and occupational hazards schemes.", "RSSB Strategic Plan 2020–25", { icon: "document-text" }),
        entry("2001", "27 Apr 2001", "RAMA is created", "Medical insurance for public servants, under Law 24/2001.", "Law n° 24/2001", { icon: "health" }),
        entry("2003", "2003", "The 1974 rules are updated", "Law 06/2003 amends the decree-law on pensions and occupational hazards.", "rssb.rw publications"),
        entry("2009", "Feb 2009", "A national social security policy", "The Ministry of Finance sets the policy basis for one social security board.", "National Social Security Policy, 2009"),
      ],
    },
    {
      id: "one-board",
      years: "2010–2019",
      title: en("One board for social security"),
      lead: en("RSSB is born, takes on Mutuelle de Santé and adds maternity leave and EjoHeza."),
      entries: [
        entry("2010", "14 Dec 2010", "RSSB is born", "The Social Security Fund of Rwanda (formerly CSR) and RAMA merge under Law 45/2010.", "Law n° 009/2021", { icon: "building" }),
        entry("2012", "Nov 2012", "Kigali hosts the 5th ECASSA conference", "Social security policy makers from the region meet in Kigali.", "RSSB press releases"),
        entry("2015", "2 Mar 2015", "Mutuelle de Santé moves to RSSB", "Under the Mutuelle law (03/2015). A new pension law (05/2015) follows the same year.", "Law n° 03/2015", { icon: "heart" }),
        entry("2016-kcc", "Jul 2016", "The Kigali Convention Centre opens", "Owned by RSSB, it hosts up to 2,600 guests.", "rssb.rw, Investment", {
          image: {
            src: "/images/places/kigali-convention-centre-night.webp",
            width: 1920,
            height: 1282,
            alt: en("The Kigali Convention Centre dome lit at night, with fountains in front"),
            credit: en("Photo: IGANZE, CC0, via Wikimedia Commons"),
          },
          link: { label: en("The portfolio"), path: "/impact/investment/portfolio" },
        }),
        entry("2016-maternity", "2016", "Maternity leave benefits begin", "A new scheme pays mothers’ leave, under Law 003/2016. The same year RSSB invests in Zipline.", "Law n° 049/2024"),
        entry("2017", "29 Jun 2017", "The EjoHeza law", "Long-term savings for everyone, including people without a salaried job (Law 29/2017).", "EjoHeza"),
        entry("2018-pension", "2018", "The minimum pension is raised", "From Rwf 5,200 to Rwf 13,000 a month. Vision City’s first 504 homes are finished.", "RSSB pension reform FAQs, 2024"),
        entry("2018-ecassa", "22–23 Nov 2018", "Kigali hosts the 11th ECASSA conference", "RSSB’s head becomes chair of ECASSA, the East and Central Africa social security association.", "RSSB press releases"),
        entry("2019", "18 Oct 2019", "An ISSA award for Rwanda’s Mutuelle", "The International Social Security Association honours Rwanda’s community health insurance in Brussels.", "RSSB press releases"),
      ],
    },
    {
      id: "members-first",
      years: "2020–2026",
      title: en("Members first"),
      lead: en("Autonomy in law, services moved online, and the first pension rise since 1962."),
      entries: [
        entry("2020", "2020", "A “members first” strategy", "The Strategic Plan 2020–25. Regis Rugemanshuro becomes Chief Executive Officer.", "RSSB Strategic Plan 2020–25", { link: { label: en("Leadership"), path: "/about/leadership" } }),
        entry("2021", "16 Feb 2021", "RSSB gains autonomy", "Law 009/2021 re-establishes RSSB with administrative and financial autonomy.", "Law n° 009/2021", { icon: "shield-tick", link: { label: en("Governance and trust"), path: "/about/governance-and-trust" } }),
        entry("2023-imisanzu", "31 Jan 2023", "Imisanzu launches", "Members can see their contributions online. 46,000 people took part in the pilot.", "The New Times", { link: { label: en("Imisanzu"), path: "/portals/imisanzu" } }),
        entry("2023-kwivuza", "1 Apr 2023", "Kwivuza goes live", "Health facilities claim digitally and are paid in 15 days instead of 80.", "The New Times", { link: { label: en("Kwivuza"), path: "/portals/kwivuza" } }),
        entry("2023-assets", "14 Sep 2023", "Assets pass Rwf 2 trillion", "22% more than a year earlier.", "The New Times"),
        entry("2024", "12 Dec 2024", "The pension reform is signed", "The contribution doubles to 12% from January 2025 and rises to 20% by 2030.", "Presidential Order n° 086/01", { link: { label: en("Pension reform"), path: "/impact/projects/pension-reform" } }),
        entry("2025-ishema", "22 May 2025", "Ishema launches with RRA", "Employers declare taxes and contributions in one place.", "The New Times", { link: { label: en("Ishema"), path: "/portals/ishema" } }),
        entry("2025-audit", "10 Sep 2025", "A first clean audit opinion", "The Auditor General signs off the 2024/25 accounts without reservations.", "KT Press", { link: { label: en("Read the news"), path: "/news/financial-statements-2024-25" } }),
        entry("2026-mutuelle", "24 Feb 2026", "Mutuelle de Santé turns 25", "New income categories, payment in instalments, and cancer care and dialysis covered.", "The New Times", { link: { label: en("The story"), path: "/impact/stories/mutuelle-at-25" } }),
        entry("2026", "30 Jun 2026", "Assets reach Rwf 3.9 trillion", "More than six times the level of 2010.", "IGIHE", { icon: "trend-up", figureId: "F-01", link: { label: en("Read the news"), path: "/news/assets-reach-rwf-3-9-trillion" } }),
      ],
    },
  ],
  note: en("Dates and sources from RSSB’s laws, plans and press releases and from the press. Milestones still being confirmed with RSSB are left out."),
  explore: {
    heading: en("Keep exploring"),
    links: [
      { label: en("About RSSB"), line: en("Mission, values and the law"), path: "/about" },
      { label: en("News and updates"), line: en("What has changed since 2020"), path: "/news" },
      { label: en("Laws and regulations"), line: en("The laws named on this page"), path: "/publications/laws" },
    ],
  },
};

/** Every entry of the timeline, by id (the About page's six dates read from here). */
export const timeline = historyPage.eras.flatMap((era) => era.entries);

/* ---------- Leadership and board: about.md › Leadership, Board; corrections.md C-17, C-34; conflicts.md K-30 ---------- */

const portrait = (file: string, name: string, role: string) => ({
  src: `/images/leadership/${file}.webp`,
  width: 1080,
  height: 1098,
  alt: en(`${name}, ${role}`),
});

export const leadership: Leader[] = [
  {
    id: "regis-rugemanshuro",
    name: "Regis Rugemanshuro",
    role: { en: "Chief Executive Officer", rw: "Umuyobozi Mukuru" },
    group: "management",
    since: "2020",
    bio: en("Before RSSB he was Chief Digital Officer at Bank of Kigali and the founding CEO of BK TechHouse, and before that held strategy roles with HP and Accenture in the United States. He holds an MBA."),
    portrait: portrait("regis-rugemanshuro", "Regis Rugemanshuro", "Chief Executive Officer"),
    // rssb.rw misspells the name in one place (C-17).
    check: true,
    ref: "C-17",
  },
  {
    id: "michelle-umurungi",
    name: "Michelle Umurungi",
    role: en("Deputy Chief Executive Officer, Investments"),
    group: "management",
    since: "June 2026",
    bio: en("Leads RSSB’s investment portfolio. She was Chief Investment Officer at the Rwanda Development Board and held leadership roles at Norrsken East Africa and Rwanda Finance Ltd."),
    portrait: { ...portrait("michelle-umurungi", "Michelle Umurungi", "Deputy Chief Executive Officer"), width: 1076, height: 931 },
    check: true,
    ref: "C-17",
  },
  {
    id: "regis-hitimana",
    name: "Dr Regis Hitimana",
    role: en("Chief Benefits Officer"),
    group: "management",
    since: "Sept 2022",
    bio: en("A health economist, at RSSB since 2020. He worked at the Ministry of Health and taught at the University of Rwanda’s School of Public Health, and holds a PhD in health economics from Umeå University."),
    portrait: portrait("regis-hitimana", "Dr Regis Hitimana", "Chief Benefits Officer"),
    check: false,
  },
  {
    id: "alain-ngirinshuti",
    name: "Alain Ngirinshuti",
    role: en("Chief Board & Legal Services Officer"),
    group: "management",
    bio: en("More than 17 years in law, governance and mergers and acquisitions, eight of them with the Generali insurance group in France and Italy. He worked on Virunga Africa Fund I and the sale of CIMERWA."),
    portrait: portrait("alain-ngirinshuti", "Alain Ngirinshuti", "Chief Board & Legal Services Officer"),
    check: false,
  },
  {
    id: "lionel-ngendakuriyo",
    name: "Lionel Ngendakuriyo",
    role: en("Chief Technology & Information Officer"),
    group: "management",
    bio: en("Leads the move of RSSB’s paper-based work online. An engineer with more than ten years in digital transformation across banking, health, taxes and pensions."),
    portrait: portrait("lionel-ngendakuriyo", "Lionel Ngendakuriyo", "Chief Technology & Information Officer"),
    check: false,
  },
  {
    id: "innocent-murindabigwi",
    name: "Innocent Murindabigwi",
    role: en("Chief Finance & Contributions Officer"),
    group: "management",
    bio: en("Leads finance and the collection of contributions, after several finance roles at RSSB. Before RSSB he was Head of Internal Audit at RAMA."),
    portrait: { ...portrait("innocent-murindabigwi", "Innocent Murindabigwi", "Chief Finance & Contributions Officer"), height: 960 },
    check: false,
  },
  {
    id: "susan-omamo",
    name: "Susan Omamo",
    role: en("Chief Human Capital Officer"),
    group: "management",
    bio: en("More than twenty years leading human resources in East and Central Africa, including as regional head of human resources at Nokia and Liquid Telecom."),
    portrait: { ...portrait("susan-omamo", "Susan Omamo", "Chief Human Capital Officer"), height: 1015 },
    check: false,
  },
  {
    id: "lise-mugisha",
    name: "Lise Mugisha",
    role: en("Chief Risk Officer"),
    group: "management",
    bio: en("Thirteen years in financial-sector audit and risk: at EY, then at I&M Bank Rwanda, where she was Chief Risk Officer."),
    portrait: { ...portrait("lise-mugisha", "Lise Mugisha", "Chief Risk Officer"), height: 1058 },
    check: false,
  },
  // Board: rssb.rw, read 2 Dec 2026, spellings from the FY2023/24 statements (C-34). The current board
  // is to be confirmed (K-30, Q-04): the 2024 board also had Liliane Bwakira. The chair's portrait file
  // on rssb.rw is unnamed, so no board portrait is matched to a name with certainty.
  { id: "marcel-mukeshimana", name: "Marcel Mukeshimana", role: en("Acting Chair"), group: "board", check: true, ref: "Q-04" },
  { id: "yves-gatsimbanyi", name: "Yves Gatsimbanyi", role: en("Board member"), group: "board", check: true, ref: "Q-04" },
  { id: "patrick-marara-shyaka", name: "Patrick Marara Shyaka", role: en("Board member"), group: "board", check: true, ref: "C-34" },
  { id: "senait-fisseha", name: "Prof. Senait Fisseha", role: en("Board member"), group: "board", check: true, ref: "C-34" },
  { id: "kephers-usenge", name: "Kephers Usenge", role: en("Board member"), group: "board", check: true, ref: "Q-04" },
  { id: "violette-ayingeneye", name: "Dr Violette Ayingeneye", role: en("Board member"), group: "board", check: true, ref: "Q-04" },
  { id: "alain-ndayishimiye", name: "Alain Ndayishimiye", role: en("Board member"), group: "board", check: true, ref: "C-34" },
];

export const leadershipPage: LeadershipPage = {
  meta: {
    title: en("Leadership and board"),
    description: en("Who runs RSSB: the Chief Executive Officer, the executive management team and the board of directors."),
  },
  hero: {
    title: en("The people who run RSSB"),
    lead: en("A Chief Executive Officer and seven executives run RSSB day to day. A board of directors oversees them, as the law that sets up RSSB requires."),
  },
  ceo: { heading: en("Chief Executive Officer"), leaderId: "regis-rugemanshuro", quoteLabel: en("His line to members") },
  management: { heading: en("Executive management"), lead: en("The executives who lead benefits, investment, finance, technology, people, risk and legal services.") },
  board: {
    heading: en("Board of directors"),
    lead: en("The board oversees RSSB under Law n° 009/2021."),
    nameColumn: en("Name"),
    roleColumn: en("Role on the board"),
    note: en("As listed on rssb.rw on 2 December 2026. RSSB is confirming the current board and the spelling of each name."),
    noteCheck: true,
    noteRef: "K-30",
  },
  source: stamp("2 Dec 2026", "rssb.rw, Leadership"),
  bioLabel: en("Biography"),
  sinceLabel: en("Since"),
  explore: {
    heading: en("Keep exploring"),
    links: [
      { label: en("About RSSB"), line: en("Mission, values and the law"), path: "/about" },
      { label: en("Governance and trust"), line: en("Who checks RSSB, and how"), path: "/about/governance-and-trust" },
      { label: en("Careers"), line: en("Work at RSSB"), path: "/careers" },
    ],
  },
};

/* ---------- About: about.md › Who we are, What RSSB does (in law), Governance and trust ---------- */

export const aboutPage: AboutPage = {
  meta: {
    title: { en: "About RSSB", rw: "Ibyerekeye RSSB" },
    description: en("The Rwanda Social Security Board runs Rwanda’s pension, health insurance, maternity leave, work-injury cover and EjoHeza savings, and invests members’ money for the long term."),
  },
  hero: {
    title: en("Rwanda’s social security, from first job to retirement"),
    lead: en("The Rwanda Social Security Board runs the pension, health insurance, maternity leave, work-injury cover and EjoHeza savings. It was created in 2010 from two older funds, building on social protection that began in 1962."),
    facts: [
      { id: "founded", value: en("1962"), label: en("Social protection since"), stamp: stamp("1962", "RSSB pension reform FAQs") },
      { id: "rssb", value: en("2010"), label: en("RSSB created"), stamp: stamp("14 Dec 2010", "Law n° 45/2010") },
      { id: "members", figureId: "F-13" },
    ],
    image: {
      src: "/images/places/kigali-dusk.webp",
      width: 1920,
      height: 1280,
      alt: en("Kigali’s city centre and hills at dusk"),
      credit: en("Photo: Adrien K, CC BY 2.0, via Wikimedia Commons"),
    },
  },
  mission: {
    heading: en("RSSB’s mission, vision and values"),
    missionLabel: en("Mission"),
    mission: {
      en: "To manage and promote comprehensive social security that safeguards the well-being of members while contributing to Rwanda’s sustainable socio-economic development.",
      rw: "Gucunga no guteza imbere gahunda z’ubwiteganyirize n’imibereho myiza mu buryo bwuzuye, burengera imibereho myiza y’abanyamuryango kandi tunatanga umusanzu mu iterambere rirambye ry’ubukungu n’imibereho by’u Rwanda.",
    },
    missionNote: en("As rssb.rw words it. The law that sets up RSSB puts it more shortly: “to manage and promote social security in Rwanda”."),
    missionCheck: true,
    missionRef: "Q-13",
    visionLabel: en("Vision"),
    vision: en("RSSB envisions a comprehensive social security system that addresses the evolving social protection needs of all Rwandans."),
    valuesLabel: en("Values"),
    values: [
      { id: "integrity", title: en("Integrity") },
      { id: "collaboration", title: en("Collaboration") },
      { id: "accountability", title: en("Accountability") },
      { id: "respect", title: en("Respect") },
      { id: "excellence", title: en("Excellence") },
    ],
    valuesStamp: stamp("2 Dec 2026", "rssb.rw, About RSSB"),
    // Rollout C (S32): two photographs beside the statements. RSSB's own (rssb.rw About and Mutuelle pages).
    photos: [
      { src: "/images/people/rssb-staff-at-event.webp", width: 1920, height: 1280, alt: en("Two RSSB staff at an RSSB event stand") },
      { src: "/images/people/rssb-father-and-child.webp", width: 1920, height: 1280, alt: en("A father carrying his small child along a path") },
    ],
  },
  inLaw: {
    heading: en("What the law asks of RSSB"),
    lead: en("Law n° 009/2021 gives RSSB its tasks. In short:"),
    items: [
      { id: "pension", title: en("Pensions"), body: en("Old-age pensions, and benefits for survivors and for people who can no longer work."), link: { label: en("Pension"), path: "/schemes/pension" } },
      { id: "health", title: en("Health insurance"), body: en("The medical scheme (RAMA) for employees and Mutuelle de Santé for households."), link: { label: en("Mutuelle de Santé"), path: "/schemes/mutuelle" } },
      { id: "work", title: en("Maternity and work injury"), body: en("Paid maternity leave, and cover for accidents and illness caused by work."), link: { label: en("Maternity leave"), path: "/schemes/maternity-leave" } },
      { id: "savings", title: en("Long-term savings"), body: en("EjoHeza, for anyone who wants to save for later, with or without a salaried job."), link: { label: en("EjoHeza"), path: "/schemes/ejoheza" } },
      { id: "run", title: en("Register, collect and pay"), body: en("Registers employers, employees and voluntary members, collects contributions, checks that they are paid, and pays benefits.") },
      { id: "invest", title: en("Invest and advise"), body: en("Invests members’ money in Rwanda and abroad, and advises the Government on social security policy."), link: { label: en("How RSSB invests"), path: "/impact/investment/how-we-invest" } },
    ],
    stamp: stamp("16 Feb 2021", "Law n° 009/2021"),
    link: { label: en("Read the laws"), path: "/publications/laws" },
  },
  history: {
    heading: en("62 years in six dates"),
    entryIds: ["1962", "1974", "2001", "2010", "2021", "2026"],
    link: { label: en("The full history"), path: "/about/history" },
  },
  runs: {
    heading: en("What RSSB runs"),
    lead: en("Six schemes, four portals to use them, and the investments that pay for them in the long run."),
    items: [
      { id: "schemes", title: en("Six schemes"), line: en("Pension, health, maternity leave, work injury and savings"), path: "/schemes", figureId: "F-13" },
      { id: "portals", title: en("Four portals"), line: en("Imisanzu, Ishema, Kwivuza and EjoHeza"), path: "/portals", figureId: "F-18" },
      { id: "investment", title: en("The investment portfolio"), line: en("Rwanda’s largest institutional investor"), path: "/impact/investment", figureId: "F-01" },
    ],
  },
  leadership: {
    heading: en("Who leads RSSB"),
    lead: en("Regis Rugemanshuro has been Chief Executive Officer since 2020, with seven executives beside him."),
    boardLine: en("A board of directors oversees RSSB"),
    link: { label: en("Leadership and board"), path: "/about/leadership" },
  },
  governance: {
    heading: en("Checked from outside"),
    auditFigureId: "F-23",
    body: en("The Auditor General audits RSSB’s accounts every year. The 2024/25 accounts were the first to be signed off without reservations."),
    link: { label: en("Governance and trust"), path: "/about/governance-and-trust" },
  },
  work: {
    heading: en("Work with RSSB"),
    links: [
      { label: en("Careers"), line: en("Why work here, and how hiring works"), path: "/careers", icon: "briefcase" },
      { label: en("Health facility partners"), line: en("Treat RAMA and Mutuelle members"), path: "/services/health-facilities/become-a-partner", icon: "hospital" },
      { label: en("Contact us"), line: en("4044, 5006, email and the head office"), path: "/contact", icon: "call" },
    ],
  },
};

/* ---------- Governance and trust (T15): about.md › Governance and trust, partnerships.md › Government ---------- */

export const governancePage: GovernancePage = {
  meta: {
    title: en("Governance and trust"),
    description: en("The law RSSB runs under, who oversees it, its audit, how it protects personal data and how this site sources its numbers."),
  },
  hero: {
    title: en("How RSSB is governed and checked"),
    lead: en("RSSB runs under its own law, answers to a board and to the Ministry of Finance, and has its accounts audited by the Auditor General. This page sets out who checks what, and the documents behind it."),
  },
  proof: {
    heading: en("On the record"),
    tiles: [
      {
        id: "audit",
        icon: "shield-tick",
        title: en("A clean audit opinion"),
        body: en("The Auditor General signed off the 2024/25 accounts without reservations, a first for RSSB."),
        stamp: { asAt: "FY2024/25", source: en("RSSB results"), sourceLong: en("press, FY2024/25 results"), check: true },
        link: { label: en("Read the news"), path: "/news/financial-statements-2024-25" },
      },
      {
        id: "data",
        icon: "lock",
        title: en("Certified data controller"),
        body: en("Registered under Rwanda’s 2021 law on the protection of personal data."),
        stamp: stamp("Aug 2023", "The New Times"),
        link: { label: en("Privacy"), path: "/privacy" },
      },
      {
        id: "law",
        icon: "document-text",
        title: en("Autonomy in law"),
        body: en("Law n° 009/2021 gives RSSB legal personality and administrative and financial autonomy."),
        stamp: stamp("16 Feb 2021", "Law n° 009/2021"),
        link: { label: en("The law"), path: "/publications/laws" },
      },
      {
        id: "issa",
        icon: "medal-star",
        title: en("ISSA certificate of merit"),
        body: en("For EjoHeza, from the International Social Security Association."),
        stamp: stamp("May 2023", "The New Times"),
      },
    ],
  },
  oversight: {
    heading: en("Who oversees RSSB"),
    items: [
      { id: "board", title: en("The board of directors"), body: en("Oversees RSSB as Law n° 009/2021 provides"), link: { label: en("The board"), path: "/about/leadership" } },
      { id: "minecofin", title: en("The Ministry of Finance"), body: en("The Ministry of Finance and Economic Planning (MINECOFIN) supervises RSSB.") },
      {
        id: "auditor",
        title: en("The Auditor General"),
        body: en("Audits RSSB’s financial statements every year. It also audited how pensions were managed from July 2015 to March 2025; Parliament reviewed that audit in 2026."),
      },
      { id: "bnr", title: en("The National Bank of Rwanda"), body: en("Supervises the pension sector") },
    ],
  },
  topics: {
    heading: en("Data, complaints, fraud and how we source figures"),
    items: [
      {
        id: "data",
        title: en("Personal data"),
        body: en("RSSB keeps members’ data mainly in Rwanda. Its Data Protection Officer answers questions and requests at dpo@rssb.rw."),
        link: { label: en("Privacy and data protection"), path: "/privacy" },
      },
      {
        id: "complaints",
        title: en("Complaints"),
        body: en("A formal route for complaints and feedback is being confirmed with RSSB. Until then, call 4044 free or write to info@rssb.rw."),
        check: true,
        ref: "Q-02",
        link: { label: en("Contact us"), path: "/contact" },
      },
      {
        id: "fraud",
        title: en("Fraud and whistleblowing"),
        body: en("RSSB has an anti-fraud policy (2018) and a whistleblowing and whistleblower protection policy. Their texts will be listed here when RSSB supplies them."),
        check: true,
        ref: "Q-83",
      },
      {
        id: "numbers",
        title: en("How this site sources its numbers"),
        body: en("Every figure shows its date and source. Audited figures come from RSSB’s financial statements; the others say whether they come from rssb.rw, a portal or RSSB in the press."),
        link: { label: en("Key figures"), path: "/impact/key-figures" },
      },
    ],
  },
  laws: {
    heading: en("The laws RSSB runs under"),
    lawIds: ["law-009-2021", "constitution", "organic-law-001-2016", "data-protection-058-2021", "law-45-2010"],
    link: { label: en("All laws and regulations"), path: "/publications/laws" },
  },
  policies: { heading: en("Plans and policies"), lead: en("No public file exists yet for these; RSSB will supply them."), publicationIds: ["strategic-plan-2020-2025", "investment-policy-2020", "anti-fraud-policy-2018", "whistleblowing-policy"] },
  explore: {
    heading: en("Keep exploring"),
    links: [
      { label: en("Leadership and board"), line: en("Who runs RSSB"), path: "/about/leadership" },
      { label: en("Privacy and data protection"), line: en("What RSSB collects and why"), path: "/privacy" },
      { label: en("Contact us"), line: en("4044, 5006 and email"), path: "/contact" },
    ],
  },
};

/* ---------- Privacy (T15): RSSB’s published privacy notice, in short (raw/rssb-rw/privacy-policy.md) ---------- */

export const privacyPage: PrivacyPage = {
  meta: {
    title: { en: "Privacy and data protection", rw: "Politiki y’Ibanga" },
    description: en("What personal data RSSB collects, why, who it is shared with, where it is kept and your rights under Rwanda’s data protection law."),
  },
  hero: {
    title: en("Privacy and data protection"),
    lead: en("RSSB follows Law n° 058/2021 of 13 October 2021 on the protection of personal data and privacy. Here is what it collects, why, and what you can ask for."),
  },
  status: {
    text: en("A short version of the privacy notice RSSB publishes on rssb.rw. RSSB Legal will supply the full text for this site."),
    stamp: stamp("2 Dec 2026", "rssb.rw, Privacy policy", true, "Q-85"),
  },
  sections: [
    {
      id: "who",
      heading: en("Who it covers"),
      items: [
        en("Members of the pension, health insurance, maternity leave and other schemes"),
        en("People who apply for a job or an internship at RSSB"),
        en("RSSB employees and contractors"),
        en("Visitors to this website, RSSB offices and the portals"),
        en("Suppliers and others who work with RSSB"),
      ],
    },
    {
      id: "what",
      heading: en("What RSSB collects"),
      items: [
        en("Who you are: names, parents’ names, date of birth, gender, marital status, national ID, passport and pension numbers"),
        en("How to reach you: phone number, email and home address"),
        en("Your work: your employer, its address and your employment history"),
        en("Bank details, to pay benefits and refunds and to collect contributions"),
        en("Photographs used to register you and check who you are"),
        en("Your dependants, including your children, for the medical scheme and Mutuelle de Santé"),
      ],
    },
    {
      id: "why",
      heading: en("Why"),
      items: [
        en("To register members and their dependants"),
        en("To collect and record contributions"),
        en("To check eligibility, handle claims and pay benefits"),
        en("To answer your questions and send you statements"),
        en("To recruit and manage RSSB staff"),
        en("To protect accounts and prevent fraud"),
      ],
    },
    {
      id: "basis",
      heading: en("On what legal basis"),
      body: en("RSSB uses personal data to carry out the duties Law n° 009/2021 gives it, and to do its work in the public interest as a public institution."),
    },
    {
      id: "shared",
      heading: en("Who it is shared with"),
      body: en("Other public institutions, service providers, consultants and external auditors, and only where the data protection law allows it and it is necessary for the purpose."),
    },
    {
      id: "rights",
      heading: en("Your rights"),
      items: [
        en("See the data RSSB holds about you and get a copy"),
        en("Have wrong or incomplete data corrected"),
        en("Ask for data to be deleted, in some cases"),
        en("Ask RSSB to limit how it uses your data, for example while you dispute it"),
        en("Receive your data in a format another organisation can use"),
        en("Object to some uses of your data"),
      ],
    },
    {
      id: "where",
      heading: en("Where it is kept, and for how long"),
      body: en("Mainly in RSSB’s data centres in Rwanda. Where cloud systems are used, they follow the National Bank of Rwanda’s outsourcing rules and the data protection law. Data is kept only as long as the purposes above and the law require."),
    },
  ],
  contact: { heading: en("Ask the Data Protection Officer"), lead: en("To use any of these rights, or with a question about your data, write to RSSB’s Data Protection Officer."), contactIds: ["email-dpo"] },
  explore: {
    heading: en("Keep exploring"),
    links: [
      { label: en("Governance and trust"), line: en("Who checks RSSB, and how"), path: "/about/governance-and-trust" },
      { label: en("Laws and regulations"), line: en("Including the data protection law"), path: "/publications/laws" },
      { label: en("Contact us"), line: en("4044, 5006 and email"), path: "/contact" },
    ],
  },
};

/* ---------- Careers (T14): careers.md; corrections.md C-18, C-23 ---------- */

export const careersPage: CareersPage = {
  meta: {
    title: { en: "Careers", rw: "Akazi" },
    description: en("Why work at RSSB, what staff get, how hiring works and where vacancies are announced."),
  },
  hero: {
    title: en("Work that protects millions of Rwandans"),
    lead: en("Join the people behind Rwanda’s pensions, health cover and savings: in benefits, finance and investment, and in the Digital Factory that builds RSSB’s portals."),
    image: {
      src: "/images/people/rssb-careers-collage.webp",
      width: 1920,
      height: 758,
      alt: en("RSSB staff at work and at RSSB events"),
    },
    stamp: stamp("2 Dec 2026", "rssb.rw, Careers"),
  },
  why: {
    heading: en("Why work here"),
    items: [
      {
        id: "mission",
        title: en("A mission that reaches most Rwandans"),
        body: en("RSSB’s schemes reach over 90% of Rwanda’s people. The work safeguards members’ well-being and contributes to the country’s development."),
      },
      {
        id: "digital",
        title: en("Build in Rwanda"),
        body: en("The Digital Factory, RSSB’s own product team, built Imisanzu, Ishema, Kwivuza and the EjoHeza platform."),
        link: { label: en("The portals"), path: "/portals" },
      },
      {
        id: "values",
        title: en("Values you can hold us to"),
        body: en("Integrity, collaboration, accountability, respect and excellence"),
        link: { label: en("About RSSB"), path: "/about" },
      },
    ],
  },
  benefits: {
    heading: en("What staff get"),
    items: [
      { id: "medical", title: en("Medical insurance for your family") },
      { id: "pension", title: en("A pension") },
      { id: "leave", title: en("Paid annual leave") },
      { id: "flexible", title: en("A flexible way of working") },
      { id: "advance", title: en("Salary advance") },
      { id: "wellness", title: en("Wellness membership") },
    ],
    stamp: stamp("2 Dec 2026", "rssb.rw, Careers"),
    image: { src: "/images/people/rssb-staff-at-event.webp", width: 1920, height: 1280, alt: en("Two RSSB staff at an RSSB event stand") },
  },
  roles: {
    heading: en("Open roles"),
    emptyTitle: en("No open roles to show"),
    emptyBody: en("RSSB announces vacancies on its careers page on rssb.rw, where you can also sign up for email alerts. This page lists a role only until its closing date."),
    emptyRef: "Q-91",
    link: { label: en("Vacancies on rssb.rw"), path: "https://rssb.rw/career" },
  },
  process: {
    heading: en("How hiring works"),
    steps: [
      { id: "review", title: en("Application review"), body: en("Your application is reviewed against the role") },
      { id: "technical", title: en("Technical interview"), body: en("Where the role calls for one") },
      { id: "interview", title: en("Interviews"), body: en("In person") },
      { id: "offer", title: en("Offer"), body: en("For the successful candidate") },
    ],
    stamp: stamp("2 Dec 2026", "rssb.rw, Careers"),
  },
  video: {
    heading: en("Life at RSSB"),
    video: {
      id: "YocDxtjhjsc",
      title: "RSSB Tigers Anthem",
      titleLang: "en",
      about: en("The anthem of the RSSB Tigers, the staff sports teams"),
      date: "18 May 2026",
      language: en("Song"),
      poster: { src: "/posters/YocDxtjhjsc.webp", width: 1280, height: 720, alt: en("") },
    },
  },
  explore: {
    heading: en("Keep exploring"),
    links: [
      { label: en("About RSSB"), line: en("Mission, values and the law"), path: "/about" },
      { label: en("Leadership and board"), line: en("Who runs RSSB"), path: "/about/leadership" },
      { label: en("Privacy"), line: en("How applicants’ data is handled"), path: "/privacy" },
    ],
  },
};
