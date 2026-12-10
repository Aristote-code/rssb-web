import type { Metadata } from "next";
import { notFound } from "next/navigation";
import * as React from "react";
import { BigFigure } from "@/components/site/blocks/big-figure";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { Diagram } from "@/components/site/sections/diagram";
import { DocumentList } from "@/components/site/sections/document-list";
import { Faq } from "@/components/site/sections/faq";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { FeatureStack } from "@/components/site/sections/feature-stack";
import { NoticeBar } from "@/components/site/sections/notice-bar";
import { PageHero } from "@/components/site/sections/page-hero";
import { RatesTable } from "@/components/site/sections/rates-table";
import { SectionBand, type Tone } from "@/components/site/sections/section-band";
import { StepsCanvas } from "@/components/site/sections/steps-canvas";
import { StoryFeature, type StoryFeatureData } from "@/components/site/sections/story-feature";
import { TrendBars } from "@/components/site/sections/trend-bars";
import { PhoneDial } from "@/components/site/story/phone-dial";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { EjohezaStory } from "@/components/site/schemes/ejoheza-story";
import { HazardsStory } from "@/components/site/schemes/hazards-story";
import { MaternityStory } from "@/components/site/schemes/maternity-story";
import { MedicalStory } from "@/components/site/schemes/medical-story";
import { MutuelleStory } from "@/components/site/schemes/mutuelle-story";
import { PensionStory } from "@/components/site/schemes/pension-story";
import { schemes as seedSchemes } from "@/content/seed";
import {
  findPortalScreen,
  getFigure,
  getFigures,
  getImpactPageUi,
  getInvestment,
  getScheme,
  getSchemePageUi,
  getSchemes,
  getSiteSettings,
  getStories,
} from "@/lib/content";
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
 * surfaces, each section built from its Framer type (rollout E, section map): the numbers as S57 big
 * cards, half on photographs; who it covers as S27 paragraph cells; the benefits as the S19 feature
 * stack; the rates as the S38 comparison table beside the S58 chart card; the steps under one canvas
 * (S18); the answers open in two columns (S39) when there are six or fewer. Every word and fact comes
 * from the content layer.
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
  const howVisual = page.howTo.visual;
  const howScreen = howVisual && "portalId" in howVisual ? await findPortalScreen(lang, howVisual.portalId, howVisual.screenSrc) : undefined;
  const howImage = howVisual && "image" in howVisual ? { src: howVisual.image.src, alt: howVisual.image.alt, position: howVisual.position } : undefined;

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
            {/* S57 big-number cards: tall cards stepping down, half of them on photographs. */}
            <ul data-rise data-count={figures.length} aria-label={page.numbers.heading} className="site-big-cards">
              {figures.map((figure) => {
                const photo = page.numbers.photos?.find((p) => p.figureId === figure.id);
                return (
                  <li key={figure.id}>
                    <BigFigure
                      lang={lang}
                      figure={figure}
                      image={photo?.image ? { src: photo.image.src, position: photo.position } : undefined}
                      sizes="(min-width: 1248px) 300px, (min-width: 768px) 50vw, 100vw"
                      className="site-big-card"
                    />
                  </li>
                );
              })}
            </ul>
          </SectionBand>
        ) : null,
    },
    {
      key: "who",
      render: (tone) =>
        page.audience.items.length > 0 ? (
          <SectionBand id="who" tone={tone} heading={page.audience.heading} lead={page.audience.lead}>
            <FeatureGrid lang={lang} items={page.audience.items} variant="paragraph" />
          </SectionBand>
        ) : null,
    },
    {
      key: "benefits",
      render: (tone) =>
        page.benefits.rows.length > 0 ? (
          <SectionBand id="benefits" tone={tone} heading={page.benefits.heading} lead={page.benefits.lead}>
            {/* S19 feature stack: one card per benefit, its photo or diagram in the well, the list at the right. */}
            <FeatureStack
              lang={lang}
              id="benefit"
              listLabel={page.benefits.heading}
              items={page.benefits.rows.map((row) => ({
                id: row.id,
                title: row.title,
                body: row.body,
                check: row.check,
                ref: row.ref,
                image: row.image ? { src: row.image.src, alt: row.image.alt, position: row.imagePosition } : undefined,
                visual: !row.image && row.diagram ? <Diagram lang={lang} diagram={row.diagram} /> : undefined,
                points: row.points,
                link: row.link,
              }))}
            />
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
              <RatesTable key={table.id} lang={lang} table={table} variant={compactContributions ? "default" : "comparison"} />
            ))}
            {page.contributions.points && page.contributions.points.length > 0 ? <FeatureGrid lang={lang} items={page.contributions.points} variant="paragraph" /> : null}
          </SectionBand>
        ) : null,
    },
    {
      key: "how-to",
      render: (tone) =>
        page.howTo.steps.length > 0 ? (
          <SectionBand id="how-to" tone={tone} heading={page.howTo.heading} lead={page.howTo.lead}>
            <StepsCanvas lang={lang} steps={page.howTo.steps} stepLabel={ui.stepLabel} screen={howScreen} image={howScreen ? undefined : howImage} />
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
            <Faq lang={lang} items={page.faq.items} open />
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
  /* A scheme told as a story (8 Dec 2026) has its own sections, by its kind, then closes with the
     template's last five, unchanged. */
  const story = page.story;
  const templateBand = (key: string) => {
    const band = bands.find((b) => b.key === key);
    return band ? <React.Fragment key={key}>{band.render("light")}</React.Fragment> : null;
  };
  const closing = ["how-to", "proof", "documents", "faq", "related"].map(templateBand);
  const told = await (async (): Promise<React.ReactNode> => {
    if (!story) return null;
    switch (story.kind) {
      case "pension": {
        const minimum = await getFigure(lang, story.tiers.figureId);
        return <PensionStory lang={lang} page={page} figures={figures} minimum={minimum} closing={closing} />;
      }
      case "medical": {
        const network = await getFigure(lang, story.network.to.figureId);
        return <MedicalStory lang={lang} page={page} story={story} network={network} contributions={templateBand("contributions")} closing={closing} />;
      }
      case "mutuelle": {
        const copay = await getFigures(lang, story.copay.figureIds);
        return <MutuelleStory lang={lang} page={page} story={story} copay={copay} closing={closing} />;
      }
      case "maternity": {
        // The steps are drawn in the story's own claims band, with the documents to upload; the proof is not used.
        const told = await getFigures(lang, [...story.paid.lines.map((line) => line.figureId), story.paid.members.figureId]);
        const steps = <StepsCanvas lang={lang} steps={page.howTo.steps} stepLabel={ui.stepLabel} screen={howScreen} image={howScreen ? undefined : howImage} />;
        return <MaternityStory lang={lang} page={page} story={story} figures={told} steps={steps} closing={["documents", "faq", "related"].map(templateBand)} />;
      }
      case "hazards": {
        // The steps are the story's incident timeline; the proof is not used.
        const reserves = await getFigure(lang, story.reserves.figureId);
        return (
          <HazardsStory
            lang={lang}
            page={page}
            story={story}
            reserves={reserves}
            heading={page.numbers.heading}
            closing={["documents", "faq", "related"].map(templateBand)}
          />
        );
      }
      case "ejoheza": {
        // The curve is the audited savings series' points; the members beside it are figures.
        const investment = await getInvestment(lang);
        const series = investment.series.find((s) => s.id === story.growth.seriesId);
        const picked = story.growth.pointIds
          .map((id) => series?.points.find((p) => p.id === id))
          .filter((p): p is NonNullable<typeof p> => Boolean(p));
        const last = picked[picked.length - 1];
        const told = await getFigures(lang, story.growth.figures.map((f) => f.figureId));
        return (
          <EjohezaStory
            lang={lang}
            story={story}
            points={picked.map((p) => ({ id: p.id, value: p.value, display: p.display, asAt: p.asAt }))}
            pointStamp={last ? { asAt: last.asAt, source: last.source, sourceLong: last.sourceLong, check: Boolean(last.check), ref: last.ref } : undefined}
            figures={told}
            closing={closing}
          />
        );
      }
      default: {
        const unknown: never = story;
        return unknown;
      }
    }
  })();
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
        // EjoHeza's hero shows the product (S02): a phone dialling its short code instead of the photo,
        // which stays the page's Open Graph image.
        image={story?.kind === "ejoheza" ? undefined : page.hero.image}
        aside={story?.kind === "ejoheza" ? <PhoneDial code={story.dial.code} size="hero" typing /> : undefined}
        asideFoot={story?.kind === "ejoheza"}
      />
      <NoticeBar lang={lang} notice={page.notice} label={ui.noticeLabel} />
      <RiseIn />
      {story ? (
        told
      ) : (
        bands
          .filter((band) => rendered.some((r) => r.key === band.key))
          .map((band, i) => <React.Fragment key={band.key}>{band.render(tones[i])}</React.Fragment>)
      )}
    </main>
  );
}
