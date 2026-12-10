/**
 * The one content layer. Pages call these getters and never read the seed or Sanity themselves.
 * Without NEXT_PUBLIC_SANITY_PROJECT_ID every getter returns the seed in content/seed/; with it, the
 * same shapes come from Sanity (schemas in sanity/schemas/ mirror content/types.ts). Every getter
 * is async and language-aware: Localized text comes back as a plain string for `lang`, falling back
 * to English.
 */
import "server-only";
import type {
  AboutPage,
  CareersPage,
  ContactPage,
  GovernancePage,
  HelpPage,
  HistoryPage,
  Law,
  LawsPage,
  LeadershipPage,
  NewsPage,
  NotFoundPage,
  PrivacyPage,
  PublicationsPage,
  ResourcesPageUi,
  SearchPage,
  TimelineEntry,
  Audience,
  HowWeInvestPage,
  ImpactOverview,
  ImpactPageUi,
  InvestmentHub,
  KeyFiguresPage,
  PortfolioPage,
  Project,
  StoriesHub,
  AudiencePageUi,
  CeoMessage,
  Figure,
  Homepage,
  Investment,
  Leader,
  LifeMoment,
  NewsItem,
  PhoneAndUssdPage,
  Portal,
  PortalPageUi,
  PortalsOverview,
  ProductScreen,
  Publication,
  Resolved,
  Scheme,
  SchemeGroupInfo,
  SchemePageUi,
  SchemesOverview,
  Service,
  ServicePageUi,
  ServicesOverview,
  SiteSettings,
  Story,
} from "@/content/types";
import * as seed from "@/content/seed";
import { langCodes, type Lang, type Localized } from "@/lib/i18n";
import { getSanityClient } from "@/sanity/client";

function isLocalized(value: unknown): value is Localized {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const keys = Object.keys(value).filter((k) => !k.startsWith("_"));
  return typeof (value as { en?: unknown }).en === "string" && keys.every((k) => (langCodes as string[]).includes(k));
}

/** Resolves every Localized value in `value` to its text in `lang` (English when missing). */
export function resolve<T>(value: T, lang: Lang): Resolved<T> {
  if (isLocalized(value)) {
    const text = (value as Record<string, string | undefined>)[lang];
    return (text || value.en) as Resolved<T>;
  }
  if (Array.isArray(value)) return value.map((v) => resolve(v, lang)) as Resolved<T>;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) if (!k.startsWith("_")) out[k] = resolve(v, lang);
    return out as Resolved<T>;
  }
  return value as Resolved<T>;
}

/** Reads from Sanity when it is set up, else from the seed. */
async function load<T>(query: string, fallback: T): Promise<T> {
  const client = getSanityClient();
  if (!client) return fallback;
  const data = await client.fetch<T | null>(query);
  return data ?? fallback;
}

export async function getSiteSettings(lang: Lang): Promise<Resolved<SiteSettings>> {
  return resolve(await load(`*[_type == "siteSettings"][0]`, seed.siteSettings), lang);
}

export async function getHomepage(lang: Lang): Promise<Resolved<Homepage>> {
  return resolve(await load(`*[_type == "homepage"][0]`, seed.homepage), lang);
}

/** All figures, or the ones named by `ids`, in that order. */
export async function getFigures(lang: Lang, ids?: string[]): Promise<Resolved<Figure>[]> {
  const all = resolve(await load<Figure[]>(`*[_type == "figure"] | order(id asc)`, seed.figures), lang);
  if (!ids) return all;
  return ids.map((id) => all.find((f) => f.id === id)).filter((f): f is Resolved<Figure> => Boolean(f));
}

export async function getFigure(lang: Lang, id: string): Promise<Resolved<Figure> | undefined> {
  return (await getFigures(lang, [id]))[0];
}

export async function getSchemes(lang: Lang): Promise<Resolved<Scheme>[]> {
  return resolve(await load<Scheme[]>(`*[_type == "scheme"]`, seed.schemes), lang);
}

