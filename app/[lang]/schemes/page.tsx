import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/container";
import { SchemeCards } from "@/components/site/schemes/scheme-cards";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { NoticeBar } from "@/components/site/sections/notice-bar";
import { PageHero } from "@/components/site/sections/page-hero";
import { RatesTable } from "@/components/site/sections/rates-table";
import { SectionBand } from "@/components/site/sections/section-band";
import { Section } from "@/components/site/section";
import { SiteLink } from "@/components/site/site-link";
import { Button } from "@/components/ui/button";
import { getSchemeGroups, getSchemePageUi, getSchemes, getSchemesOverview, getSiteSettings } from "@/lib/content";
import { getLanguage, href, isLang, languages } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { meta } = await getSchemesOverview(lang);
  return {
    title: meta.title,
    description: meta.description,
    // The public address of the new rssb.rw, so the Open Graph image resolves to it.
    metadataBase: new URL("https://rssb.rw"),
    alternates: { canonical: href(lang, "/schemes"), languages: Object.fromEntries(languages.map((l) => [l.htmlLang, href(l.code, "/schemes")])) },
    openGraph: { title: `${meta.title} · RSSB`, description: meta.description, type: "website", locale: getLanguage(lang).htmlLang },
  };
}

/**
 * The schemes overview (SITEMAP T16): the hero with the six pictograms, the latest dated change, the
 * six schemes grouped by need, every scheme side by side in one table, and where to start when you
 * are not sure which applies. The help band closes the page in the footer.
 */
export default async function SchemesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [overview, schemes, groups, ui, site] = await Promise.all([getSchemesOverview(lang), getSchemes(lang), getSchemeGroups(lang), getSchemePageUi(lang), getSiteSettings(lang)]);
  const order = groups.flatMap((g) => schemes.filter((s) => s.group === g.id));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: overview.meta.title,
    itemListElement: order.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "GovernmentService",
        name: s.name,
        description: s.summary,
        provider: { "@type": "GovernmentOrganization", name: site.name, url: "https://rssb.rw" },
      },
    })),
  };

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        lang={lang}
        breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]}
        title={overview.hero.title}
        lead={overview.hero.lead}
        pictograms={order.map((s) => s.pictogram)}
      />
      <NoticeBar lang={lang} notice={overview.latest} label={ui.noticeLabel} />
      <Section tone="light" aria-label={overview.meta.title}>
        <Container>
          <SchemeCards lang={lang} schemes={schemes} groups={groups} labels={overview.cards} />
        </Container>
      </Section>
      <SectionBand id="compare" tone="subtle" heading={overview.compare.heading} lead={overview.compare.lead}>
        <RatesTable lang={lang} table={overview.compare.table} />
      </SectionBand>
      <SectionBand id="where-to-start" tone="light" heading={overview.guide.heading} lead={overview.guide.lead}>
        <FeatureGrid lang={lang} items={overview.guide.audiences} />
        <div className="flex flex-col gap-16 border-t border-default pt-24">
          <h3 className="text-highlight-medium text-primary">{overview.guide.momentsLabel}</h3>
          <ul className="flex flex-wrap gap-12">
            {overview.guide.moments.map((moment) => (
              <li key={moment.path}>
                <Button asChild variant="outline" size="md" trailingIcon="arrow-right">
                  <SiteLink lang={lang} path={moment.path}>
                    {moment.label}
                  </SiteLink>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </SectionBand>
    </main>
  );
}
