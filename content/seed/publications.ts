import type { Law, LawsPage, LibraryLabels, Localized, Publication, PublicationsPage, Stamp } from "@/content/types";

/*
 * Publications and laws (SITEMAP T11), from rssb-web-research/content/topics/laws-and-publications.md
 * and raw/documents/archived-rssb-pdfs.md. Every document on rssb.rw/publications sits behind a sign-in
 * (corrections.md C-20, C-31) and the old files 404 (C-35), so no entry links to a file except the World
 * Bank report, which is public. `archived` marks a file the Internet Archive still holds, for RSSB to
 * re-host (Q-83, Q-84). The Prime Minister's Order on the Union of Beekeepers is left out: it is not
 * about RSSB, and whether it was listed on purpose is open (C-25, C-42, Q-80).
 */

const en = (text: string): Localized => ({ en: text });
const stamp = (asAt: string, source: string, check = false, ref?: string): Stamp => ({ asAt, source: en(source), check, ...(ref ? { ref } : {}) });
const rssb = en("RSSB");

type PubInput = Omit<Publication, "title" | "issuer" | "summary" | "schemeIds"> & { title: string; issuer?: Localized; summary?: string; schemeIds?: string[] };
const pub = ({ title, issuer, summary, schemeIds, ...rest }: PubInput): Publication => ({
  title: en(title),
  issuer: issuer ?? rssb,
  schemeIds: schemeIds ?? [],
  ...(summary ? { summary: en(summary) } : {}),
  ...rest,
});

