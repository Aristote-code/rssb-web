import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoverRows } from "@/components/site/life/cover-rows";
import { LifeHero } from "@/components/site/life/life-hero";
import { LifeStoryView } from "@/components/site/life/life-story";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { MomentNav } from "@/components/site/sections/moment-nav";
import { SectionBand } from "@/components/site/sections/section-band";
import { StepsCanvas } from "@/components/site/sections/steps-canvas";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { StoryFeature } from "@/components/site/sections/story-feature";
import { StoryMotion } from "@/components/site/story/story-motion";
import { lifeMoments as seedMoments } from "@/content/seed";
import { getAudiencePageUi, getLifeMoment, getLifeMoments, getSchemes, getServicePageUi, getSiteSettings, getStories } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { getLanguage, href, isLang, languages } from "@/lib/i18n";

export const dynamicParams = false;

/** The six life-moment pages in every language (the [lang] layout supplies the languages). */
export function generateStaticParams() {
  return seedMoments.filter((m) => m.page).map((m) => ({ slug: m.slug }));
}

type Params = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const moment = await getLifeMoment(lang, slug);
  if (!moment?.page) return {};
  const { meta, hero } = moment.page;
  const path = `/life/${moment.slug}`;
  return {
    title: meta.title,
    description: meta.description,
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
 * A life-moment page (SITEMAP T6, Wabi's life cards): human and short. The hero carries the
 * homepage lifeline on, with this stage filled and its neighbours linked; then what RSSB does for you
 * now (a row per scheme with the one figure or rule that matters), what to do in order (each step to
 * its service page), the facts people miss, a public story where the library has one (the ink object on
 * white, so it never meets the dark hero's tone twice), and the stage before and after as two picture doors. The help band closes the page in the footer. Every word and fact comes from the
 * content layer.
 */
export default async function LifeMomentPage({ params }: Params) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const [moment, moments, schemes, stories, ui, serviceUi, site] = await Promise.all([
    getLifeMoment(lang, slug),
    getLifeMoments(lang),
    getSchemes(lang),
    getStories(lang),
    getAudiencePageUi(lang),
    getServicePageUi(lang),
    getSiteSettings(lang),
  ]);
  if (!moment?.page) notFound();
  const page = moment.page;
  const dictionary = getDictionary(lang);
  const navItems = moments.map((m) => ({ id: m.id, slug: m.slug, title: m.title, icon: m.icon, image: m.page?.hero.image ? { src: m.page.hero.image.src } : undefined }));
  const navLabels = { moments: ui.momentsLabel, previous: ui.previousLabel, next: ui.nextLabel, current: ui.currentLabel };
  const cover = (page.cover?.items ?? []).map((item) => ({ ...item, pictogram: schemes.find((s) => s.id === item.schemeId)?.pictogram }));
  const story = page.storyId ? stories.find((s) => s.id === page.storyId) : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.meta.title,
    description: page.meta.description,
    about: moment.schemes.map((name) => ({ "@type": "GovernmentService", name })),
    publisher: { "@type": "GovernmentOrganization", name: site.name, alternateName: site.shortName, url: "https://rssb.rw" },
  };

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <LifeHero
        lang={lang}
        breadcrumbs={[
          { label: ui.breadcrumbHome, path: "/" },
          { label: serviceUi.breadcrumbServices, path: "/services" },
        ]}
        eyebrow={moment.title}
        title={page.hero.title}
        lead={page.hero.lead}
        image={page.hero.image}
        position={page.hero.position}
        line={<MomentNav lang={lang} moments={navItems} currentId={moment.id} labels={navLabels} inverse />}
      />
      <RiseIn />
      {page.story ? (
        <>
          <StoryMotion />
          <LifeStoryView lang={lang} story={page.story} context={{ stories, playLabel: dictionary.play }} />
        </>
      ) : null}
      {page.cover ? (
        <SectionBand id="cover" tone="light" heading={page.cover.heading} lead={page.cover.lead}>
          <CoverRows lang={lang} items={cover} />
        </SectionBand>
      ) : null}
      {page.steps ? (
        <SectionBand id="what-to-do" tone="light" heading={page.steps.heading} lead={page.steps.lead}>
          <StepsCanvas lang={lang} steps={page.steps.items} stepLabel={ui.stepLabel} />
        </SectionBand>
      ) : null}
      {story ? (
        <SectionBand id="story" tone="light" heading={page.storyHeading ?? ui.storyHeading}>
          <StoryFeature
            lang={lang}
            playLabel={dictionary.play}
            story={{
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
            }}
          />
        </SectionBand>
      ) : null}
      {page.goodToKnow ? (
        <SectionBand id="good-to-know" tone="light" heading={page.goodToKnow.heading} lead={page.goodToKnow.lead}>
          <FeatureGrid lang={lang} items={page.goodToKnow.items} variant="paragraph" />
        </SectionBand>
      ) : null}
      <SectionBand id="moments" tone="light" heading={ui.momentsLabel}>
        <MomentNav lang={lang} moments={navItems} currentId={moment.id} labels={navLabels} variant="cards" />
      </SectionBand>
    </main>
  );
}
