import type { Metadata } from "next";
import { notFound } from "next/navigation";
import * as React from "react";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { DocumentList } from "@/components/site/sections/document-list";
import { Faq } from "@/components/site/sections/faq";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { FeatureRows } from "@/components/site/sections/feature-rows";
import { FigureRows } from "@/components/site/sections/figure-rows";
import { NoticeBar } from "@/components/site/sections/notice-bar";
import { PageHero } from "@/components/site/sections/page-hero";
import { RatesTable } from "@/components/site/sections/rates-table";
import { SectionBand, type Tone } from "@/components/site/sections/section-band";
import { StepsStrip } from "@/components/site/sections/steps-strip";
import { StoryFeature, type StoryFeatureData } from "@/components/site/sections/story-feature";
import { TrendBars } from "@/components/site/sections/trend-bars";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { schemes as seedSchemes } from "@/content/seed";
import { getFigures, getImpactPageUi, getScheme, getSchemePageUi, getSchemes, getSiteSettings, getStories } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { getLanguage, href, isLang, languages } from "@/lib/i18n";

export const dynamicParams = false;

/** Six scheme pages in every language (the [lang] layout supplies the languages). */
export function generateStaticParams() {
  return seedSchemes.map((s) => ({ slug: s.slug }));
}

type Params = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const scheme = await getScheme(lang, slug);
  if (!scheme) return {};
  const { meta, hero } = scheme.page;
  const path = `/schemes/${scheme.slug}`;
  return {
    title: meta.title,
    description: meta.description,
    // The public address of the new rssb.rw, so the Open Graph image resolves to it.
    metadataBase: new URL("https://rssb.rw"),
    alternates: { canonical: href(lang, path), languages: Object.fromEntries(languages.map((l) => [l.htmlLang, href(l.code, path)])) },
    openGraph: {
      title: `${meta.title} · RSSB`,
      description: meta.description,
      type: "website",
      locale: getLanguage(lang).htmlLang,
      images: [{ url: hero.image.src, width: hero.image.width, height: hero.image.height, alt: hero.image.alt }],
    },
  };
}

/**
 * A scheme page (SITEMAP T2, PATTERNS §4 T2), its sections in the pattern's order: hero, the dated
 * change, by the numbers, who it's for, what you get, contributions, how to, proof, laws and
 * documents, questions, other schemes; the help band closes the page in the footer. A section the
 * scheme has nothing for is left out. Sections sit on white and their objects carry the 8 Dec 2026
 * surfaces: numbers on ink, who it covers and the steps as tint cells, each benefit with its photo,
 * tables and charts in their own objects, the story as the homepage's featured object. Every word and
 * fact comes from the content layer.
 */