export const publications: Publication[] = [
  /* Financial statements and annual reports (› Financial statements and annual reports). */
  pub({ id: "fs-2024-25", title: "Financial statements 2024/25", kind: "financial-statements", date: "Sep 2026", year: "2026", sortDate: "2026-09", summary: "The year to 30 June 2025: RSSB’s first unqualified audit opinion.", check: true, ref: "Q-83" }),
  pub({ id: "fs-2023-24", title: "Annual report and financial statements 2023/24", kind: "financial-statements", date: "FY2023/24", year: "2024", sortDate: "2024-12", summary: "The year to 30 June 2024, audited by the Office of the Auditor General.", archived: true }),
  pub({ id: "fs-2022-23", title: "Financial statements 2022/23", kind: "financial-statements", date: "FY2022/23", year: "2023", sortDate: "2023-12", archived: true }),
  pub({ id: "fs-2021-22", title: "Financial statements 2021/22", kind: "financial-statements", date: "FY2021/22", year: "2022", sortDate: "2022-12", archived: true }),
  pub({ id: "fs-2020-21", title: "Financial statements 2020/21", kind: "financial-statements", date: "FY2020/21", year: "2021", sortDate: "2021-12", archived: true }),
  pub({ id: "fs-2019-20", title: "Financial statements 2019/20", kind: "financial-statements", date: "FY2019/20", year: "2020", sortDate: "2020-12", archived: true }),
  pub({ id: "ar-2018-19", title: "Annual report and financial statements 2018/19", kind: "annual-report", date: "FY2018/19", year: "2019", sortDate: "2019-12", summary: "The last narrative annual report so far.", archived: true }),
  pub({ id: "ar-2017-18", title: "Annual report and financial statements 2017/18", kind: "annual-report", date: "FY2017/18", year: "2018", sortDate: "2018-12", archived: true }),
  pub({ id: "ar-2016-17", title: "Annual report and financial statements 2016/17", kind: "annual-report", date: "FY2016/17", year: "2017", sortDate: "2017-12", archived: true }),
  pub({ id: "ar-2015-16", title: "Annual report and financial statements 2015/16", kind: "annual-report", date: "FY2015/16", year: "2016", sortDate: "2016-12", archived: true }),
  pub({ id: "ar-2014-15", title: "Annual report 2014/15", kind: "annual-report", date: "FY2014/15", year: "2015", sortDate: "2015-12", archived: true }),
  pub({ id: "ar-2013-14", title: "Annual report 2013/14", kind: "annual-report", date: "FY2013/14", year: "2014", sortDate: "2014-12", archived: true }),
  pub({ id: "ar-2012-13", title: "Annual report 2012/13", kind: "annual-report", date: "FY2012/13", year: "2013", sortDate: "2013-12", archived: true }),

  /* Strategy and policy (› Strategy and policy). */
  pub({ id: "strategic-plan-2020-2025", title: "Strategic Plan 2020–2025", kind: "strategy", date: "2020", year: "2020", sortDate: "2020-07", summary: "“Members first, data-driven, high-performing”: the plan behind RSSB’s autonomy and its move online.", archived: true }),
  pub({ id: "strategic-plan-2015-2020", title: "Strategic Plan 2015–2020", kind: "strategy", date: "2015", year: "2015", sortDate: "2015-07", archived: true }),
  pub({ id: "action-plan-2021-22", title: "Action plan 2021–22", kind: "strategy", date: "2021", year: "2021", sortDate: "2021-07", archived: true }),
  pub({ id: "action-plan-2020-21", title: "Action plan 2020–21", kind: "strategy", date: "2020", year: "2020", sortDate: "2020-07-02", archived: true }),
  pub({ id: "action-plan-2019-20", title: "Action plan 2019–20", kind: "strategy", date: "2019", year: "2019", sortDate: "2019-07", archived: true }),
  pub({ id: "investment-policy-2020", title: "Investment Policy Statement, pension scheme", kind: "policy", date: "12 Apr 2020", year: "2020", sortDate: "2020-04-12", schemeIds: ["pension"], summary: "How the pension scheme’s money may be invested: target shares by asset class, and no hedge funds.", archived: true }),
  pub({ id: "investment-policy-medical", title: "Investment Policy Statement, medical scheme", kind: "policy", date: "Undated", year: "undated", sortDate: "2020-04", schemeIds: ["medical"], archived: true }),
  pub({ id: "anti-fraud-policy-2018", title: "Anti-fraud policy", kind: "policy", date: "Apr 2018", year: "2018", sortDate: "2018-04" }),
  pub({ id: "whistleblowing-policy", title: "Whistleblowing and whistleblower protection policy", kind: "policy", date: "Undated", year: "undated", sortDate: "2018-01" }),

  /* Guides, FAQs and forms (› Guides, FAQs and forms). */
  pub({ id: "service-booklet-en", title: "RSSB Service Delivery Booklet", kind: "guide", date: "Sep 2024", year: "2024", sortDate: "2024-09", languages: "EN" }),
  pub({ id: "service-booklet-rw", title: "Igitabo Gikubiyemo Serivisi Zihabwa Abatugana", kind: "guide", date: "Apr 2026", year: "2026", sortDate: "2026-04", languages: "RW", summary: "The service booklet in Kinyarwanda, first published Sep 2024." }),
  pub({ id: "service-standards", title: "Service Delivery Standards Booklet", kind: "guide", date: "Jun 2024", year: "2024", sortDate: "2024-06" }),
  pub({ id: "pension-reform-faqs", title: "Pension reform: frequently asked questions", kind: "guide", date: "Nov 2024", year: "2024", sortDate: "2024-11", schemeIds: ["pension"], languages: "EN · RW · FR", summary: "Why the contribution rises to 20% by 2030, and what it means for you." }),
  pub({ id: "medicines-list", title: "Reimbursable medicines list", kind: "guide", date: "Jun 2024", year: "2024", sortDate: "2024-06-02", schemeIds: ["medical"], check: true, ref: "Q-43" }),
  pub({ id: "cbhi-identification", title: "Mutuelle de Santé: member identification requirements", kind: "guide", date: "Jul 2024", year: "2024", sortDate: "2024-07", schemeIds: ["mutuelle"] }),
  pub({ id: "cbhi-ct-mri", title: "Mutuelle de Santé: added CT and MRI facilities", kind: "notice", date: "Mar 2024", year: "2024", sortDate: "2024-03", schemeIds: ["mutuelle"] }),
  pub({ id: "learn-cbhi", title: "Learn the Mutuelle de Santé scheme", kind: "guide", date: "Undated", year: "undated", sortDate: "2024-01", schemeIds: ["mutuelle"] }),
  pub({ id: "learn-ejoheza", title: "Learn the EjoHeza scheme", kind: "guide", date: "Undated", year: "undated", sortDate: "2024-01-02", schemeIds: ["ejoheza"] }),
  pub({ id: "ejoheza-leaflet", title: "EjoHeza leaflet", kind: "guide", date: "Undated", year: "undated", sortDate: "2021-01", schemeIds: ["ejoheza"], archived: true }),
  pub({ id: "diaspora-guide", title: "Registration guide for Rwandans abroad", kind: "guide", date: "Undated", year: "undated", sortDate: "2021-01-02", schemeIds: ["pension"], archived: true }),
  pub({ id: "new-employers", title: "Key information for new employers", kind: "guide", date: "Undated", year: "undated", sortDate: "2021-01-03", archived: true }),
  pub({ id: "voluntary-form", title: "Voluntary pension membership: application form", kind: "form", date: "Undated", year: "undated", sortDate: "2022-01", schemeIds: ["pension"] }),
  pub({ id: "voluntary-ceiling-form", title: "Voluntary pension: change your contribution amount", kind: "form", date: "Feb 2022", year: "2022", sortDate: "2022-02", schemeIds: ["pension"] }),

  /* Announcements (› Announcements and press releases). */
  pub({ id: "notice-pension-oh", title: "Pension and occupational hazards are declared and paid separately", kind: "notice", date: "Nov 2026", year: "2026", sortDate: "2026-11", schemeIds: ["pension", "occupational-hazards"] }),
  pub({ id: "notice-partners-2026", title: "Call for health facilities to partner with the medical scheme", kind: "notice", date: "Oct 2026", year: "2026", sortDate: "2026-10", schemeIds: ["medical"] }),
  pub({ id: "notice-partners-2025", title: "Health facility partnership: applications now open all year", kind: "notice", date: "Jul 2025", year: "2025", sortDate: "2025-07", schemeIds: ["medical"] }),
  pub({ id: "notice-life-certificate", title: "Reminder to pensioners: the yearly life certificate", kind: "notice", date: "3 Jan 2025", year: "2025", sortDate: "2025-01-03", schemeIds: ["pension"], languages: "RW" }),
  pub({ id: "notice-maternity-2024", title: "Maternity leave is extended", kind: "notice", date: "Aug 2024", year: "2024", sortDate: "2024-08", schemeIds: ["maternity-leave"], languages: "RW" }),

  /* About RSSB, by others (› External publications about RSSB). */
  pub({
    id: "world-bank-ejoheza",
    title: "The Promise of Ejo Heza: A Brighter Future for All Rwandans",
    issuer: en("World Bank"),
    kind: "external",
    date: "2023",
    year: "2023",
    sortDate: "2023-06",
    schemeIds: ["ejoheza"],
    summary: "How a voluntary savings scheme reached people outside salaried work, and what could raise savings further.",
    url: "https://documents1.worldbank.org/curated/en/099033123085036654/pdf/P1765760d02a820c109c3a076b3730e68cb.pdf",
  }),
];

