import type { ContactPage, HelpPage, Localized, NotFoundPage, ResourcesPageUi, SearchPage } from "@/content/types";
import { articleUi } from "./news";

/*
 * Help centre, contact and search (SITEMAP T12), from rssb-web-research/content/topics/{faq,contact,
 * social-media}.md. The help centre's questions are not written again: each group reuses the answers on
 * a scheme or portal page by id (schemes.ts, portals.ts), which already hold the corrected rules (faq.md:
 * "answers must come from the scheme files"). Branches, opening hours and a complaints route are not
 * published (Q-02): the pages say so and invent none. No scam or fraud notice: the library has none.
 */

const en = (text: string): Localized => ({ en: text });

const popular = [
  { label: { en: "Check my contributions", rw: "Reba imisanzu yawe" }, path: "/services/individuals/check-contributions" },
  { label: { en: "Apply for a pension", rw: "Saba pansiyo iyo ari yo yose" }, path: "/services/individuals/apply-old-age-pension" },
  { label: en("Join and pay for Mutuelle"), path: "/services/individuals/join-and-pay-mutuelle" },
  { label: en("Declare contributions"), path: "/services/employers/declare-contributions" },
  { label: en("Get a clearance certificate"), path: "/services/employers/clearance-certificate" },
];

export const helpPage: HelpPage = {
  meta: {
    title: en("Help centre"),
    description: en("Answers to the questions members, employers and health facilities ask most, by scheme and portal, and the right line to call."),
  },
  hero: {
    title: en("How can we help?"),
    lead: en("Search for a task or a question, find the answer by scheme, or call RSSB free on 4044."),
    searchLabel: en("Search the site"),
    placeholder: en("Scheme, task or question"),
    submit: en("Search"),
    popularLabel: en("People often look for"),
    popular,
  },
  asked: {
    heading: en("Questions people ask most"),
    lead: en("Short answers. Each scheme and portal page has the full list."),
    groups: [
      { id: "pension", name: en("Pension"), path: "/schemes/pension", linkLabel: en("All pension questions"), pictogram: "pension", from: { kind: "scheme", id: "pension", faqIds: ["cost", "age", "change-jobs", "missing"] } },
      { id: "mutuelle", name: en("Mutuelle de Santé"), path: "/schemes/mutuelle", linkLabel: en("All Mutuelle questions"), pictogram: "mutuelle", from: { kind: "scheme", id: "mutuelle", faqIds: ["who", "how-much", "how-pay", "instalments"] } },
      { id: "medical", name: en("Medical scheme (RAMA)"), path: "/schemes/medical", linkLabel: en("All RAMA questions"), pictogram: "medical", from: { kind: "scheme", id: "medical", faqIds: ["cost", "family", "pensioners", "not-verified"] } },
      { id: "maternity", name: en("Maternity leave"), path: "/schemes/maternity-leave", linkLabel: en("All maternity leave questions"), pictogram: "maternity-leave", from: { kind: "scheme", id: "maternity-leave", faqIds: ["eligible", "how-much", "when"] } },
      { id: "work-injury", name: en("Work injury"), path: "/schemes/occupational-hazards", linkLabel: en("All work-injury questions"), pictogram: "occupational-hazards", from: { kind: "scheme", id: "occupational-hazards", faqIds: ["what", "cost", "who-declares"] } },
      { id: "ejoheza", name: en("EjoHeza"), path: "/schemes/ejoheza", linkLabel: en("All EjoHeza questions"), pictogram: "ejoheza", from: { kind: "scheme", id: "ejoheza", faqIds: ["phone", "child", "how-much"] } },
      { id: "imisanzu", name: en("Imisanzu, your account"), path: "/portals/imisanzu", linkLabel: en("All Imisanzu questions"), from: { kind: "portal", id: "imisanzu", faqIds: ["numbers", "phones", "birth"] } },
      { id: "employers", name: en("Ishema, for employers"), path: "/portals/ishema", linkLabel: en("All Ishema questions"), from: { kind: "portal", id: "ishema", faqIds: ["etax", "register", "records"] } },
      { id: "facilities", name: en("Kwivuza, for facilities"), path: "/portals/kwivuza", linkLabel: en("All Kwivuza questions"), from: { kind: "portal", id: "kwivuza", faqIds: ["join", "paid"] } },
    ],
  },
  lines: {
    heading: en("Call the right line"),
    lead: en("Both numbers are free from any phone in Rwanda."),
    items: [
      { id: "rssb", label: en("RSSB, toll-free"), value: en("4044"), href: "tel:4044", note: en("RSSB’s toll-free line: pensions, health cover, maternity leave, work injury and the portals") },
      { id: "ejoheza", label: en("EjoHeza, toll-free"), value: en("5006"), href: "tel:5006", note: en("EjoHeza’s own toll-free line") },
      { id: "email", label: en("In writing"), value: en("info@rssb.rw"), href: "mailto:info@rssb.rw", note: en("General enquiries") },
      { id: "facilities", label: en("Health facilities"), value: en("Kwivuza help centre and guides"), note: en("Support for facilities, including a guide to ePrescription. Its public address is being confirmed"), check: true, ref: "Q-75" },
    ],
  },
  topics: {
    heading: en("Find help by who you are"),
    links: [
      { label: en("For individuals"), line: en("Members, pensioners, savers"), path: "/individuals", pictogram: "individuals" },
      { label: en("For employers"), line: en("Register, declare, pay, claim"), path: "/employers", pictogram: "employers" },
      { label: en("For health facilities"), line: en("Partner, check cover, get paid"), path: "/health-facilities", pictogram: "health-facilities" },
    ],
  },
};

