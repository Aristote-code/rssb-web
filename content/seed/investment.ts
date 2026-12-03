import type { Investment, Localized, PortfolioCompany, Series, SeriesPoint, Stamp } from "@/content/types";

/*
 * Investment (T6), from rssb-web-research/content/topics/investment.md and fact-sheet.md (merged
 * 2026-12-02), with news-timeline.md for the dated deals. Every number carries its own date and source;
 * values read by OCR from the scanned financial statements are marked `check` (fact-sheet ⚠). Amounts
 * use "Rwf" (BRIEF §5). Deal prices appear only where the library has a public, sourced figure
 * (BK General Insurance, Rwf 31.7bn); the Inyange and Ruliba prices are not public (Q-27).
 */

const en = (text: string): Localized => ({ en: text });
const stamp = (asAt: string, source: string, check = false, ref?: string, sourceLong?: string): Stamp => ({
  asAt,
  source: en(source),
  ...(sourceLong ? { sourceLong: en(sourceLong) } : {}),
  check,
  ...(ref ? { ref } : {}),
});

/* ---------- Series (fact-sheet.md › Money by year, Return on investment by year, Coverage over time) ---------- */

/** An audited year-end value, read by OCR from the scanned statements: always marked for a check. */
const audited = (id: string, label: string, value: number, display: string, fs: string): SeriesPoint => ({
  id,
  label,
  value,
  display: en(display),
  asAt: `30 Jun ${id}`,
  source: en("audited"),
  sourceLong: en(`Audited financial statements ${fs}, read by OCR: check the digits against the PDF`),
  confidence: "audited",
  check: true,
  ref: "Q-83",
});

const billions = (n: number) => `Rwf ${n.toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 1 : 0, maximumFractionDigits: 1 })} billion`;

/** The audited years, FY2018/19 to FY2023/24, for one column of "Money by year". */
function auditedRun(values: [number, number, number, number, number, number]): SeriesPoint[] {
  const years: [string, string, string][] = [
    ["2019", "FY2018/19", "2019/20"],
    ["2020", "FY2019/20", "2019/20"],
    ["2021", "FY2020/21", "2021/22"],
    ["2022", "FY2021/22", "2021/22"],
    ["2023", "FY2022/23", "2022/23"],
    ["2024", "FY2023/24", "2023/24"],
  ];
  return years.map(([id, label, fs], i) => audited(id, label, values[i], billions(values[i]), fs));
}

const totalAssets: Series = {
  id: "total-assets",
  title: en("Total assets by financial year"),
  summary: en("Total assets grew from Rwf 1,162.6 billion in June 2019 to about Rwf 3.9 trillion in June 2026."),
  categoryLabel: en("Financial year"),
  valueLabel: en("Total assets"),
  unit: "Rwf bn",
  points: [
    ...auditedRun([1162.6, 1406.2, 1535.9, 1776.4, 2059.3, 2482.5]),
    {
      id: "2025",
      label: "FY2024/25",
      value: 3100,
      display: en("About Rwf 3.1 trillion"),
      asAt: "30 Jun 2025",
      source: en("RSSB results, in the press"),
      confidence: "press",
      check: true,
      ref: "Q-83",
    },
    {
      id: "2026",
      label: "FY2025/26",
      value: 3900,
      display: en("Rwf 3.9 trillion"),
      asAt: "30 Jun 2026",
      source: en("RSSB"),
      sourceLong: en("RSSB CEO in IGIHE; rssb.rw"),
      confidence: "official",
      check: false,
    },
  ],
  note: en(
    "Years to 30 June. FY2018/19 to FY2023/24 are audited; FY2024/25 and FY2025/26 are RSSB’s own figures until the audited values are added. The FY2025/26 figure is assets under management.",
  ),
};