/* ---------- Laws, orders and regulations (› Legal library) ---------- */

type LawInput = Omit<Law, "title" | "governs" | "statusNote"> & { title: string; governs: string; statusNote?: string };
const law = ({ title, governs, statusNote, ...rest }: LawInput): Law => ({ title: en(title), governs: en(governs), ...(statusNote ? { statusNote: en(statusNote) } : {}), ...rest });

export const laws: Law[] = [
  law({ id: "constitution", title: "Constitution of the Republic of Rwanda, 2003, revised in 2015", kind: "constitution", date: "24 Dec 2015", year: "2015", sortDate: "2015-12-24", gazette: "O.G. of 24/12/2015", governs: "The right to social security.", status: "in-force", schemeIds: [] }),
  law({ id: "law-009-2021", title: "Law n° 009/2021 establishing RSSB", kind: "law", date: "16 Feb 2021", year: "2021", sortDate: "2021-02-16", gazette: "O.G. Special of 17/02/2021", governs: "RSSB’s mission, organs and board, its autonomy, and supervision by MINECOFIN.", status: "in-force", schemeIds: [] }),
  law({ id: "law-45-2010", title: "Law n° 45/2010 establishing RSSB, amended by Law 04/2015", kind: "law", date: "14 Dec 2010", year: "2010", sortDate: "2010-12-14", governs: "The founding law: merged the Social Security Fund of Rwanda and RAMA.", status: "repealed", statusNote: "Repealed by Law n° 009/2021, Art. 38", schemeIds: [] }),
  law({ id: "law-04-2015", title: "Law n° 04/2015 amending Law n° 45/2010", kind: "law", date: "11 Mar 2015", year: "2015", sortDate: "2015-03-11", governs: "Gave RSSB the Mutuelle de Santé mandate.", status: "repealed", statusNote: "Repealed with Law n° 45/2010", schemeIds: ["mutuelle"] }),
  law({ id: "decree-1974", title: "Decree-law on the organisation of social security", kind: "decree-law", date: "22 Aug 1974", year: "1974", sortDate: "1974-08-22", governs: "The original pension and occupational hazards system.", status: "amended", statusNote: "Amended by Law n° 06/2003, and for pensions by Law n° 05/2015", schemeIds: ["pension", "occupational-hazards"] }),
  law({ id: "law-06-2003", title: "Law n° 06/2003 modifying the 1974 decree-law", kind: "law", date: "2003", year: "2003", sortDate: "2003-01", governs: "Pension and occupational hazards rules.", status: "amended", statusNote: "Partly superseded; the base for occupational hazards is being confirmed", schemeIds: ["occupational-hazards"], check: true, ref: "Q-56" }),
  law({ id: "law-24-2001", title: "Law n° 24/2001 on the medical scheme (RAMA), modified by Law n° 29/2002", kind: "law", date: "27 Apr 2001", year: "2001", sortDate: "2001-04-27", gazette: "O.G. n° 13 of 01/07/2001", governs: "The medical scheme: 15% of salary (7.5% + 7.5%) and a 15% co-payment.", status: "in-force", schemeIds: ["medical"], check: true, ref: "Q-42" }),
  law({ id: "policy-2009", title: "National Social Security Policy", kind: "policy", date: "Feb 2009", year: "2009", sortDate: "2009-02", governs: "The policy basis for one social security board.", status: "historic", schemeIds: [] }),
  law({ id: "law-03-2015", title: "Law n° 03/2015 on community-based health insurance (Mutuelle de Santé)", kind: "law", date: "2 Mar 2015", year: "2015", sortDate: "2015-03-02", gazette: "O.G. n° 15 of 13/04/2015", governs: "Household membership, contributions and penalties.", status: "in-force", schemeIds: ["mutuelle"] }),
  law({ id: "law-05-2015", title: "Law n° 05/2015 governing pension schemes", kind: "law", date: "30 Mar 2015", year: "2015", sortDate: "2015-03-30", governs: "Pension rules: age, benefits, survivors, invalidity and voluntary membership.", status: "in-force", schemeIds: ["pension"], check: true, ref: "Q-30" }),
  law({ id: "order-009-01", title: "Presidential Order n° 009/01 on the pension contribution rate", kind: "presidential-order", date: "10 May 2016", year: "2016", sortDate: "2016-05-10", governs: "The old rate: 3% + 3%.", status: "repealed", schemeIds: ["pension"] }),
  law({ id: "order-086-01", title: "Presidential Order n° 086/01 on the pension contribution rate", kind: "presidential-order", date: "12 Dec 2024", year: "2024", sortDate: "2024-12-12", gazette: "O.G. Special of 13/12/2024", governs: "12% in 2025, rising two points a year from 2027 to 20% in 2030.", status: "in-force", schemeIds: ["pension"] }),
  law({ id: "mo-pension-registration", title: "Ministerial orders on registration in the pension scheme and on paying pension benefits", kind: "ministerial-order", date: "5 May 2016", year: "2016", sortDate: "2016-05-05", gazette: "O.G. Special of 05/05/2016", governs: "How to register, and how benefits are paid.", status: "check", schemeIds: ["pension"], check: true }),
  law({ id: "mo-compensation", title: "Ministerial order on compensation benefits in the pension scheme", kind: "ministerial-order", date: "2 May 2016", year: "2016", sortDate: "2016-05-02", gazette: "O.G. of 02/05/2016", governs: "Lump sums and refunds.", status: "check", schemeIds: ["pension"], check: true, ref: "Q-32" }),
  law({ id: "law-003-2016", title: "Law n° 003/2016 on maternity leave benefits", kind: "law", date: "30 Mar 2016", year: "2016", sortDate: "2016-03-30", governs: "The maternity leave scheme and its 0.6% contribution.", status: "amended", statusNote: "Amended by Law n° 049/2024", schemeIds: ["maternity-leave"] }),
  law({ id: "law-049-2024", title: "Law n° 049/2024 amending Law n° 003/2016", kind: "law", date: "4 Jun 2024", year: "2024", sortDate: "2024-06-04", gazette: "O.G. Special of 11/06/2024", governs: "14 weeks of leave, 8 paid back by RSSB; premature birth, stillbirth and the mother’s death.", status: "in-force", schemeIds: ["maternity-leave"] }),
  law({ id: "law-29-2017", title: "Law n° 29/2017 establishing the long-term savings scheme (EjoHeza)", kind: "law", date: "29 Jun 2017", year: "2017", sortDate: "2017-06-29", governs: "How EjoHeza is organised, who can join and what it pays.", status: "in-force", statusNote: "An amendment was approved by Cabinet on 28 Jan 2026", schemeIds: ["ejoheza"], check: true, ref: "Q-62" }),
  law({ id: "ejoheza-orders", title: "Orders on EjoHeza: its administrator, benefits and incentives", kind: "pm-order", date: "Undated", year: "undated", sortDate: "2018-01", governs: "Who administers EjoHeza, the 25% bonus, withdrawals and insurance.", status: "check", schemeIds: ["ejoheza"], check: true, ref: "Q-63" }),
  law({ id: "mo-health-safety", title: "Ministerial order on health and safety at work", kind: "ministerial-order", date: "2 Feb 2015", year: "2015", sortDate: "2015-02-02", gazette: "O.G. n° 05 of 02/02/2015", governs: "Employers’ duties for safety at work.", status: "check", schemeIds: ["occupational-hazards"], check: true }),
  law({ id: "mo-ohs-committees", title: "Ministerial order on occupational health and safety committees", kind: "ministerial-order", date: "25 May 2012", year: "2012", sortDate: "2012-05-25", gazette: "J.O. of 25/05/2012", governs: "Safety committees at work.", status: "check", schemeIds: ["occupational-hazards"], check: true }),
  law({ id: "mo-service-package", title: "Ministerial order on medical services by facility level", kind: "ministerial-order", date: "8 Feb 2016", year: "2016", sortDate: "2016-02-08", gazette: "O.G. n° 06 of 08/02/2016", governs: "Which services each level of health facility provides.", status: "check", schemeIds: ["medical", "mutuelle"], check: true, ref: "Q-82" }),
  law({ id: "pm-order-034-01", title: "Prime Minister’s Order n° 034/01 on Mutuelle de Santé subsidies", kind: "pm-order", date: "13 Feb 2020", year: "2020", sortDate: "2020-02-13", gazette: "O.G. Special of 13/02/2020", governs: "Government funding of Mutuelle: Rwf 6 billion a year plus Rwf 3,000 for each person in category 1.", status: "check", statusNote: "To be checked against the 2026 reform", schemeIds: ["mutuelle"], check: true }),
  law({ id: "pm-order-cbhi-2026", title: "Prime Minister’s Order on Mutuelle de Santé contributions", kind: "pm-order", date: "16 Feb 2026", year: "2026", sortDate: "2026-02-16", governs: "New income categories from July 2026.", status: "in-force", statusNote: "Text not yet found", schemeIds: ["mutuelle"], check: true, ref: "Q-45" }),
  law({ id: "law-27-2016", title: "Law n° 27/2016 on matrimonial regimes, donations and successions", kind: "law", date: "1 Aug 2016", year: "2016", sortDate: "2016-08-01", gazette: "J.O. of 01/08/2016", governs: "Who inherits benefits: survivors’ pensions and EjoHeza heirs.", status: "in-force", schemeIds: ["pension", "ejoheza"] }),
  law({ id: "organic-law-001-2016", title: "Organic Law n° 001/2016/OL on the governance of public institutions", kind: "law", date: "2016", year: "2016", sortDate: "2016-01", governs: "How public institutions, RSSB among them, are governed.", status: "check", schemeIds: [], check: true, ref: "Q-82" }),
  law({ id: "public-service-statute", title: "General statute for the public service", kind: "law", date: "8 Oct 2020", year: "2020", sortDate: "2020-10-08", gazette: "O.G. Special of 08/10/2020", governs: "Public servants’ entitlements.", status: "in-force", schemeIds: [] }),
  law({ id: "data-protection-058-2021", title: "Law n° 058/2021 on the protection of personal data and privacy", kind: "law", date: "13 Oct 2021", year: "2021", sortDate: "2021-10-13", governs: "Personal data. RSSB is a certified data controller.", status: "in-force", schemeIds: [] }),
];

