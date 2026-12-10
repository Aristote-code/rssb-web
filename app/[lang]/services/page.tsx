import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { MomentsStrip } from "@/components/site/services/moments-strip";
import { ServicesHero } from "@/components/site/services/services-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { TaskFilter, type TaskFilterGroup } from "@/components/site/sections/task-filter";
import { getAudiencePageUi, getAudiences, getLifeMoments, getSchemes, getServicesOverview, getServices, getSiteSettings } from "@/lib/content";
import { getLanguage, href, isLang, languages } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { meta } = await getServicesOverview(lang);
  return {
    title: meta.title,
    description: meta.description,
    metadataBase: new URL("https://rssb.rw"),
    alternates: { canonical: href(lang, "/services"), languages: Object.fromEntries(languages.map((l) => [l.htmlLang, href(l.code, "/services")])) },
    openGraph: { title: `${meta.title} · RSSB`, description: meta.description, type: "website", locale: getLanguage(lang).htmlLang },
  };
}

/** The audiences with services, in the order the nav lists them. */
const AUDIENCES = ["individuals", "employers", "health-facilities"] as const;

/**
 * The services overview (SITEMAP T16): the question and the task search; every task, grouped by who it
 * is for, with a filter by audience and by scheme (a plain grouped list without scripts); tasks with
 * a page link to it, the rest are listed and marked as coming (docs/UNBUILT.md); then the six moments
 * of life. The help band closes the page in the footer.
 */
export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [overview, services, audiences, schemes, moments, audienceUi, site] = await Promise.all([
    getServicesOverview(lang),
    getServices(lang),
    getAudiences(lang),
    getSchemes(lang),
    getLifeMoments(lang),
    getAudiencePageUi(lang),
    getSiteSettings(lang),
  ]);
  const list = overview.list;

  /* P1 pages first within each audience, then the rest in the library's order. */
  const rank = { P1: 0, P2: 1, P3: 2 } as const;
  const groups: TaskFilterGroup[] = AUDIENCES.map((id) => {
    const audience = audiences.find((a) => a.id === id);
    const items = services
      .filter((s) => s.audience === id)
      .map((s, i) => ({ s, i }))
      .sort((a, b) => rank[a.s.priority] - rank[b.s.priority] || a.i - b.i)
      .map(({ s }) => ({ id: s.id, title: s.title, description: s.summary, path: `/services/${s.audience}/${s.slug}`, schemeIds: s.schemeIds }));
    return {
      id,
      heading: audience?.hub?.hero.eyebrow ?? audience?.name ?? id,
      hub: audience ? { label: `${list.hubLabel} ${audience.hubLabel ?? audience.name}`, path: `/${audience.slug}` } : undefined,
      items,
    };
  });
  const schemeOptions = schemes.map((s) => ({ value: s.id, label: s.name }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: overview.meta.title,
    itemListElement: groups
      .flatMap((g) => g.items)
      .map((t, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "GovernmentService", name: t.title, description: t.description, provider: { "@type": "GovernmentOrganization", name: site.name, url: "https://rssb.rw" } },
      })),
  };

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ServicesHero
        lang={lang}
        breadcrumbs={[{ label: audienceUi.breadcrumbHome, path: "/" }]}
        title={overview.hero.title}
        lead={overview.hero.lead}
        search={{ label: overview.hero.searchLabel, placeholder: overview.hero.searchPlaceholder, submit: overview.hero.searchSubmit }}
        pictograms={AUDIENCES.map((id) => audiences.find((a) => a.id === id)?.pictogram).filter((p): p is NonNullable<typeof p> => Boolean(p))}
      />
      <RiseIn />
      <SectionBand id="tasks" tone="light" heading={list.heading} lead={list.lead}>
        <TaskFilter
          lang={lang}
          groups={groups}
          schemes={schemeOptions}
          labels={{
            filter: list.filterLabel,
            audience: list.audienceLabel,
            scheme: list.schemeLabel,
            countOne: list.countOne,
            countOther: list.countOther,
            clearAll: list.clearLabel,
            empty: list.emptyLabel,
            coming: list.comingLabel,
            pending: list.pendingLabel,
          }}
        />
      </SectionBand>
      <SectionBand id="moments" tone="light" heading={overview.moments.heading} lead={overview.moments.lead}>
        <MomentsStrip lang={lang} moments={moments} label={audienceUi.lifeMomentsLabel} />
      </SectionBand>
    </main>
  );
}