const contributions: Series = {
  id: "contributions",
  title: en("Contributions collected by financial year"),
  summary: en("Contributions collected rose from Rwf 181 billion in FY2018/19 to Rwf 515 billion in FY2024/25."),
  categoryLabel: en("Financial year"),
  valueLabel: en("Contributions"),
  unit: "Rwf bn",
  points: [
    ...auditedRun([181.0, 213.0, 247.4, 284.4, 347.6, 388.3]),
    { id: "2025", label: "FY2024/25", value: 515, display: en("Rwf 515 billion"), asAt: "FY2024/25", source: en("KT Press"), confidence: "press", check: true },
  ],
  note: en("FY2025/26 total not yet published. Pension contributions alone were Rwf 457 billion in FY2025/26 (BNR, in the press)."),
};

const benefitsPaid: Series = {
  id: "benefits-paid",
  title: en("Benefits paid to members by financial year"),
  summary: en("Benefits paid to members more than doubled, from Rwf 104 billion in FY2018/19 to Rwf 223 billion in FY2024/25."),
  categoryLabel: en("Financial year"),
  valueLabel: en("Benefits paid"),
  unit: "Rwf bn",
  points: [
    ...auditedRun([104.0, 112.1, 128.1, 143.6, 167.2, 186.4]),
    { id: "2025", label: "FY2024/25", value: 223, display: en("Rwf 223 billion"), asAt: "FY2024/25", source: en("RSSB results, in the press"), confidence: "press", check: true },
  ],
  note: en("Pensions, medical care, maternity leave and work-injury benefits together, in years to 30 June."),
};

const returns: Series = {
  id: "returns",
  title: en("Return on investment by financial year"),
  summary: en("The return was 12.8% in FY2025/26, after 15.06% in FY2024/25 and 1.4% in FY2020/21."),
  categoryLabel: en("Financial year"),
  valueLabel: en("Return"),
  valueFormat: "percent",
  points: [
    {
      id: "2026",
      label: "FY2025/26",
      value: 12.8,
      display: en("12.8%"),
      asAt: "FY2025/26",
      source: en("RSSB"),
      sourceLong: en("RSSB CEO in IGIHE; rssb.rw"),
      confidence: "official",
      check: false,
    },
    {
      id: "2025",
      label: "FY2024/25",
      value: 15.06,
      display: en("15.06%"),
      asAt: "FY2024/25",
      source: en("RSSB CEO in IGIHE"),
      confidence: "press",
      check: true,
      ref: "K-31",
    },
    {
      id: "2024",
      label: "FY2023/24",
      value: 11.08,
      display: en("11.08%"),
      asAt: "FY2023/24",
      source: en("RSSB investment department"),
      confidence: "official",
      check: true,
    },
    { id: "2021", label: "FY2020/21", value: 1.4, display: en("1.4%"), asAt: "FY2020/21", source: en("RSSB CEO, in the press"), confidence: "press", check: true },
    { id: "2019", label: "FY2018/19", value: 5.8, display: en("5.8%"), asAt: "FY2018/19", source: en("Strategic Plan 2020–25"), confidence: "plan", check: false },
  ],
  note: en("Returns for FY2019/20, FY2021/22 and FY2022/23 are not shown here yet. In money, the return was about Rwf 438 billion in FY2025/26 and about Rwf 401 billion in FY2024/25."),
};

const mutuelleCoverage: Series = {
  id: "mutuelle-coverage",
  title: en("Population covered by Mutuelle de Santé"),
  summary: en("Mutuelle de Santé covered about 7% of Rwandans in 2003 and 88.3% in 2024/25."),
  categoryLabel: en("Year"),
  valueLabel: en("Population covered"),
  valueFormat: "percent",
  points: [
    { id: "2003", label: "2003", value: 7, display: en("About 7%"), asAt: "2003", source: en("Strategic Plan 2020–25"), confidence: "plan", check: false },
    { id: "2019", label: "2018/19", value: 77.9, display: en("77.9%"), asAt: "FY2018/19", source: en("Strategic Plan 2020–25"), confidence: "plan", check: false },
    { id: "2020", label: "About 2020", value: 79.6, display: en("79.6%"), asAt: "About 2020", source: en("Strategic Plan 2020–25"), confidence: "plan", check: true },
    {
      id: "2025",
      label: "2024/25",
      value: 88.3,
      display: en("88.3%"),
      asAt: "FY2024/25",
      source: en("RSSB"),
      sourceLong: en("RSSB in The New Times"),
      confidence: "press",
      check: true,
    },
  ],
  note: en("A later figure of 89.06% has not yet been dated."),
};