const labels = (extra: Partial<Record<keyof LibraryLabels, Localized>> = {}): LibraryLabels => ({
  filter: en("Filter the library"),
  type: en("Type"),
  year: en("Year"),
  scheme: en("Scheme"),
  status: en("Status"),
  countOne: en("1 document"),
  countOther: en("{count} documents"),
  clearAll: en("Clear filters"),
  empty: en("No documents match these filters."),
  noFile: en("File to be supplied by RSSB"),
  noFiles: en("Files to be supplied by RSSB"),
  archived: en("An archived copy exists"),
  allSchemes: en("All of RSSB"),
  undated: en("Undated"),
  open: en("Open the PDF"),
  ...extra,
});

export const publicationsPage: PublicationsPage = {
  meta: {
    title: { en: "Publications", rw: "Inyandiko zatangajwe" },
    description: en("RSSB’s financial statements, annual reports, plans, policies, guides and notices, by type, year and scheme."),
  },
  hero: {
    title: en("Reports, plans and guides"),
    lead: en("What RSSB publishes, in one list: financial statements and annual reports, plans and policies, guides, forms and notices."),
  },
  count: { text: en("{count} documents listed"), stamp: stamp("2 Dec 2026", "rssb.rw publications and the Internet Archive") },
  featured: {
    heading: en("Latest"),
    publicationId: "fs-2024-25",
    body: en("The accounts for the year to 30 June 2025, the first to receive an unqualified opinion from the Auditor General. RSSB published them in September 2026."),
    link: { label: en("Read the news"), path: "/news/financial-statements-2024-25" },
  },
  library: { heading: en("The library") },
  kinds: [
    { id: "financial-statements", name: en("Financial statements") },
    { id: "annual-report", name: en("Annual reports") },
    { id: "strategy", name: en("Plans") },
    { id: "policy", name: en("Policies") },
    { id: "guide", name: en("Guides") },
    { id: "form", name: en("Forms") },
    { id: "notice", name: en("Notices") },
    { id: "external", name: en("About RSSB, by others") },
  ],
  labels: labels(),
  hosting: {
    text: en("RSSB’s documents are being moved to this site. Until each file arrives, its entry says so; none of the links on the old site work without a sign-in."),
    ref: "Q-83",
  },
  explore: {
    heading: en("Keep exploring"),
    links: [
      { label: en("Laws and regulations"), line: en("The laws behind each scheme"), path: "/publications/laws" },
      { label: en("Key figures"), line: en("Dated figures with sources"), path: "/impact/key-figures" },
      { label: en("News and updates"), line: en("What has changed, newest first"), path: "/news" },
    ],
  },
};

