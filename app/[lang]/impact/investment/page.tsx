import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BigFigure } from "@/components/site/blocks/big-figure";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { LogoWall } from "@/components/site/sections/logo-wall";
import { PlaceTiles } from "@/components/site/sections/place-tiles";
import { CheckMark } from "@/components/site/check-mark";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { MilestoneLine } from "@/components/site/sections/milestone-line";
import { PageHero } from "@/components/site/sections/page-hero";
import { RankedList } from "@/components/site/sections/ranked-list";
import { SectionBand } from "@/components/site/sections/section-band";
import { SeriesChart } from "@/components/site/sections/series-chart";
import { StackedBar } from "@/components/site/sections/stacked-bar";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { getFigures, getImpactPageUi, getInvestment, getInvestmentHub, getSiteSettings } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { meta, hero } = await getInvestmentHub(lang);
  return pageMetadata(lang, "/impact/investment", meta, hero.image);
}

/**
 * The investment hub (SITEMAP T9, PATTERNS T9): a public body accounting for members' money. The
 * Convention Centre large under the headline; three stamped figures (what RSSB manages, last year's
 * return, the share invested at home); the one chart, total assets by year, with each year's stamp in a
 * table; returns by year as a ranked list; the allocation as one bar; the landmarks members' money paid
 * for as photo-led rows; the 2026 deals on a dated line; six portfolio companies; how decisions are
 * checked. The help band closes the page in the footer.
 */
export default async function InvestmentPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, investment, ui, site] = await Promise.all([getInvestmentHub(lang), getInvestment(lang), getImpactPageUi(lang), getSiteSettings(lang)]);
  const figures = await getFigures(lang, page.numbers.figureIds);
  const growth = investment.series.find((s) => s.id === page.growth.seriesId);
  const returns = investment.series.find((s) => s.id === page.returns.seriesId);
  const companies = page.portfolio.companyIds.map((id) => investment.companies.find((c) => c.id === id)).filter((c): c is (typeof investment.companies)[number] => Boolean(c));
  const trail = [
    { label: ui.breadcrumbHome, path: "/" },
    { label: ui.breadcrumbImpact, path: "/impact" },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page.meta.title,
      description: page.meta.description,
      about: { "@type": "GovernmentOrganization", name: site.name, alternateName: site.shortName, url: "https://rssb.rw" },
    },
    breadcrumbJsonLd(lang, trail, { label: page.meta.title, path: "/impact/investment" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} breadcrumbs={trail} title={page.hero.title} lead={page.hero.lead} actions={page.hero.actions} image={page.hero.image} />

      <RiseIn />
      <SectionBand id="numbers" tone="light" heading={page.numbers.heading} lead={page.numbers.lead}>
        <ul data-rise aria-label={page.numbers.heading} className="grid gap-8 md:grid-cols-3">
          {figures.map((figure) => {
            const photo = page.numbers.photos?.find((p) => p.figureId === figure.id);
            return (
              <li key={figure.id}>
                <BigFigure lang={lang} figure={figure} image={photo?.image ? { src: photo.image.src, position: photo.position } : undefined} sizes="(min-width: 1024px) 416px, 100vw" className="site-number-cell" />
              </li>
            );
          })}
        </ul>
      </SectionBand>

      <SectionBand id="growth" tone="light" heading={page.growth.heading} lead={page.growth.lead}>
        <SeriesChart lang={lang} series={growth} labels={{ source: ui.sourceColumn }} table="stamp" />
        <div className="flex flex-col gap-16">
          <ol data-rise className="site-tint-grid site-r-card md:grid-cols-2 lg:grid-cols-4">
            {page.growth.points.map((point) => (
              <li key={point} className="site-tint site-cell flex">
                <span className="text-site-lead text-primary">{point}</span>
              </li>
            ))}
          </ol>
          <QuietStamp lang={lang} tone="light" asAt={page.growth.pointsStamp.asAt} source={page.growth.pointsStamp.source} check={page.growth.pointsStamp.check} className="px-8" />
        </div>
      </SectionBand>

      <SectionBand id="returns" tone="light" heading={page.returns.heading} lead={page.returns.lead} layout="split">
        <RankedList lang={lang} series={returns} />
      </SectionBand>

      <SectionBand id="allocation" tone="light" heading={page.allocation.heading} lead={page.allocation.lead}>
        <StackedBar lang={lang} allocation={investment.allocation} label={ui.allocationLabel} />
        <div className="flex flex-col gap-16">
          <h3 className="site-title-sm text-primary">
            {page.allocation.sectorsLabel} <CheckMark lang={lang} check={page.allocation.sectorsStamp.check} refId={page.allocation.sectorsStamp.ref} />
          </h3>
          <ul className="flex flex-wrap gap-8">
            {page.allocation.sectors.map((s) => (
              <li key={s} className="site-chip-quiet">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </SectionBand>

      <SectionBand id="landmarks" tone="light" heading={page.landmarks.heading} lead={page.landmarks.lead}>
        <PlaceTiles lang={lang} places={investment.landmarks} label={page.landmarks.heading} />
      </SectionBand>

      <SectionBand id="deals" tone="dark" heading={page.deals.heading} lead={page.deals.lead}>
        <div data-rise className="contents">
          <MilestoneLine lang={lang} items={investment.deals} regionLabel={page.deals.heading} inverse variant="cells" />
        </div>
        <div className="flex flex-col gap-12 lg:w-7/12">
          <p className="text-site-lead site-on-dark">{page.deals.strategy}</p>
          <QuietStamp lang={lang} asAt={page.deals.strategyStamp.asAt} source={page.deals.strategyStamp.source} check={page.deals.strategyStamp.check} />
        </div>
      </SectionBand>

      <SectionBand
        id="portfolio"
        tone="light"
        heading={page.portfolio.heading}
        action={
          <QuietLink lang={lang} path={page.portfolio.link.path}>
            {page.portfolio.link.label}
          </QuietLink>
        }
      >
        <LogoWall lang={lang} companies={companies} path={page.portfolio.link.path} label={page.portfolio.heading} />
      </SectionBand>

      <SectionBand id="governance" tone="light" heading={page.governance.heading} lead={page.governance.lead}>
        <div data-rise className="contents">
          <FeatureGrid lang={lang} items={page.governance.items} />
        </div>
      </SectionBand>
    </main>
  );
}