const ejohezaSavings: Series = {
  id: "ejoheza-savings",
  title: en("Savings held in EjoHeza"),
  summary: en("EjoHeza savings grew from Rwf 0.1 billion in June 2019 to Rwf 48.7 billion in June 2024, and passed Rwf 60 billion by December 2025."),
  categoryLabel: en("Year"),
  valueLabel: en("EjoHeza savings"),
  unit: "Rwf bn",
  points: [
    ...auditedRun([0.1, 4.1, 14.8, 27.7, 38.8, 48.7]),
    {
      id: "2025-12",
      label: "Dec 2025",
      value: 60,
      display: en("Rwf 60 billion+ saved"),
      asAt: "11 Dec 2025",
      source: en("RSSB in The New Times"),
      confidence: "press",
      check: true,
      ref: "K-33",
    },
  ],
  note: en("At 11 Dec 2025, 4.7 million savers were registered and about 4 million were active."),
};

const netReturns: Series = {
  id: "net-investment-returns",
  title: en("Net investment returns by financial year"),
  summary: en("Net investment returns were Rwf 240.1 billion in FY2023/24 and about Rwf 438 billion in FY2025/26."),
  categoryLabel: en("Financial year"),
  valueLabel: en("Net investment returns"),
  unit: "Rwf bn",
  points: [
    ...auditedRun([54.1, 137.8, 19.5, 106.6, 104.9, 240.1]),
    { id: "2025", label: "FY2024/25", value: 401, display: en("About Rwf 401 billion"), asAt: "FY2024/25", source: en("RSSB CEO in IGIHE"), confidence: "press", check: true, ref: "K-31" },
    { id: "2026", label: "FY2025/26", value: 438, display: en("About Rwf 438 billion"), asAt: "FY2025/26", source: en("RSSB"), sourceLong: en("RSSB CEO in IGIHE; rssb.rw"), confidence: "official", check: false },
  ],
};

/* ---------- Portfolio (investment.md › Portfolio (public information only)) ---------- */

const logo = (file: string, width: number, height: number, name: string) => ({ src: `/images/portfolio/${file}`, width, height, alt: en(name) });

/** Named in the portfolio (Notion, rssb.rw), stake not public (Q-20). The sector is a plain description of the business, to confirm with Investment. */
const named = (id: string, name: string, sectorId: string, sector: string, extra: Partial<PortfolioCompany> = {}): PortfolioCompany => ({
  id,
  slug: id,
  name,
  kind: "company",
  sectorId,
  sector: en(sector),
  summary: en("Named in RSSB’s portfolio. The stake is not published."),
  stamp: stamp("Dec 2026", "rssb.rw", true, "Q-20"),
  check: true,
  ref: "Q-20",
  ...extra,
});

