import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckMark } from "@/components/site/check-mark";
import { Reveal } from "@/components/site/reveal";
import { CompanyGrid } from "@/components/site/sections/company-grid";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { FeatureRows } from "@/components/site/sections/feature-rows";
import { MilestoneLine } from "@/components/site/sections/milestone-line";
import { NumberStrip } from "@/components/site/sections/number-strip";
import { PageHero } from "@/components/site/sections/page-hero";
import { RankedList } from "@/components/site/sections/ranked-list";
import { SectionBand } from "@/components/site/sections/section-band";
import { SeriesChart } from "@/components/site/sections/series-chart";
import { StackedBar } from "@/components/site/sections/stacked-bar";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Link } from "@/components/ui/link";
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

      <SectionBand id="numbers" tone="light" heading={page.numbers.heading} lead={page.numbers.lead}>
        <NumberStrip lang={lang} kind="figures" figures={figures} label={page.numbers.heading} />
      </SectionBand>

      <SectionBand id="growth" tone="subtle" heading={page.growth.heading} lead={page.growth.lead}>
        <div className="flex flex-col gap-24">
          <Reveal as="ol" className="grid gap-x-24 gap-y-16 md:grid-cols-2 lg:grid-cols-4">
            {page.growth.points.map((point, i) => (
              <li key={point} className="flex flex-col gap-8 border-t border-strong pt-16">
                <span className="font-mono text-site-stamp text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-content-accent text-primary">{point}</span>
              </li>
            ))}
          </Reveal>
          <SourceStamp lang={lang} asAt={page.growth.pointsStamp.asAt} source={page.growth.pointsStamp.source} check={page.growth.pointsStamp.check} />
        </div>
        <SeriesChart lang={lang} series={growth} labels={{ source: ui.sourceColumn }} />
      </SectionBand>

      <SectionBand id="returns" tone="light" heading={page.returns.heading} lead={page.returns.lead} layout="split">
        <RankedList lang={lang} series={returns} />
      </SectionBand>

      <SectionBand id="allocation" tone="subtle" heading={page.allocation.heading} lead={page.allocation.lead}>
        <StackedBar lang={lang} allocation={investment.allocation} label={ui.allocationLabel} />
        <div className="flex flex-col gap-12 border-t border-default pt-24">
          <p className="text-content-accent text-primary">
            {page.allocation.sectorsLabel} <CheckMark lang={lang} check={page.allocation.sectorsStamp.check} refId={page.allocation.sectorsStamp.ref} />
          </p>
          <ul className="flex flex-wrap gap-x-24 gap-y-8">
            {page.allocation.sectors.map((s) => (
              <li key={s} className="text-content-regular text-secondary">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </SectionBand>

      <SectionBand
        id="landmarks"
        tone="light"
        heading={page.landmarks.heading}
        lead={page.landmarks.lead}
        action={
          <Link asChild variant="standalone" size="md" arrow="forward">
            <SiteLink lang={lang} path={page.landmarks.link.path}>
              {page.landmarks.link.label}
            </SiteLink>
          </Link>
        }
      >
        <FeatureRows lang={lang} rows={investment.landmarks} />
      </SectionBand>

      <SectionBand id="deals" tone="dark" heading={page.deals.heading} lead={page.deals.lead}>
        <MilestoneLine lang={lang} items={investment.deals} regionLabel={page.deals.heading} inverse />
        <div className="flex flex-col gap-8 border-t border-default pt-24 lg:w-7/12">
          <p className="text-site-lead text-primary">{page.deals.strategy}</p>
          <SourceStamp lang={lang} asAt={page.deals.strategyStamp.asAt} source={page.deals.strategyStamp.source} check={page.deals.strategyStamp.check} />
        </div>
      </SectionBand>

      <SectionBand
        id="portfolio"
        tone="light"
        heading={page.portfolio.heading}
        action={
          <Link asChild variant="standalone" size="md" arrow="forward">
            <SiteLink lang={lang} path={page.portfolio.link.path}>
              {page.portfolio.link.label}
            </SiteLink>
          </Link>
        }
      >
        <CompanyGrid lang={lang} companies={companies} variant="compact" label={page.portfolio.heading} />
      </SectionBand>

      <SectionBand id="governance" tone="subtle" heading={page.governance.heading} lead={page.governance.lead}>
        <FeatureGrid lang={lang} items={page.governance.items} />
      </SectionBand>
    </main>
  );
}