export async function getScheme(lang: Lang, slug: string): Promise<Resolved<Scheme> | undefined> {
  return (await getSchemes(lang)).find((s) => s.slug === slug);
}

export async function getSchemesOverview(lang: Lang): Promise<Resolved<SchemesOverview>> {
  return resolve(await load(`*[_type == "schemesOverview"][0]`, seed.schemesOverview), lang);
}

export async function getSchemePageUi(lang: Lang): Promise<Resolved<SchemePageUi>> {
  return resolve(await load(`*[_type == "schemePageUi"][0]`, seed.schemePageUi), lang);
}

export async function getPortals(lang: Lang): Promise<Resolved<Portal>[]> {
  return resolve(await load<Portal[]>(`*[_type == "portal"]`, seed.portals), lang);
}

export async function getPortal(lang: Lang, slug: string): Promise<Resolved<Portal> | undefined> {
  return (await getPortals(lang)).find((p) => p.slug === slug);
}

/** A portal's product screen found by its file, wherever the portal's page shows it (a scheme's how-to canvas, a service's head). */
export async function findPortalScreen(lang: Lang, portalId: string, src: string): Promise<Resolved<ProductScreen> | undefined> {
  const portal = (await getPortals(lang)).find((p) => p.id === portalId);
  if (!portal) return undefined;
  let found: Resolved<ProductScreen> | undefined;
  const walk = (value: unknown) => {
    if (found || !value || typeof value !== "object") return;
    const v = value as Record<string, unknown>;
    if ((v.frame === "browser" || v.frame === "phone") && (v.image as { src?: string } | undefined)?.src === src) {
      found = v as unknown as Resolved<ProductScreen>;
      return;
    }
    Object.values(v).forEach(walk);
  };
  walk(portal);
  return found;
}

export async function getPortalsOverview(lang: Lang): Promise<Resolved<PortalsOverview>> {
  return resolve(await load(`*[_type == "portalsOverview"][0]`, seed.portalsOverview), lang);
}

export async function getPhoneAndUssd(lang: Lang): Promise<Resolved<PhoneAndUssdPage>> {
  return resolve(await load(`*[_type == "phoneAndUssd"][0]`, seed.phoneAndUssd), lang);
}

export async function getPortalPageUi(lang: Lang): Promise<Resolved<PortalPageUi>> {
  return resolve(await load(`*[_type == "portalPageUi"][0]`, seed.portalPageUi), lang);
}

export async function getAudiences(lang: Lang): Promise<Resolved<Audience>[]> {
  return resolve(await load<Audience[]>(`*[_type == "audience"]`, seed.audiences), lang);
}

export async function getAudience(lang: Lang, slug: string): Promise<Resolved<Audience> | undefined> {
  return (await getAudiences(lang)).find((a) => a.slug === slug);
}

export async function getAudiencePageUi(lang: Lang): Promise<Resolved<AudiencePageUi>> {
  return resolve(await load(`*[_type == "audiencePageUi"][0]`, seed.audiencePageUi), lang);
}

export async function getServices(lang: Lang): Promise<Resolved<Service>[]> {
  return resolve(await load<Service[]>(`*[_type == "service"]`, seed.services), lang);
}

/** One task by its audience and slug (two audiences can share a slug: "declare-a-work-accident"). */
export async function getService(lang: Lang, audience: string, slug: string): Promise<Resolved<Service> | undefined> {
  return (await getServices(lang)).find((s) => s.audience === audience && s.slug === slug);
}

export async function getServicesOverview(lang: Lang): Promise<Resolved<ServicesOverview>> {
  return resolve(await load(`*[_type == "servicesOverview"][0]`, seed.servicesOverview), lang);
}

export async function getServicePageUi(lang: Lang): Promise<Resolved<ServicePageUi>> {
  return resolve(await load(`*[_type == "servicePageUi"][0]`, seed.servicePageUi), lang);
}