const companies: PortfolioCompany[] = [
  {
    id: "inyange",
    slug: "inyange-industries",
    name: "Inyange Industries",
    kind: "company",
    sectorId: "food-manufacturing",
    sector: en("Food and beverages"),
    summary: en("Co-investor since 2014; bought the remaining 60% from Crystal Ventures in August 2026."),
    position: en("100%"),
    since: "2014",
    logo: logo("inyange.webp", 228, 200, "Inyange Industries"),
    stamp: stamp("27 Aug 2026", "The New Times; IGIHE", true, "Q-21"),
    check: true,
    ref: "Q-21",
  },
  {
    id: "ruliba-clays",
    slug: "ruliba-clays",
    name: "Ruliba Clays",
    kind: "company",
    sectorId: "food-manufacturing",
    sector: en("Construction materials"),
    summary: en("Bought the remaining 50% in August 2026. A second plant doubled its capacity."),
    position: en("100%"),
    since: "Aug 2026",
    stamp: stamp("Aug 2026", "The New Times; IGIHE"),
    check: false,
  },
  {
    id: "bk-general-insurance",
    slug: "bk-general-insurance",
    name: "BK General Insurance",
    kind: "company",
    sectorId: "banking-insurance",
    sector: en("Insurance"),
    summary: en("Bought for Rwf 31.7 billion, to be combined with SONARWA General."),
    position: en("100%"),
    since: "1 Sep 2026",
    stamp: stamp("1 Sep 2026", "The New Times"),
    check: false,
  },
  {
    id: "sonarwa",
    slug: "sonarwa",
    name: "SONARWA General and SONARWA Life",
    kind: "company",
    sectorId: "banking-insurance",
    sector: en("Insurance"),
    summary: en("General and life insurance. RSSB is reported as the majority or sole shareholder."),
    position: en("Majority, reported"),
    since: "2017",
    stamp: stamp("2017", "The New Times", true),
    check: true,
  },
  named("bank-of-kigali", "BK Group", "banking-insurance", "Banking", { logo: { src: "/images/portfolio/bank-of-kigali.svg", width: 81, height: 41, alt: en("Bank of Kigali") } }),
  named("kcb", "KCB", "banking-insurance", "Banking"),
  named("tdb", "Trade and Development Bank", "banking-insurance", "Development finance", { logo: logo("tdb.webp", 271, 186, "Trade and Development Bank") }),
  named("bralirwa", "Bralirwa", "food-manufacturing", "Beverages"),
  named("eabl", "EABL", "food-manufacturing", "Beverages"),
  named("cimerwa", "Cimerwa", "food-manufacturing", "Cement"),
  {
    id: "ultimate-developers",
    slug: "ultimate-developers",
    name: "Ultimate Developers Ltd",
    kind: "company",
    sectorId: "real-estate",
    sector: en("Real estate development"),
    summary: en("RSSB’s property developer."),
    position: en("100%"),
    stamp: stamp("2024", "The New Times"),
    check: false,
  },
  {
    id: "vision-city",
    slug: "vision-city",
    name: "Vision City",
    kind: "project",
    sectorId: "real-estate",
    sector: en("Housing"),
    summary: en("Homes in Gacuriro, Kigali: 504 in phase I, about 1,500 in phase II."),
    since: "2018",
    stamp: stamp("Sep 2025", "The New Times"),
    check: false,
  },
  {
    id: "heza-estate",
    slug: "heza-estate",
    name: "Heza Estate",
    kind: "project",
    sectorId: "real-estate",
    sector: en("Housing"),
    summary: en("548 middle-income homes in Batsinda, Kinyinya."),
    since: "2025",
    stamp: stamp("7 May 2026", "KT Press"),
    check: false,
  },
  {
    id: "retail-complexes",
    slug: "retail-complexes",
    name: "Regional retail complexes",
    kind: "project",
    sectorId: "real-estate",
    sector: en("Real estate"),
    summary: en("Shopping complexes in Musanze, Karongi, Nyanza, Rwamagana and Kigali."),
    stamp: stamp("Undated", "beta.rssb.rw", true),
    check: true,
  },
  {
    id: "kigali-convention-centre",
    slug: "kigali-convention-centre",
    name: "Kigali Convention Centre",
    kind: "project",
    sectorId: "hospitality",
    sector: en("Conferences and hospitality"),
    summary: en("Kigali’s domed convention centre, for up to 2,600 guests."),
    position: en("Owner"),
    since: "Jul 2016",
    stamp: stamp("Jul 2016", "rssb.rw"),
    check: false,
  },
  {
    id: "kigali-golf-course",
    slug: "kigali-golf-course",
    name: "Rwanda Ultimate Golf Course",
    kind: "company",
    sectorId: "hospitality",
    sector: en("Golf and hospitality"),
    summary: en("Runs the Kigali Golf Course, designed by Gary Player."),
    position: en("Subsidiary"),
    logo: logo("rugc.webp", 200, 200, "Rwanda Ultimate Golf Course"),
    stamp: stamp("Dec 2026", "rssb.rw"),
    check: false,
  },
  named("akagera-game-lodge", "Akagera Game Lodge", "hospitality", "Tourism"),
  named("mtn-rwanda", "MTN Rwanda", "technology", "Telecoms", { logo: { src: "/images/portfolio/mtn-rwanda.svg", width: 81, height: 40, alt: en("MTN Rwanda") } }),
  named("safaricom", "Safaricom", "technology", "Telecoms", { logo: logo("saf.webp", 600, 600, "Safaricom") }),
  {
    id: "zipline",
    slug: "zipline",
    name: "Zipline",
    kind: "company",
    sectorId: "technology",
    sector: en("Drone logistics"),
    summary: en("Delivers by drone, now in 8+ countries. RSSB’s stake is not public."),
    since: "2016",
    logo: { src: "/images/portfolio/zipline.svg", width: 81, height: 41, alt: en("Zipline") },
    stamp: stamp("Dec 2026", "rssb.rw"),
    check: false,
  },
  {
    id: "katapult",
    slug: "katapult-africa",
    name: "Katapult Africa Seed Fund",
    kind: "fund",
    sectorId: "funds",
    sector: en("Venture capital"),
    summary: en("Seed fund for young companies, co-led with Norfund and SOS Children’s Villages."),
    position: en("Co-lead investor"),
    since: "Nov 2022",
    logo: logo("katapult.webp", 424, 200, "Katapult"),
    stamp: stamp("4 Nov 2022", "rssb.rw"),
    check: false,
  },
  {
    id: "virunga-africa-fund",
    slug: "virunga-africa-fund",
    name: "Virunga Africa Fund I",
    kind: "fund",
    sectorId: "funds",
    sector: en("Private equity"),
    summary: en("A US$250 million fund managed by Admaius, anchored with the Qatar Investment Authority."),
    position: en("Co-anchor"),
    since: "Nov 2021",
    stamp: stamp("2 Nov 2021", "RSSB press release"),
    check: false,
  },
  {
    id: "sme-growth-fund",
    slug: "sme-growth-fund",
    name: "Rwanda SME Growth Fund",
    kind: "fund",
    sectorId: "funds",
    sector: en("Capital for small businesses"),
    summary: en("US$30 million of a US$100 million target, managed by Enko Capital: the region’s first SME fund anchored by a pension fund."),
    position: en("Cornerstone"),
    since: "Apr 2026",
    stamp: stamp("27 Apr 2026", "The New Times", true, "Q-28"),
    check: true,
    ref: "Q-28",
  },
  named("akagera-medicines", "Akagera Medicines", "other", "Medicines", { logo: logo("am.webp", 500, 329, "Akagera Medicines"), ref: "Q-26", stamp: stamp("Dec 2026", "rssb.rw", true, "Q-26") }),
  {
    id: "electric-buses",
    slug: "electric-buses",
    name: "Kigali electric buses",
    kind: "project",
    sectorId: "other",
    sector: en("Transport"),
    summary: en("200+ electric buses and a depot for Kigali, procured with Vivo Energy."),
    position: en("Co-procurer"),
    since: "Jul 2023",
    stamp: stamp("27 Jul 2023", "rssb.rw"),
    check: false,
  },
  named("ufcl", "Ultimate Forests Company", "other", "Forestry", { ref: "Q-29", stamp: stamp("Dec 2026", "rssb.rw", true, "Q-29") }),
  named("horizon-sopyrwa", "Horizon Sopyrwa", "other", "Agro-processing"),
];