export default async function SchemePage({ params }: Params) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const [scheme, schemes, ui, site, stories, impactUi] = await Promise.all([
    getScheme(lang, slug),
    getSchemes(lang),
    getSchemePageUi(lang),
    getSiteSettings(lang),
    getStories(lang),
    getImpactPageUi(lang),
  ]);
  if (!scheme) notFound();
  const dictionary = getDictionary(lang);
  const page = scheme.page;
  const figures = await getFigures(lang, page.numbers.figureIds);

  const proof: StoryFeatureData | undefined = (() => {
    if (!page.proof) return undefined;
    const story = page.proof.storyId ? stories.find((s) => s.id === page.proof?.storyId) : undefined;
    if (story)
      return {
        id: story.id,
        topic: story.topic,
        title: story.summary,
        body: story.body,
        who: story.who,
        role: story.role,
        date: story.date,
        source: story.source,
        check: story.check,
        videoId: story.videoId,
        videoTitle: story.videoTitle ?? story.title,
        poster: story.poster,
        link: story.page ? { label: impactUi.readStory, path: `/impact/stories/${story.slug}` } : undefined,
      };
    const card = page.proof.card;
    return card ? { id: `${scheme.id}-proof`, ...card } : undefined;
  })();

  const schemesNav = site.nav.find((m) => m.id === "schemes");
  const others = schemes
    .filter((s) => s.id !== scheme.id)
    .map((s) => ({ id: s.id, title: s.name, line: s.outcome, path: `/schemes/${s.slug}`, pictogram: s.pictogram }));

  /* One short table and nothing else sits beside its heading rather than across the page. */
  const contributionTables = page.contributions.tables;
  const compactContributions =
    contributionTables.length === 1 && !contributionTables[0].timeline && contributionTables[0].columns.length <= 3 && !page.contributions.points?.length;

  /* The bands after the hero, in order; each renders nothing when its content is missing. */
  const bands: { key: string; render: (tone: Tone) => React.ReactNode }[] = [
    {
      key: "numbers",
      render: (tone) =>
        figures.length > 0 ? (
          <SectionBand id="numbers" tone={tone} heading={page.numbers.heading} lead={page.numbers.lead}>
            <FigureRows lang={lang} figures={figures} />
          </SectionBand>
        ) : null,
    },
    {
      key: "who",
      render: (tone) =>
        page.audience.items.length > 0 ? (
          <SectionBand id="who" tone={tone} heading={page.audience.heading} lead={page.audience.lead}>
            <FeatureGrid lang={lang} items={page.audience.items} />
          </SectionBand>
        ) : null,
    },
    {
      key: "benefits",
      render: (tone) =>
        page.benefits.rows.length > 0 ? (
          <SectionBand id="benefits" tone={tone} heading={page.benefits.heading} lead={page.benefits.lead}>
            <FeatureRows lang={lang} rows={page.benefits.rows} />
            {page.benefits.table ? (
              <div className="flex flex-col gap-24 pt-24 lg:flex-row lg:gap-24">
                <div className="flex flex-col gap-16 lg:w-5/12 lg:pr-48">
                  <h3 className="text-site-h3 text-primary">{page.benefits.table.heading}</h3>
                  {page.benefits.table.lead ? <p className="text-site-lead text-secondary">{page.benefits.table.lead}</p> : null}
                </div>
                <RatesTable lang={lang} table={page.benefits.table} className="min-w-0 lg:w-7/12" />
              </div>
            ) : null}
          </SectionBand>
        ) : null,
    },
    {
      key: "contributions",
      render: (tone) =>
        page.contributions.tables.length > 0 || (page.contributions.points?.length ?? 0) > 0 ? (
          <SectionBand
            id="contributions"
            tone={tone}
            heading={page.contributions.heading}
            lead={page.contributions.lead}
            layout={compactContributions ? "split" : "stack"}
          >
            {page.contributions.tables.map((table) => (
              <RatesTable key={table.id} lang={lang} table={table} />
            ))}
            {page.contributions.points && page.contributions.points.length > 0 ? <FeatureGrid lang={lang} items={page.contributions.points} /> : null}
          </SectionBand>
        ) : null,
    },
    {
      key: "how-to",
      render: (tone) =>
        page.howTo.steps.length > 0 ? (
          <SectionBand id="how-to" tone={tone} heading={page.howTo.heading} lead={page.howTo.lead}>
            <StepsStrip lang={lang} steps={page.howTo.steps} stepLabel={ui.stepLabel} />
          </SectionBand>
        ) : null,
    },
    {
      key: "proof",
      render: (tone) =>
        proof && page.proof ? (
          <SectionBand id="proof" tone={tone} heading={page.proof.heading} lead={page.proof.lead}>
            <StoryFeature lang={lang} story={proof} playLabel={dictionary.play} />
          </SectionBand>
        ) : null,
    },
    {
      key: "trend",
      render: (tone) =>
        page.trend ? (
          <SectionBand id="trend" tone={tone} heading={page.trend.heading} lead={page.trend.lead} layout="split">
            <TrendBars lang={lang} bars={page.trend.bars} stamp={page.trend.stamp} note={page.trend.note} />
          </SectionBand>
        ) : null,
    },
    {
      key: "documents",
      render: (tone) =>
        page.documents.items.length > 0 ? (
          <SectionBand
            id="documents"
            tone={tone}
            heading={page.documents.heading}
            lead={page.documents.lead}
            action={
              page.documents.link ? (
                <QuietLink lang={lang} path={page.documents.link.path}>
                  {page.documents.link.label}
                </QuietLink>
              ) : undefined
            }
          >
            <DocumentList lang={lang} items={page.documents.items} />
          </SectionBand>
        ) : null,
    },
    {
      key: "faq",
      render: (tone) =>
        page.faq.items.length > 0 ? (
          <SectionBand id="faq" tone={tone} heading={page.faq.heading} lead={page.faq.lead} layout="split">
            <Faq lang={lang} items={page.faq.items} />
          </SectionBand>
        ) : null,
    },
    {
      key: "related",
      render: (tone) =>
        others.length > 0 ? (
          <SectionBand
            id="related"
            tone={tone}
            heading={page.related.heading}
            lead={page.related.lead}
            action={
              schemesNav ? (
                <QuietLink lang={lang} path={schemesNav.path}>
                  {schemesNav.label}
                </QuietLink>
              ) : undefined
            }
          >
            <CrossLinks lang={lang} links={others} />
          </SectionBand>
        ) : null,
    },
  ];
  const rendered = bands.map((band) => ({ key: band.key, node: band.render("light") })).filter((b) => b.node !== null);
  /* 8 Dec 2026: every section on white; the objects in them carry the surfaces (tint, ink, picture). */
  const tones: Tone[] = rendered.map(() => "light");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GovernmentService",
    name: scheme.name,
    description: page.meta.description,
    serviceType: scheme.name,
    areaServed: { "@type": "Country", name: "Rwanda" },
    provider: { "@type": "GovernmentOrganization", name: site.name, alternateName: site.shortName, url: "https://rssb.rw" },
  };

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        lang={lang}
        breadcrumbs={[
          { label: ui.breadcrumbHome, path: "/" },
          { label: ui.breadcrumbSchemes, path: "/schemes" },
        ]}
        pictogram={scheme.pictogram}
        eyebrow={scheme.name}
        title={page.hero.title}
        lead={page.hero.lead}
        actions={page.hero.actions}
        image={page.hero.image}
      />
      <NoticeBar lang={lang} notice={page.notice} label={ui.noticeLabel} />
      {bands
        .filter((band) => rendered.some((r) => r.key === band.key))
        .map((band, i) => (
          <React.Fragment key={band.key}>{band.render(tones[i])}</React.Fragment>
        ))}
    </main>
  );
}