/** Stories, newest first (by sortDate). */
export async function getStories(lang: Lang): Promise<Resolved<Story>[]> {
  const items = resolve(await load<Story[]>(`*[_type == "story"] | order(sortDate desc)`, seed.stories), lang);
  return [...items].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
}

export async function getStory(lang: Lang, slug: string): Promise<Resolved<Story> | undefined> {
  return (await getStories(lang)).find((s) => s.slug === slug);
}

/** News, newest first (by sortDate). */
export async function getNews(lang: Lang): Promise<Resolved<NewsItem>[]> {
  const items = resolve(await load<NewsItem[]>(`*[_type == "newsItem"] | order(sortDate desc)`, seed.news), lang);
  return [...items].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
}

export async function getSchemeGroups(lang: Lang): Promise<Resolved<SchemeGroupInfo>[]> {
  return resolve(await load<SchemeGroupInfo[]>(`*[_type == "schemeGroup"]`, seed.schemeGroups), lang);
}

export async function getLifeMoments(lang: Lang): Promise<Resolved<LifeMoment>[]> {
  return resolve(await load<LifeMoment[]>(`*[_type == "lifeMoment"]`, seed.lifeMoments), lang);
}

export async function getLifeMoment(lang: Lang, slug: string): Promise<Resolved<LifeMoment> | undefined> {
  return (await getLifeMoments(lang)).find((m) => m.slug === slug);
}

export async function getCeoMessage(lang: Lang): Promise<Resolved<CeoMessage>> {
  return resolve(await load<CeoMessage>(`*[_type == "ceoMessage"][0]`, seed.ceoMessage), lang);
}

export async function getInvestment(lang: Lang): Promise<Resolved<Investment>> {
  return resolve(await load<Investment>(`*[_type == "investment"][0]`, seed.investment), lang);
}

export async function getLeadership(lang: Lang): Promise<Resolved<Leader>[]> {
  return resolve(await load<Leader[]>(`*[_type == "leader"]`, seed.leadership), lang);
}

export async function getLeader(lang: Lang, id: string): Promise<Resolved<Leader> | undefined> {
  return (await getLeadership(lang)).find((l) => l.id === id);
}

/* ---------- About, resources and help (T7) ---------- */

/** One news entry by its article's slug (only entries with an article have one). */
export async function getNewsArticle(lang: Lang, slug: string): Promise<Resolved<NewsItem> | undefined> {
  return (await getNews(lang)).find((n) => n.slug === slug && n.article);
}

export async function getNewsPage(lang: Lang): Promise<Resolved<NewsPage>> {
  return resolve(await load(`*[_type == "newsPage"][0]`, seed.newsPage), lang);
}

/** Publications, newest first (by sortDate). */
export async function getPublications(lang: Lang): Promise<Resolved<Publication>[]> {
  const items = resolve(await load<Publication[]>(`*[_type == "publication"] | order(sortDate desc)`, seed.publications), lang);
  return [...items].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
}

/** Laws, orders and policies, newest first (by sortDate). */
export async function getLaws(lang: Lang): Promise<Resolved<Law>[]> {
  const items = resolve(await load<Law[]>(`*[_type == "law"] | order(sortDate desc)`, seed.laws), lang);
  return [...items].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
}

export async function getPublicationsPage(lang: Lang): Promise<Resolved<PublicationsPage>> {
  return resolve(await load(`*[_type == "publicationsPage"][0]`, seed.publicationsPage), lang);
}

export async function getLawsPage(lang: Lang): Promise<Resolved<LawsPage>> {
  return resolve(await load(`*[_type == "lawsPage"][0]`, seed.lawsPage), lang);
}

export async function getAboutPage(lang: Lang): Promise<Resolved<AboutPage>> {
  return resolve(await load(`*[_type == "aboutPage"][0]`, seed.aboutPage), lang);
}

export async function getHistoryPage(lang: Lang): Promise<Resolved<HistoryPage>> {
  return resolve(await load(`*[_type == "historyPage"][0]`, seed.historyPage), lang);
}

