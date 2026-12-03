import "server-only";
import type { SearchEntry, SearchGroup } from "@/content/types";
import * as c from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { builtPaths } from "@/lib/routes";

/**
 * The search index (SITEMAP T12, Search): one entry per built page (title, description, the section it
 * sits in, its path, and a few words people search with), made at build time from the content, in the
 * reader's language with English where a text has no Kinyarwanda. The search page passes it to the client,
 * which searches it without any outside service. Every path in `builtPaths` except the styleguide has an
 * entry; `missingFromIndex` lists any that do not (checked in the T7 verification script).
 */
export async function getSearchIndex(lang: Lang): Promise<SearchEntry[]> {
  const [site, schemes, schemesOverview, portals, portalsOverview, phone, services, servicesOverview, audiences, moments] = await Promise.all([
    c.getSiteSettings(lang),
    c.getSchemes(lang),
    c.getSchemesOverview(lang),
    c.getPortals(lang),
    c.getPortalsOverview(lang),
    c.getPhoneAndUssd(lang),
    c.getServices(lang),
    c.getServicesOverview(lang),
    c.getAudiences(lang),
    c.getLifeMoments(lang),
  ]);
  const [impact, hub, portfolio, howWeInvest, keyFigures, storiesHub, stories, projects] = await Promise.all([
    c.getImpactOverview(lang),
    c.getInvestmentHub(lang),
    c.getPortfolioPage(lang),
    c.getHowWeInvest(lang),
    c.getKeyFiguresPage(lang),
    c.getStoriesHub(lang),
    c.getStories(lang),
    c.getProjects(lang),
  ]);
  const [about, history, leadership, governance, news, newsPage, publications, laws, help, contact, careers, privacy, searchPage] = await Promise.all([
    c.getAboutPage(lang),
    c.getHistoryPage(lang),
    c.getLeadershipPage(lang),
    c.getGovernancePage(lang),
    c.getNews(lang),
    c.getNewsPage(lang),
    c.getPublicationsPage(lang),
    c.getLawsPage(lang),
    c.getHelpPage(lang),
    c.getContactPage(lang),
    c.getCareersPage(lang),
    c.getPrivacyPage(lang),
    c.getSearchPage(lang),
  ]);

  /* Section names, from the menu labels. */
  const menu = (id: string) => site.nav.find((m) => m.id === id)?.label ?? id;
  const entries: SearchEntry[] = [];
  const add = (path: string, title: string, description: string, section: string, group: SearchGroup, keywords = "") =>
    entries.push({ path, title, description, section, group, ...(keywords ? { keywords } : {}) });
  const schemeNames = (ids: string[]) => ids.map((id) => schemes.find((s) => s.id === id)?.name ?? "").join(" ");

  add("/", site.name, site.tagline, site.shortName, "pages", "home rssb");

  /* Schemes. Mutuelle and RAMA are searched by their other names too. */
  const aka: Record<string, string> = {
    mutuelle: "mituweli cbhi community-based health insurance ubwisungane",
    medical: "rama health insurance medical",
    "occupational-hazards": "work injury accident",
    "maternity-leave": "baby mother maternity",
    pension: "retirement retire pansiyo",
    ejoheza: "savings save",
  };
  add("/schemes", schemesOverview.meta.title, schemesOverview.meta.description, menu("schemes"), "schemes", "schemes");
  for (const s of schemes) add(`/schemes/${s.slug}`, s.name, s.page.meta.description || s.outcome, menu("schemes"), "schemes", `${s.summary} ${aka[s.id] ?? ""}`);

  /* Portals. */
  add("/portals", portalsOverview.meta.title, portalsOverview.meta.description, menu("portals"), "portals", "sign in online");
  for (const p of portals) if (p.page) add(`/portals/${p.slug}`, p.name, p.page.meta.description, menu("portals"), "portals", `${p.promise} ${p.audience}`);
  add("/portals/phone-and-ussd", phone.meta.title, phone.meta.description, menu("portals"), "portals", "ussd *506# phone code");

  /* Tasks: every service with a page, and the life moments. */
  add("/services", servicesOverview.meta.title, servicesOverview.meta.description, menu("services"), "tasks", "services tasks");
  for (const s of services) if (s.page) add(`/services/${s.audience}/${s.slug}`, s.title, s.summary, menu("services"), "tasks", `${schemeNames(s.schemeIds)} ${s.page.meta.title}`);
  for (const m of moments) if (m.page) add(`/life/${m.slug}`, m.title, m.page.meta.description, menu("services"), "tasks", m.schemes.join(" "));

  /* Audience hubs. */
  for (const a of audiences) if (a.hub && builtPaths.has(`/${a.slug}`)) add(`/${a.slug}`, a.name, a.hub.meta.description, menu("services"), "pages", a.summary);

  /* Impact. */
  add("/impact", impact.meta.title, impact.meta.description, menu("impact"), "pages");
  add("/impact/investment", hub.meta.title, hub.meta.description, menu("impact"), "pages", "invest investment portfolio");
  add("/impact/investment/portfolio", portfolio.meta.title, portfolio.meta.description, menu("impact"), "pages", "companies");
  add("/impact/investment/how-we-invest", howWeInvest.meta.title, howWeInvest.meta.description, menu("impact"), "pages");
  add("/impact/key-figures", keyFigures.meta.title, keyFigures.meta.description, menu("impact"), "pages", "figures numbers statistics");
  add("/impact/stories", storiesHub.meta.title, storiesHub.meta.description, menu("impact"), "pages", "stories members");
  for (const s of stories) if (s.page) add(`/impact/stories/${s.slug}`, s.page.meta.title, s.page.meta.description, menu("impact"), "pages", `${s.topic} ${s.who}`);
  for (const p of projects) add(`/impact/projects/${p.slug}`, p.meta.title, p.meta.description, menu("impact"), "pages", p.name);

  /* About, resources and help (T7). */
  add("/about", about.meta.title, about.meta.description, menu("about"), "pages", "mission vision values who we are");
  add("/about/history", history.meta.title, history.meta.description, menu("about"), "pages", "history 1962 timeline");
  add("/about/leadership", leadership.meta.title, leadership.meta.description, menu("about"), "pages", "ceo board management directors");
  add("/about/governance-and-trust", governance.meta.title, governance.meta.description, menu("about"), "pages", "audit governance trust complaints fraud");
  add("/careers", careers.meta.title, careers.meta.description, menu("about"), "pages", "jobs vacancies work");
  add("/privacy", privacy.meta.title, privacy.meta.description, menu("about"), "pages", "data protection personal data");
  add("/news", newsPage.meta.title, newsPage.meta.description, menu("resources"), "pages", "news updates");
  for (const n of news) if (n.slug && n.article) add(`/news/${n.slug}`, n.article.meta.title, n.article.meta.description, menu("resources"), "pages", n.title);
  add("/publications", publications.meta.title, publications.meta.description, menu("resources"), "pages", "reports financial statements documents annual report");
  add("/publications/laws", laws.meta.title, laws.meta.description, menu("resources"), "pages", "law laws regulations orders legal");
  add("/help", help.meta.title, help.meta.description, menu("resources"), "pages", "help questions faq answers");
  add("/contact", contact.meta.title, contact.meta.description, menu("resources"), "pages", "contact call phone email address 4044 5006");
  add("/search", searchPage.meta.title, searchPage.meta.description, menu("resources"), "pages");

  return entries;
}

/** Built paths (but the styleguide) that have no index entry: should be none. */
export function missingFromIndex(entries: SearchEntry[]): string[] {
  const indexed = new Set(entries.map((e) => e.path));
  return [...builtPaths].filter((p) => p !== "/styleguide" && !indexed.has(p));
}