export const investment: Investment = {
  // fact-sheet F-08: rssb.rw, undated (likely June 2026, Q-23); the "by destination" split sums to 101% (C-22) and is left out.
  allocation: {
    parts: [
      { id: "fixed-income", label: en("Fixed income"), share: 63, display: "63%", amount: en("Rwf 2.4 trillion"), body: en("Government and company bonds, Treasury bills and cash") },
      { id: "equity", label: en("Equity"), share: 28, display: "28%", amount: en("Rwf 1.09 trillion"), body: en("Shares in companies, across 11 sectors") },
      { id: "real-estate", label: en("Real estate"), share: 9, display: "9%", amount: en("Rwf 351 billion"), body: en("More than 15 properties") },
    ],
    stamp: { asAt: "Undated", source: en("rssb.rw"), check: true, ref: "Q-23" },
    note: en("Shares of assets under management, by asset class."),
  },
  series: [totalAssets, returns, contributions, benefitsPaid, netReturns, mutuelleCoverage, ejohezaSavings],
  sectors: [
    { id: "banking-insurance", name: en("Banking and insurance") },
    { id: "food-manufacturing", name: en("Food, drink and building materials") },
    { id: "real-estate", name: en("Real estate and housing") },
    { id: "hospitality", name: en("Hospitality and tourism") },
    { id: "technology", name: en("Technology and telecoms") },
    { id: "funds", name: en("Funds for growing companies") },
    { id: "other", name: en("Health, transport and forestry") },
  ],
  companies,
  landmarks: [
    {
      id: "kigali-convention-centre",
      title: en("Kigali Convention Centre"),
      body: en("RSSB owns the domed convention centre in the heart of Kigali, one of the long-term investments it holds for members."),
      image: {
        src: "/images/places/kigali-convention-centre-night.webp",
        width: 1920,
        height: 1282,
        alt: en("The Kigali Convention Centre dome lit at night, with fountains in front"),
        credit: en("Photo: IGANZE, CC0"),
      },
      points: [
        { title: en("Opened in July 2016"), body: en("Owned by RSSB since it opened"), stamp: stamp("Jul 2016", "rssb.rw") },
        { title: en("Up to 2,600 guests"), body: en("In its conference and event halls"), stamp: stamp("Dec 2026", "rssb.rw") },
      ],
    },
    {
      id: "vision-city",
      title: en("Vision City"),
      body: en("Homes in Gacuriro, Kigali, built in phases. The first phase was completed and sold out; ground was broken on the second in September 2025."),
      points: [
        { title: en("504 homes"), body: en("Phase I, completed in 2018 and sold out"), stamp: stamp("2018", "The New Times") },
        { title: en("About 1,500 homes"), body: en("Phase II, under way"), stamp: stamp("Sep 2025", "The New Times") },
      ],
    },
    {
      id: "heza-estate",
      title: en("Heza Estate"),
      body: en("Middle-income housing in Batsinda, Kinyinya, unveiled in May 2026 as it neared completion."),
      points: [
        { title: en("548 homes"), body: en("In Batsinda, Kinyinya"), stamp: stamp("7 May 2026", "KT Press") },
        { title: en("Rwf 80–120 million"), body: en("The price of a home"), stamp: stamp("7 May 2026", "KT Press") },
        { title: en("70% booked"), body: en("By September 2025"), stamp: stamp("Sep 2025", "The New Times") },
      ],
    },
    {
      id: "kigali-golf-course",
      title: en("Kigali Golf Course"),
      body: en("Designed by Gary Player and run by Rwanda Ultimate Golf Course, an RSSB subsidiary."),
      points: [],
    },
    {
      id: "electric-buses",
      title: en("Electric buses for Kigali"),
      body: en("With Vivo Energy, RSSB agreed to bring electric buses and a depot to the city."),
      points: [{ title: en("200+ electric buses"), body: en("Agreement signed in July 2023"), stamp: stamp("27 Jul 2023", "rssb.rw") }],
    },
    {
      id: "retail-complexes",
      title: en("Shopping complexes across Rwanda"),
      body: en("Retail complexes in Musanze, Karongi, Nyanza, Rwamagana and Kigali are part of RSSB’s real estate."),
      points: [],
      check: true,
    },
  ],
  deals: [
    {
      id: "sme-fund",
      date: "27 Apr 2026",
      title: en("Anchor of the Rwanda SME Growth Fund"),
      body: en("US$30 million of a US$100 million target, managed by Enko Capital."),
      source: en("The New Times"),
      icon: "wallet-money",
    },
    {
      id: "inyange-ruliba",
      date: "27 Aug 2026",
      title: en("Full ownership of Inyange and Ruliba Clays"),
      body: en("RSSB bought the remaining stakes from Crystal Ventures."),
      source: en("The New Times"),
      icon: "buildings",
      check: true,
      ref: "Q-21",
    },
    {
      id: "bkgi",
      date: "1 Sep 2026",
      title: en("BK General Insurance acquired"),
      body: en("For Rwf 31.7 billion, to be combined with SONARWA General."),
      source: en("The New Times"),
      icon: "shield-tick",
    },
  ],
};
