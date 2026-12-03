/**
 * The one content layer. Pages call these getters and never read the seed or Sanity themselves.
 * Without NEXT_PUBLIC_SANITY_PROJECT_ID every getter returns the seed in content/seed/; with it, the
 * same shapes come from Sanity (schemas in sanity/schemas/ mirror content/types.ts). Every getter
 * is async and language-aware: Localized text comes back as a plain string for `lang`, falling back
 * to English.
 */
import "server-only";
import type {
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
  HelpTopic,
  Homepage,
  Investment,
  Leader,
  LifeMoment,
  NewsItem,
  PhoneAndUssdPage,
  Portal,
  PortalPageUi,
  PortalsOverview,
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

export async function getPublications(lang: Lang): Promise<Resolved<Publication>[]> {
  return resolve(await load<Publication[]>(`*[_type == "publication"] | order(date desc)`, seed.publications), lang);
}

export async function getHelpTopics(lang: Lang): Promise<Resolved<HelpTopic>[]> {
  return resolve(await load<HelpTopic[]>(`*[_type == "helpTopic"]`, seed.helpTopics), lang);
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