export const lawsPage: LawsPage = {
  meta: {
    title: en("Laws and regulations"),
    description: en("The laws, orders and policies RSSB and its six schemes run under: what each governs, where it stands and which scheme page uses it."),
  },
  hero: {
    title: en("The laws behind each scheme"),
    lead: en("Every law and order RSSB runs under: what it governs, whether it is in force, and the scheme it belongs to."),
  },
  count: { text: en("{count} laws, orders and policies"), stamp: stamp("2 Dec 2026", "Official Gazette, rssb.rw publications") },
  library: { heading: en("All laws and orders") },
  kinds: [
    { id: "constitution", name: en("Constitution") },
    { id: "law", name: en("Laws") },
    { id: "decree-law", name: en("Decree-laws") },
    { id: "presidential-order", name: en("Presidential orders") },
    { id: "pm-order", name: en("Prime Minister’s orders") },
    { id: "ministerial-order", name: en("Ministerial orders") },
    { id: "policy", name: en("Policies") },
  ],
  statuses: [
    { id: "in-force", name: en("In force") },
    { id: "amended", name: en("Amended") },
    { id: "repealed", name: en("Repealed") },
    { id: "historic", name: en("Historic") },
    { id: "check", name: en("Being confirmed") },
  ],
  labels: { ...labels({ countOne: en("1 law or order"), countOther: en("{count} laws and orders"), empty: en("No laws match these filters.") }), governs: en("Governs"), usedOn: en("Used on") },
  bySchemes: { heading: en("By scheme"), lead: en("Each scheme page lists the laws behind it.") },
  explore: {
    heading: en("Keep exploring"),
    links: [
      { label: en("Publications"), line: en("Reports, plans and guides"), path: "/publications" },
      { label: en("Governance and trust"), line: en("Who checks RSSB, and how"), path: "/about/governance-and-trust" },
      { label: en("The six schemes"), line: en("What each one gives you"), path: "/schemes" },
    ],
  },
};
