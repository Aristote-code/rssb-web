import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BigFigure } from "@/components/site/blocks/big-figure";
import { CardName } from "@/components/site/blocks/arrow";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { CheckMark } from "@/components/site/check-mark";
import { Container } from "@/components/site/container";
import { VideoPoster } from "@/components/site/media/video-poster";
import { Section } from "@/components/site/section";
import { SiteLink } from "@/components/site/site-link";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { StoryList } from "@/components/site/sections/story-list";
import { stories as seedStories } from "@/content/seed";
import { getFigures, getImpactPageUi, getSchemes, getStories, getStoriesHub, getStory } from "@/lib/content";
import { cn } from "@/lib/cn";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export const dynamicParams = false;

/** A page for every story that has one, in every language (the [lang] layout supplies the languages). */
export function generateStaticParams() {
  return seedStories.filter((s) => s.page).map((s) => ({ slug: s.slug }));
}

type Params = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const story = await getStory(lang, slug);
  if (!story?.page) return {};
  const image = story.poster ?? story.image;
  return pageMetadata(lang, `/impact/stories/${story.slug}`, story.page.meta, image);
}

/**
 * A story page (SITEMAP T7, PATTERNS §5.5, Framer's Zapier story): the outcome as the headline in the 648
 * column, who it is about and the scheme in a fact bar, RSSB's video (a poster that loads the player on
 * press) or a photo at 896, three short paragraphs from the library only, a three-number strip, the scheme
 * and the one task the reader most likely wants, then more stories. No quotes: none is published.
 */
export default async function StoryPage({ params }: Params) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const [story, stories, ui, hub, schemes] = await Promise.all([getStory(lang, slug), getStories(lang), getImpactPageUi(lang), getStoriesHub(lang), getSchemes(lang)]);
  if (!story?.page) notFound();
  const page = story.page;
  const figures = await getFigures(lang, story.figureIds);
  const scheme = page.schemeId ? schemes.find((s) => s.id === page.schemeId) : undefined;
  const others = stories.filter((s) => s.id !== story.id && s.page);
  const trail = [
    { label: ui.breadcrumbHome, path: "/" },
    { label: ui.breadcrumbImpact, path: "/impact" },
    { label: ui.breadcrumbStories, path: "/impact/stories" },
  ];
  const path = `/impact/stories/${story.slug}`;

  const related = [
    ...(scheme ? [{ id: scheme.id, title: scheme.name, line: scheme.outcome, path: `/schemes/${scheme.slug}` }] : []),
    ...(page.links ?? []).map((l) => ({ id: l.path, title: l.label, line: "", path: l.path })),
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: story.summary,
      description: page.meta.description,
      datePublished: story.sortDate,
      about: story.who,
      publisher: { "@type": "GovernmentOrganization", name: "Rwanda Social Security Board", url: "https://rssb.rw" },
      ...(story.videoId ? { video: { "@type": "VideoObject", name: story.videoTitle, embedUrl: `https://www.youtube-nocookie.com/embed/${story.videoId}`, thumbnailUrl: `https://rssb.rw${story.poster?.src}`, uploadDate: story.sortDate } } : {}),
    },
    breadcrumbJsonLd(lang, trail, { label: story.title, path }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero
        lang={lang}
        layout="story"
        breadcrumbs={trail}
        title={story.summary}
        titleMark={<CheckMark lang={lang} check={story.check} refId={story.ref} />}
        lead={story.body}
        meta={
          <>
            {story.topic} · {story.date} · {story.source}
          </>
        }
        image={!story.videoId && story.image ? story.image : undefined}
        visual={
          story.videoId && story.poster ? (
            <div className="site-story-film">
              <VideoPoster
                videoId={story.videoId}
                title={story.videoTitle ?? story.title}
                poster={story.poster}
                playLabel={ui.playLabel}
                play="round"
                sizes="(min-width: 944px) 896px, 100vw"
                className="aspect-video site-r-card"
              />
            </div>
          ) : undefined
        }
      />
      <RiseIn />

      {figures.length > 0 ? (
        <Section tone="light" aria-label={ui.storyNumbers}>
          <Container>
            <ul data-rise aria-label={ui.storyNumbers} className={cn("grid gap-8", figures.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3")}>
              {figures.map((figure) => (
                <li key={figure.id}>
                  <BigFigure lang={lang} figure={figure} className="site-number-cell" />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <Section tone="light" className={figures.length > 0 ? "pt-0 md:pt-0" : undefined}>
        <Container className="flex flex-col items-center gap-48">
          <div className="site-reading-col flex w-full flex-col gap-24">
            {page.paragraphs.map((p, i) => (
              <p key={p.id} className={i === 0 ? "text-site-lead text-primary" : "text-site-lead text-secondary"}>
                {p.text} <CheckMark lang={lang} check={p.check} refId={p.ref} />
              </p>
            ))}
          </div>
          {/* S46 inline card: one tint card, the whole card the link to the task (no button inside a card). */}
          {(() => {
            const who = (
              <span className="flex items-center gap-16">
                {story.logo ? (
                  <span className="flex h-48 w-48 shrink-0 items-center justify-center overflow-hidden rounded-md bg-surface p-4">
                    <Image src={story.logo.src} alt="" width={story.logo.width} height={story.logo.height} className="h-full w-auto object-contain" />
                  </span>
                ) : null}
                <span className="flex flex-col gap-4">
                  <span className="site-title-sm text-primary">{story.who}</span>
                  <span className="text-content-regular text-secondary">{story.role ?? story.topic}</span>
                </span>
              </span>
            );
            const card = "site-reading-col site-tint site-r-card flex w-full flex-col gap-16 p-24 md:flex-row md:items-center md:justify-between md:gap-24 lg:p-32";
            return page.task ? (
              <aside aria-label={ui.storyTask} className="flex w-full justify-center">
                <SiteLink lang={lang} path={page.task.path} className={`${card} site-focus-inset group`}>
                  {who}
                  <span className="shrink-0 text-content-accent text-primary">
                    <CardName>{page.task.label}</CardName>
                  </span>
                </SiteLink>
              </aside>
            ) : (
              <aside aria-label={ui.storyTask} className={card}>
                {who}
              </aside>
            );
          })()}
        </Container>
      </Section>

      {related.length > 0 ? (
        <SectionBand id="related" tone="light" heading={scheme ? ui.storyScheme : ui.storyRelated}>
          <CrossLinks lang={lang} links={related} />
        </SectionBand>
      ) : null}

      <SectionBand id="more" tone="light" heading={ui.storyMore}>
        <StoryList
          lang={lang}
          filter={false}
          items={others.map((s) => ({ id: s.id, outcome: s.summary, who: s.who, role: s.role, topic: s.topic, topicId: s.topicId, date: s.date, path: `/impact/stories/${s.slug}` }))}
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
    </main>
  );
}
