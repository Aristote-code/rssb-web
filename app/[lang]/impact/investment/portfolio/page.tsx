import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BigFigure } from "@/components/site/blocks/big-figure";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { CheckMark } from "@/components/site/check-mark";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { SectorFilter } from "@/components/site/sections/sector-filter";
import { getFigures, getImpactPageUi, getInvestment, getPortfolioPage, getSiteSettings } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { meta } = await getPortfolioPage(lang);
  return pageMetadata(lang, "/impact/investment/portfolio", meta);
}

/**
 * The portfolio (SITEMAP T9 › Portfolio; BRIEF §3: company cards, no page per company): the count with its
 * date and the open question about the current count; then every company, fund and project the public
 * record names, as cards grouped by sector, with a sector filter that works by keyboard and leaves every
 * card in place without scripts. Deal prices appear only where a public, sourced figure exists.
 */
export default async function PortfolioPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, investment, ui, site] = await Promise.all([getPortfolioPage(lang), getInvestment(lang), getImpactPageUi(lang), getSiteSettings(lang)]);
  const [count] = await getFigures(lang, [page.count.figureId]);
  const trail = [
    { label: ui.breadcrumbHome, path: "/" },
    { label: ui.breadcrumbImpact, path: "/impact" },
    { label: ui.breadcrumbInvestment, path: "/impact/investment" },
  ];
  const list = page.list;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: page.meta.title,
      description: page.meta.description,
      numberOfItems: investment.companies.length,
      itemListElement: investment.companies.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": c.kind === "project" ? "Place" : "Organization", name: c.name, description: c.summary },
      })),
      publisher: { "@type": "GovernmentOrganization", name: site.name, url: "https://rssb.rw" },
    },
    breadcrumbJsonLd(lang, trail, { label: page.meta.title, path: "/impact/investment/portfolio" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} breadcrumbs={trail} title={page.hero.title} lead={page.hero.lead} />

      <RiseIn />
      <SectionBand id="count" tone="light" heading={page.count.heading} layout="split">
        <div className="flex flex-col gap-16">
          {count ? <BigFigure lang={lang} figure={count} className="site-number-cell" /> : null}
          <p className="px-8 text-content-regular text-secondary">
            {page.count.note} <CheckMark lang={lang} check refId={page.count.noteRef} />
          </p>
        </div>
      </SectionBand>

      <SectionBand id="companies" tone="light" heading={list.heading}>
        <SectorFilter
          lang={lang}
          sectors={investment.sectors}
          companies={investment.companies}
          labels={{
            filter: list.filterLabel,
            sector: list.sectorLabel,
            countOne: list.countOne,
            countOther: list.countOther,
            clearAll: list.clearLabel,
            empty: list.emptyLabel,
            position: list.positionLabel,
            since: list.sinceLabel,
          }}
        />
      </SectionBand>

      <SectionBand id="explore" tone="light" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