/** Every timeline entry, oldest first. */
export async function getTimeline(lang: Lang): Promise<Resolved<TimelineEntry>[]> {
  return (await getHistoryPage(lang)).eras.flatMap((era) => era.entries);
}

export async function getLeadershipPage(lang: Lang): Promise<Resolved<LeadershipPage>> {
  return resolve(await load(`*[_type == "leadershipPage"][0]`, seed.leadershipPage), lang);
}

export async function getGovernancePage(lang: Lang): Promise<Resolved<GovernancePage>> {
  return resolve(await load(`*[_type == "governancePage"][0]`, seed.governancePage), lang);
}

export async function getPrivacyPage(lang: Lang): Promise<Resolved<PrivacyPage>> {
  return resolve(await load(`*[_type == "privacyPage"][0]`, seed.privacyPage), lang);
}

export async function getCareersPage(lang: Lang): Promise<Resolved<CareersPage>> {
  return resolve(await load(`*[_type == "careersPage"][0]`, seed.careersPage), lang);
}

export async function getHelpPage(lang: Lang): Promise<Resolved<HelpPage>> {
  return resolve(await load(`*[_type == "helpPage"][0]`, seed.helpPage), lang);
}

export async function getContactPage(lang: Lang): Promise<Resolved<ContactPage>> {
  return resolve(await load(`*[_type == "contactPage"][0]`, seed.contactPage), lang);
}

export async function getSearchPage(lang: Lang): Promise<Resolved<SearchPage>> {
  return resolve(await load(`*[_type == "searchPage"][0]`, seed.searchPage), lang);
}

export async function getNotFoundPage(lang: Lang): Promise<Resolved<NotFoundPage>> {
  return resolve(await load(`*[_type == "notFoundPage"][0]`, seed.notFoundPage), lang);
}

export async function getResourcesPageUi(lang: Lang): Promise<Resolved<ResourcesPageUi>> {
  return resolve(await load(`*[_type == "resourcesPageUi"][0]`, seed.resourcesPageUi), lang);
}

/* ---------- Impact (T6) ---------- */

export async function getImpactOverview(lang: Lang): Promise<Resolved<ImpactOverview>> {
  return resolve(await load(`*[_type == "impactOverview"][0]`, seed.impactOverview), lang);
}

export async function getInvestmentHub(lang: Lang): Promise<Resolved<InvestmentHub>> {
  return resolve(await load(`*[_type == "investmentHub"][0]`, seed.investmentHub), lang);
}

export async function getPortfolioPage(lang: Lang): Promise<Resolved<PortfolioPage>> {
  return resolve(await load(`*[_type == "portfolioPage"][0]`, seed.portfolioPage), lang);
}

export async function getHowWeInvest(lang: Lang): Promise<Resolved<HowWeInvestPage>> {
  return resolve(await load(`*[_type == "howWeInvest"][0]`, seed.howWeInvest), lang);
}

export async function getKeyFiguresPage(lang: Lang): Promise<Resolved<KeyFiguresPage>> {
  return resolve(await load(`*[_type == "keyFiguresPage"][0]`, seed.keyFiguresPage), lang);
}

export async function getStoriesHub(lang: Lang): Promise<Resolved<StoriesHub>> {
  return resolve(await load(`*[_type == "storiesHub"][0]`, seed.storiesHub), lang);
}

export async function getProjects(lang: Lang): Promise<Resolved<Project>[]> {
  return resolve(await load<Project[]>(`*[_type == "project"]`, seed.projects), lang);
}

export async function getProject(lang: Lang, slug: string): Promise<Resolved<Project> | undefined> {
  return (await getProjects(lang)).find((p) => p.slug === slug);
}

export async function getImpactPageUi(lang: Lang): Promise<Resolved<ImpactPageUi>> {
  return resolve(await load(`*[_type == "impactPageUi"][0]`, seed.impactPageUi), lang);
}
