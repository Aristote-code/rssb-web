import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { Timeline } from "@/components/site/sections/timeline";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { getFigures, getHistoryPage, getResourcesPageUi } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, "/about/history", (await getHistoryPage(lang)).meta);
}

/**
 * Our history (SITEMAP T13 › Timeline): 1962 to 2026 in three eras, each era's span set large with its
 * entries on one hairline beside it, every entry dated and sourced, a photo or a stamped figure where the
 * library has one. Milestones still to be confirmed are left out.
 */
export default async function HistoryPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, ui, figures] = await Promise.all([getHistoryPage(lang), getResourcesPageUi(lang), getFigures(lang)]);
  const trail = [
    { label: ui.breadcrumbHome, path: "/" },
    { label: ui.breadcrumbAbout, path: "/about" },
  ];
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebPage", name: page.meta.title, description: page.meta.description },
    breadcrumbJsonLd(lang, trail, { label: page.meta.title, path: "/about/history" }),
  ];
  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} tone="light" breadcrumbs={trail} title={page.hero.title} lead={page.hero.lead} />
      <Section tone="light" aria-label={page.meta.title} className="pt-0 md:pt-0">
        <Container className="flex flex-col gap-40">
          <Timeline lang={lang} eras={page.eras} figures={figures} />
          <p className="border-t border-default pt-24 font-mono text-site-stamp text-muted">{page.note}</p>
        </Container>
      </Section>
      <SectionBand id="explore" tone="subtle" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
