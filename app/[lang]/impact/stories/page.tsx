import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { NumberStrip } from "@/components/site/sections/number-strip";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { StoryFeature } from "@/components/site/sections/story-feature";
import { StoryList } from "@/components/site/sections/story-list";
import { getFigures, getImpactOverview, getImpactPageUi, getStories, getStoriesHub } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { meta } = await getStoriesHub(lang);
  return pageMetadata(lang, "/impact/stories", meta);
}

/**
 * The stories hub (SITEMAP T7, PATTERNS §5): Framer's featured story card (the outcome, then RSSB's
 * pensioner video), the four-cell strip of one stamped number per story, then a ruled list of the other
 * public stories, each row an outcome, filterable by scheme. Only stories that can be published today
 * (stories.md: RSSB's own videos, a company fact, two story ideas told with public figures).
 */
export default async function StoriesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [hub, stories, ui, overview, figures] = await Promise.all([getStoriesHub(lang), getStories(lang), getImpactPageUi(lang), getImpactOverview(lang), getFigures(lang)]);
  const featured = stories.find((s) => s.id === hub.featuredId);
  const others = stories.filter((s) => s.id !== hub.featuredId && s.page);
  const trail = [
    { label: ui.breadcrumbHome, path: "/" },
    { label: ui.breadcrumbImpact, path: "/impact" },
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: hub.meta.title,
      description: hub.meta.description,
      hasPart: stories.filter((s) => s.page).map((s) => ({ "@type": "Article", headline: s.summary, url: `https://rssb.rw/${lang}/impact/stories/${s.slug}` })),
    },
    breadcrumbJsonLd(lang, trail, { label: hub.meta.title, path: "/impact/stories" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} breadcrumbs={trail} title={hub.hero.title} lead={hub.hero.lead} />

      {featured ? (
        <Section tone="light">
          <RiseIn />
          <Container className="flex flex-col gap-24">
            <StoryFeature
              lang={lang}
              headingLevel={2}
              playLabel={ui.playLabel}
              story={{
                id: featured.id,
                topic: featured.topic,
                title: featured.summary,
                body: featured.body,
                who: featured.who,
                role: featured.role,
                date: featured.date,
                source: featured.source,
                check: featured.check,
                videoId: featured.videoId,
                videoTitle: featured.videoTitle ?? featured.title,
                poster: featured.poster,
                link: featured.page ? { label: ui.readStory, path: `/impact/stories/${featured.slug}` } : undefined,
              }}
            />
            <NumberStrip lang={lang} kind="sentences" cells={hub.strip} className="lg:!grid-cols-4" />
          </Container>
        </Section>
      ) : null}

      <SectionBand id="stories" tone="light" heading={hub.list.heading} lead={hub.list.lead}>
        <StoryList
          lang={lang}
          items={others.map((s) => ({
            id: s.id,
            outcome: s.summary,
            who: s.who,
            role: s.role,
            topic: s.topic,
            topicId: s.topicId,
            date: s.date,
            path: `/impact/stories/${s.slug}`,
            image: s.poster ?? s.image ? { src: (s.poster ?? s.image)!.src } : undefined,
            logo: s.logo ? { src: s.logo.src, width: s.logo.width, height: s.logo.height } : undefined,
            figure: figures.find((f) => f.id === s.figureIds[0]),
          }))}
          variant="cards"
          topics={hub.topics.map((t) => ({ value: t.id, label: t.name }))}
          labels={{
            filter: hub.list.filterLabel,
            topic: hub.list.topicLabel,
            countOne: hub.list.countOne,
            countOther: hub.list.countOther,
            clearAll: hub.list.clearLabel,
            empty: hub.list.emptyLabel,
            read: hub.list.readLabel,
          }}
        />
      </SectionBand>

      <SectionBand id="explore" tone="light" heading={overview.explore.heading}>
        <CrossLinks
          lang={lang}
          links={overview.doors.items.filter((d) => d.id !== "stories").map((d) => ({ id: d.id, title: d.title, line: d.line, path: d.path }))}
        />
      </SectionBand>
    </main>
  );
}