export const contactPage: ContactPage = {
  meta: {
    title: { en: "Contact us", rw: "Twandikire" },
    description: en("Call RSSB free on 4044, or 5006 for EjoHeza. Write to info@rssb.rw, or visit the head office in Kiyovu, Kigali."),
  },
  hero: {
    title: en("Talk to RSSB"),
    lead: en("Call free on 4044, or 5006 for EjoHeza. Write to us, or come to the head office in Kiyovu, Kigali."),
  },
  call: { heading: en("Call free"), contactIds: ["toll-free", "toll-free-ejoheza", "phone-1", "phone-2"], note: en("Opening hours for the lines are not published yet.") },
  write: { heading: en("Write to us"), contactIds: ["email-general", "email-dpo", "email-benefits", "email-investments"] },
  visit: {
    heading: en("Visit us"),
    contactIds: ["head-office", "po-box", "gasabo-service-centre"],
    branches: en("Many RSSB services mention a branch near you, but the list of branches and their opening hours is not published yet. It will be here once RSSB confirms it. Until then, call 4044 to ask where to go."),
    branchesRef: "Q-02",
  },
  complaints: {
    heading: en("Complaints and feedback"),
    body: en("RSSB is confirming a formal route for complaints and feedback, and it will be described here. For now, call 4044 or write to info@rssb.rw and say that you are making a complaint."),
    ref: "Q-02",
  },
  social: { heading: en("Follow RSSB") },
  explore: {
    heading: en("Keep exploring"),
    links: [
      { label: en("Help centre"), line: en("Answers by scheme"), path: "/help" },
      { label: en("Phone and USSD"), line: en("Codes that work on any phone"), path: "/portals/phone-and-ussd" },
      { label: en("Governance and trust"), line: en("Who checks RSSB, and how"), path: "/about/governance-and-trust" },
    ],
  },
};

export const searchPage: SearchPage = {
  meta: { title: en("Search"), description: en("Search every page of rssb.rw: tasks, schemes, portals and more.") },
  hero: { title: en("Search rssb.rw"), searchLabel: en("Search the site"), placeholder: en("Scheme, task or question"), submit: en("Search") },
  groups: [
    { id: "tasks", name: en("Tasks") },
    { id: "schemes", name: en("Schemes") },
    { id: "portals", name: en("Portals") },
    { id: "pages", name: en("Pages") },
  ],
  labels: {
    countOne: en("1 result for “{query}”"),
    countOther: en("{count} results for “{query}”"),
    emptyTitle: en("Nothing found for “{query}”"),
    emptyBody: en("Try another word, such as the name of a scheme or what you want to do. Or call 4044 free."),
    startTitle: en("What are you looking for?"),
    startBody: en("Type a scheme, a task or a question."),
    popularLabel: en("People often look for"),
  },
  popular,
  help: { label: en("Go to the help centre"), path: "/help" },
};

export const notFoundPage: NotFoundPage = {
  title: en("This page doesn’t exist"),
  lead: en("The address may be mistyped, or the page may have moved. Search for what you need, or start from one of these."),
  searchLabel: en("Search the site"),
  placeholder: en("Scheme, task or question"),
  submit: en("Search"),
  popularLabel: en("People often look for"),
  popular,
  home: { label: en("Go to the homepage"), path: "/" },
};

export const resourcesPageUi: ResourcesPageUi = {
  breadcrumbHome: en("Home"),
  breadcrumbAbout: { en: "About", rw: "Ibyerekeye RSSB" },
  breadcrumbNews: en("News"),
  breadcrumbPublications: { en: "Publications", rw: "Inyandiko zatangajwe" },
  breadcrumbHelp: en("Help centre"),
  article: articleUi,
};
