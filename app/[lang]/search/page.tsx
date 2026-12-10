import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { PageHero } from "@/components/site/sections/page-hero";
import { SearchResults } from "@/components/site/sections/search-results";
import { SiteSearch } from "@/components/site/site-search";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { getDictionary } from "@/lib/dictionary";
import { getResourcesPageUi, getSearchPage } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";
import { getSearchIndex } from "@/lib/search-index";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { ...pageMetadata(lang, "/search", (await getSearchPage(lang)).meta), robots: { index: false, follow: true } };
}

/**
 * Search (SITEMAP T12 › Search): where the header search, the homepage hero and the help centre land.
 * The field on the indigo (a GET form to this page, so `?q=` works from anywhere), then the results,
 * searched on this device in the index of every built page made at build time, grouped as Tasks,
 * Schemes, Portals and Pages.
 */
export default async function SearchPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, ui, entries] = await Promise.all([getSearchPage(lang), getResourcesPageUi(lang), getSearchIndex(lang)]);
  const dict = getDictionary(lang);
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "SearchResultsPage", name: page.meta.title },
    breadcrumbJsonLd(lang, [{ label: ui.breadcrumbHome, path: "/" }], { label: page.meta.title, path: "/search" }),
  ];
  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]} title={page.hero.title}>
        <div className="site-measure-wide">
          <SiteSearch lang={lang} id="search-page-field" label={page.hero.searchLabel} hideLabel placeholder={page.hero.placeholder} submit={page.hero.submit} solidSubmit />
        </div>
      </PageHero>
      <RiseIn />
      <Section tone="light" aria-label={page.meta.title}>
        <Container>
          <SearchResults
            lang={lang}
            entries={entries}
            groups={page.groups.map((g) => ({ id: g.id, name: g.name }))}
            labels={page.labels}
            popular={page.popular}
            help={page.help}
            inputId="search-page-field"
            filterLabel={dict.searchFilter}
            allLabel={dict.filterAll}
          />
        </Container>
      </Section>
    </main>
  );
}
