import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckMark } from "@/components/site/check-mark";
import { Container } from "@/components/site/container";
import { VideoPoster } from "@/components/site/media/video-poster";
import { Section } from "@/components/site/section";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { NumberStrip } from "@/components/site/sections/number-strip";
import { SectionBand } from "@/components/site/sections/section-band";
import { StoryList } from "@/components/site/sections/story-list";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Badge } from "@/components/ui/badge";
import { BreadcrumbItem, Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { stories as seedStories } from "@/content/seed";
import { getFigures, getImpactPageUi, getSchemes, getStories, getStoriesHub, getStory } from "@/lib/content";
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
    ...(scheme ? [{ id: scheme.id, title: scheme.name, line: scheme.outcome, path: `/schemes/${scheme.slug}`, pictogram: scheme.pictogram }] : []),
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
      <Section tone="light" aria-labelledby="page-title">
        <Container className="flex flex-col items-center gap-40">
          <header className="site-reading flex w-full flex-col gap-24">
            <Breadcrumbs parentsOnly>
              {trail.map((crumb) => (
                <BreadcrumbItem key={crumb.path} asChild>
                  <SiteLink lang={lang} path={crumb.path}>
                    {crumb.label}
                  </SiteLink>
                </BreadcrumbItem>
              ))}
            </Breadcrumbs>
            <h1 id="page-title" className="font-serif text-site-h1 text-primary">
              {story.summary} <CheckMark lang={lang} check={story.check} refId={story.ref} />
            </h1>
            {story.body ? <p className="text-site-lead text-secondary">{story.body}</p> : null}
          </header>

          <div className="site-story-media w-full">
            {story.videoId && story.poster ? (
              <VideoPoster
                videoId={story.videoId}
                title={story.videoTitle ?? story.title}
                poster={story.poster}
                playLabel={ui.playLabel}
                sizes="(min-width: 944px) 896px, 100vw"
                className="aspect-video rounded-xl"
              />
            ) : story.image ? (
              <figure className="flex flex-col gap-8">
                <div className="relative aspect-video overflow-hidden rounded-xl">
                  <Image src={story.image.src} alt={story.image.alt} fill priority sizes="(min-width: 944px) 896px, 100vw" className="object-cover" />
                </div>
                {story.image.credit ? <figcaption className="font-mono text-site-stamp text-muted">{story.image.credit}</figcaption> : null}
              </figure>
            ) : figures.length > 0 ? (
              <NumberStrip lang={lang} kind="figures" figures={figures} label={ui.storyNumbers} />
            ) : null}
          </div>

          <div className="site-reading flex w-full flex-col gap-40">
            <div className="flex flex-col gap-16 rounded-xl border border-default px-24 py-16 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-12">
                {story.logo ? <Image src={story.logo.src} alt="" width={story.logo.width} height={story.logo.height} className="h-40 w-auto" /> : null}
                <p className="flex flex-col">
                  <span className="text-content-accent text-primary">{story.who}</span>
                  {story.role ? <span className="text-caption-regular text-secondary">{story.role}</span> : null}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-12">
                <Badge variant="neutral" size="md">
                  {story.topic}
                </Badge>
                <SourceStamp lang={lang} asAt={story.date} source={story.source} />
              </div>
            </div>
            <div className="flex flex-col gap-24">
              {page.paragraphs.map((p, i) => (
                <p key={p.id} className={i === 0 ? "text-site-lead text-primary" : "text-site-lead text-secondary"}>
                  {p.text} <CheckMark lang={lang} check={p.check} refId={p.ref} />
                </p>
              ))}
            </div>
            {page.task ? (
              <div className="flex">
                <Button asChild variant="primary" size="lg" trailingIcon="arrow-right">
                  <SiteLink lang={lang} path={page.task.path}>
                    {page.task.label}
                  </SiteLink>
                </Button>
              </div>
            ) : null}
          </div>
        </Container>
      </Section>

      {figures.length > 0 && (story.videoId || story.image) ? (
        <SectionBand id="numbers" tone="subtle" heading={ui.storyNumbers}>
          <NumberStrip lang={lang} kind="figures" figures={figures} label={ui.storyNumbers} />
        </SectionBand>
      ) : null}

      {related.length > 0 ? (
        <SectionBand id="related" tone="light" heading={scheme ? ui.storyScheme : ui.storyRelated}>
          <CrossLinks lang={lang} links={related} />
        </SectionBand>
      ) : null}

      <SectionBand id="more" tone="subtle" heading={ui.storyMore}>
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
