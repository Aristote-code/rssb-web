import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { FigureRows } from "@/components/site/sections/figure-rows";
import { PageHero } from "@/components/site/sections/page-hero";
import { RatesTable } from "@/components/site/sections/rates-table";
import { SectionBand } from "@/components/site/sections/section-band";
import { SeriesChart, SeriesTable } from "@/components/site/sections/series-chart";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { getFigures, getImpactOverview, getImpactPageUi, getInvestment, getKeyFiguresPage, getSiteSettings } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { meta } = await getKeyFiguresPage(lang);
  return pageMetadata(lang, "/impact/key-figures", meta);
}

/**
 * Key figures (SITEMAP T17): the one page where every headline number lives, and the proof of the site's
 * signature. Four groups of ruled figure rows (label and stamp left, figure from the midpoint); the one
 * chart, benefits paid by year, with each year's stamp; the series the library holds as stamped tables;
 * how to read the figures; and Money by year as one plain table, every column, for anyone who wants to
 * copy it.
 */
export default async function KeyFiguresPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, figures, investment, ui, overview, site] = await Promise.all([
    getKeyFiguresPage(lang),
    getFigures(lang),
    getInvestment(lang),
    getImpactPageUi(lang),
    getImpactOverview(lang),
    getSiteSettings(lang),
  ]);
  const pick = (ids: string[]) => ids.map((id) => figures.find((f) => f.id === id)).filter((f): f is (typeof figures)[number] => Boolean(f));
  const series = (id: string) => investment.series.find((s) => s.id === id);
  const tables = page.tables.seriesIds.map(series).filter((s): s is NonNullable<ReturnType<typeof series>> => Boolean(s));
  const trail = [
    { label: ui.breadcrumbHome, path: "/" },
    { label: ui.breadcrumbImpact, path: "/impact" },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: page.meta.title,
      description: page.meta.description,
      creator: { "@type": "GovernmentOrganization", name: site.name, url: "https://rssb.rw" },
      variableMeasured: page.groups.flatMap((g) => pick(g.figureIds).map((f) => f.label)),
      temporalCoverage: "2003/2026",
    },
    breadcrumbJsonLd(lang, trail, { label: page.meta.title, path: "/impact/key-figures" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} tone="light" breadcrumbs={trail} title={page.hero.title} lead={page.hero.lead} />

      <Section tone="light" className="pt-0 md:pt-0">
        <Container className="flex flex-col gap-64">
          {page.groups.map((group) => (
            <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="flex flex-col gap-24 lg:flex-row lg:gap-24">
              <h2 id={`${group.id}-heading`} className="site-sticky-head font-serif text-site-h2 text-primary lg:w-4/12 lg:pr-48">
                {group.heading}
              </h2>
              <div className="min-w-0 lg:w-8/12">
                <FigureRows lang={lang} figures={pick(group.figureIds)} layout="ledger" />
              </div>
            </section>
          ))}
        </Container>
      </Section>

      <SectionBand id="chart" tone="subtle" heading={page.chart.heading} lead={page.chart.lead}>
        <SeriesChart lang={lang} series={series(page.chart.seriesId)} labels={{ source: ui.sourceColumn }} />
      </SectionBand>

      <SectionBand id="by-year" tone="light" heading={page.tables.heading} lead={page.tables.lead}>
        <div className="grid gap-x-24 gap-y-64 lg:grid-cols-2">
          {tables.map((s) => (
            <SeriesTable key={s.id} lang={lang} series={s} labels={{ source: ui.sourceColumn }} showTitle order={s.id === "returns" ? "given" : "oldest-first"} />
          ))}
        </div>
      </SectionBand>

      <SectionBand id="read" tone="subtle" heading={page.reading.heading} lead={page.reading.lead}>
        <FeatureGrid lang={lang} items={page.reading.items} />
      </SectionBand>

      <SectionBand id="ledger" tone="light" heading={page.ledger.heading} lead={page.ledger.lead}>
        <RatesTable lang={lang} table={page.ledger.table} />
      </SectionBand>

      <SectionBand id="explore" tone="subtle" heading={overview.explore.heading}>
        <CrossLinks
          lang={lang}
          links={overview.doors.items.filter((d) => d.id !== "key-figures").map((d) => ({ id: d.id, title: d.title, line: d.line, path: d.path }))}
        />
      </SectionBand>
    </main>
  );
}
