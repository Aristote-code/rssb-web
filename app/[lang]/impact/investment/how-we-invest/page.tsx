import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { DocumentList } from "@/components/site/sections/document-list";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { PageHero } from "@/components/site/sections/page-hero";
import { RatesTable } from "@/components/site/sections/rates-table";
import { SectionBand } from "@/components/site/sections/section-band";
import { StepsStrip } from "@/components/site/sections/steps-strip";
import { SourceStamp } from "@/components/site/source-stamp";
import { getHowWeInvest, getImpactPageUi } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { meta } = await getHowWeInvest(lang);
  return pageMetadata(lang, "/impact/investment/how-we-invest", meta);
}

/**
 * How RSSB invests (SITEMAP T9 › How we invest), in plain words: the four steps for every investment; what
 * turned returns around; what RSSB holds (the audited breakdown, dated); the policy's target shares, named
 * as targets; who oversees it; the plan from 2026; and the policy and statements, as titles and dates (RSSB
 * does not yet host the files).
 */
export default async function HowWeInvestPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, ui] = await Promise.all([getHowWeInvest(lang), getImpactPageUi(lang)]);
  const trail = [
    { label: ui.breadcrumbHome, path: "/" },
    { label: ui.breadcrumbImpact, path: "/impact" },
    { label: ui.breadcrumbInvestment, path: "/impact/investment" },
  ];
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebPage", name: page.meta.title, description: page.meta.description },
    breadcrumbJsonLd(lang, trail, { label: page.meta.title, path: "/impact/investment/how-we-invest" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} tone="light" breadcrumbs={trail} title={page.hero.title} lead={page.hero.lead} />

      <SectionBand id="process" tone="subtle" heading={page.process.heading} lead={page.process.lead}>
        <StepsStrip lang={lang} steps={page.process.steps} stepLabel={ui.stepLabel} />
        <SourceStamp lang={lang} asAt={page.process.stamp.asAt} source={page.process.stamp.source} check={page.process.stamp.check} />
      </SectionBand>

      <SectionBand id="turnaround" tone="light" heading={page.turnaround.heading} lead={page.turnaround.lead}>
        <FeatureGrid lang={lang} items={page.turnaround.items} />
        <SourceStamp lang={lang} asAt={page.turnaround.stamp.asAt} source={page.turnaround.stamp.source} check={page.turnaround.stamp.check} />
      </SectionBand>

      <SectionBand id="holdings" tone="subtle" heading={page.classes.heading} lead={page.classes.lead} layout="split">
        <RatesTable lang={lang} table={page.classes.table} />
      </SectionBand>

      <SectionBand id="policy" tone="light" heading={page.policy.heading} lead={page.policy.lead} layout="split">
        <div className="flex flex-col gap-40">
          <RatesTable lang={lang} table={page.policy.table} />
          <ul className="grid gap-24 sm:grid-cols-2">
            {page.policy.points.map((point) => (
              <li key={point.id} className="flex flex-col gap-8 border-t border-strong pt-24">
                <h3 className="text-highlight-medium text-primary">{point.title}</h3>
                <p className="text-content-regular text-secondary">{point.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </SectionBand>

      <SectionBand id="oversight" tone="subtle" heading={page.oversight.heading} lead={page.oversight.lead}>
        <FeatureGrid lang={lang} items={page.oversight.items} />
      </SectionBand>

      <SectionBand id="strategy" tone="dark" heading={page.strategy.heading} layout="split">
        <div className="flex flex-col gap-12">
          <p className="font-serif text-site-h3 text-primary">{page.strategy.body}</p>
          <SourceStamp lang={lang} asAt={page.strategy.stamp.asAt} source={page.strategy.stamp.source} check={page.strategy.stamp.check} />
        </div>
      </SectionBand>

      <SectionBand id="documents" tone="light" heading={page.documents.heading} lead={page.documents.lead}>
        <DocumentList lang={lang} items={page.documents.items} />
      </SectionBand>

      <SectionBand id="explore" tone="subtle" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
