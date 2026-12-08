import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BigFigure } from "@/components/site/blocks/big-figure";
import { DataTable } from "@/components/site/blocks/data-table";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { CheckMark } from "@/components/site/check-mark";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { PageHero } from "@/components/site/sections/page-hero";
import { RatesTable } from "@/components/site/sections/rates-table";
import { SectionBand } from "@/components/site/sections/section-band";
import { SeriesChart, SeriesTable } from "@/components/site/sections/series-chart";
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
 * signature. Four groups, each led by two big-number cards (a photo or ink, Framer S57) and the rest of its figures as one stamped table; the one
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
      <PageHero lang={lang} breadcrumbs={trail} title={page.hero.title} lead={page.hero.lead} />

      <RiseIn />
      {page.groups.map((group) => {
        const all = pick(group.figureIds);
        const leads = (group.leads ?? []).map((l) => ({ lead: l, figure: all.find((f) => f.id === l.figureId) })).filter((l) => l.figure);
        const rest = all.filter((f) => !leads.some((l) => l.figure?.id === f.id));
        return (
          <SectionBand key={group.id} id={group.id} tone="light" heading={group.heading}>
            {leads.length > 0 ? (
              <ul data-rise className="grid gap-8 md:grid-cols-2">
                {leads.map(({ lead, figure }) => (
                  <li key={lead.figureId}>
                    <BigFigure
                      lang={lang}
                      figure={figure!}
                      image={lead.image ? { src: lead.image.src, position: lead.position } : undefined}
                      sizes="(min-width: 1024px) 620px, 100vw"
                      className="site-number-cell"
                    />
                  </li>
                ))}
              </ul>
            ) : null}
            {rest.length > 0 ? (
              <DataTable
                caption={group.heading}
                columns={[
                  { id: "value", label: ui.valueColumn, align: "end" },
                  { id: "label", label: ui.labelColumn },
                  { id: "asAt", label: ui.asAtColumn },
                  { id: "source", label: ui.sourceColumn },
                ]}
                rows={rest.map((f) => ({
                  id: f.id,
                  cells: {
                    value: <span className="site-title-sm tabular-nums text-primary">{f.value}</span>,
                    label: (
                      <span className="text-content-regular text-primary">
                        {f.label} <CheckMark lang={lang} check={f.check} refId={f.id} />
                      </span>
                    ),
                    asAt: <span className="tabular-nums text-secondary">{f.asAt}</span>,
                    source: <span className="text-secondary" title={f.sourceLong && f.sourceLong !== f.source ? f.sourceLong : undefined}>{f.source}</span>,
                  },
                }))}
              />
            ) : null}
          </SectionBand>
        );
      })}

      <SectionBand id="chart" tone="light" heading={page.chart.heading} lead={page.chart.lead}>
        <SeriesChart lang={lang} series={series(page.chart.seriesId)} labels={{ source: ui.sourceColumn }} />
      </SectionBand>

      <SectionBand id="by-year" tone="light" heading={page.tables.heading} lead={page.tables.lead}>
        <div className="grid gap-x-24 gap-y-64 lg:grid-cols-2">
          {tables.map((s) => (
            <SeriesTable key={s.id} lang={lang} series={s} labels={{ source: ui.sourceColumn }} showTitle order={s.id === "returns" ? "given" : "oldest-first"} />
          ))}
        </div>
      </SectionBand>

      <SectionBand id="read" tone="light" heading={page.reading.heading} lead={page.reading.lead}>
        <FeatureGrid lang={lang} items={page.reading.items} />
      </SectionBand>

      <SectionBand id="ledger" tone="light" heading={page.ledger.heading} lead={page.ledger.lead}>
        <RatesTable lang={lang} table={page.ledger.table} />
      </SectionBand>

      <SectionBand id="explore" tone="light" heading={overview.explore.heading}>
        <CrossLinks
          lang={lang}
          links={overview.doors.items.filter((d) => d.id !== "key-figures").map((d) => ({ id: d.id, title: d.title, line: d.line, path: d.path }))}
        />
      </SectionBand>
    </main>
  );
}
