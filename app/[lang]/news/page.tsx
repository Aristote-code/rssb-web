import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CardName } from "@/components/site/blocks/arrow";
import { isLongFigure } from "@/components/site/blocks/big-figure";
import { PictureCard } from "@/components/site/blocks/picture-card";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { SiteLink } from "@/components/site/site-link";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { NewsFeed } from "@/components/site/sections/news-feed";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { getFigures, getNews, getNewsPage, getResourcesPageUi } from "@/lib/content";
import { cn } from "@/lib/cn";
import { isLang } from "@/lib/i18n";
import { newsPath } from "@/lib/news";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, "/news", (await getNewsPage(lang)).meta);
}

/**
 * News and updates (SITEMAP T10, PATTERNS T10, Framer Updates): a short title and line, then the dated feed,
 * newest first (what is coming up at the top), filterable by topic, each entry its date, topic, headline,
 * one or two lines and source; older entries behind "Show older updates" once scripts run. Milestones
 * before 2020 live on the history page.
 */
export default async function NewsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, ui, news, allFigures] = await Promise.all([getNewsPage(lang), getResourcesPageUi(lang), getNews(lang), getFigures(lang)]);
  const feed = news.filter((n) => n.sortDate >= page.since);
  // S53: the newest article leads, with its key number (or its photo); the next four sit beside it.
  const featured = feed.find((n) => n.article && n.slug && !n.upcoming);
  const side = feed.filter((n) => n !== featured && !n.upcoming).slice(0, 4);
  const leadIds = new Set([featured?.id, ...side.map((n) => n.id)]);
  const leadFigure = (() => {
    const a = featured?.article;
    if (!a) return undefined;
    const f = a.figureIds?.map((id) => allFigures.find((x) => x.id === id)).find(Boolean);
    if (f) return { value: f.value, label: f.label, asAt: f.asAt, source: f.source, check: f.check };
    const own = a.figures?.[0];
    return own ? { value: own.value, label: own.label, asAt: own.stamp.asAt, source: own.stamp.source, check: own.check } : undefined;
  })();
  const topicName = (id: string) => page.topics.find((t) => t.id === id)?.name ?? id;
  const items = feed.filter((n) => !leadIds.has(n.id)).map((n) => ({
    id: n.id,
    title: n.title,
    summary: n.summary,
    date: n.date,
    source: n.source,
    topicId: n.topicId,
    topic: topicName(n.topicId),
    upcoming: n.upcoming,
    path: n.slug || n.path ? newsPath(n) : undefined,
    article: Boolean(n.article),
  }));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: page.meta.title,
      description: page.meta.description,
      hasPart: feed
        .filter((n) => n.article && n.slug)
        .map((n) => ({ "@type": "NewsArticle", headline: n.title, datePublished: n.sortDate, url: `https://rssb.rw/${lang}/news/${n.slug}` })),
    },
    breadcrumbJsonLd(lang, [{ label: ui.breadcrumbHome, path: "/" }], { label: page.meta.title, path: "/news" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]} title={page.hero.title} lead={page.hero.lead} />
      <RiseIn />
      {featured ? (
        <Section tone="light" aria-label={page.hero.title}>
          <Container>
            <div className="site-news-lead grid gap-8">
              {featured.article?.image ? (
                <PictureCard lang={lang} path={newsPath(featured)} image={{ src: featured.article.image.src }} sizes="(min-width: 1024px) 728px, 100vw" className="site-news-feature gap-12">
                  <p className="text-caption-regular site-on-dark-faint">
                    {featured.date} · {featured.source}
                  </p>
                  <h2 className="site-title-xl site-measure-narrow site-on-dark">
                    <CardName>{featured.title}</CardName>
                  </h2>
                  <p className="site-measure-narrow text-content-regular site-on-dark-soft">{featured.summary}</p>
                </PictureCard>
              ) : (
                <SiteLink lang={lang} path={newsPath(featured)} className="site-ink site-news-feature site-r-card group flex flex-col justify-between gap-40 p-24 focus-visible:focus-ring lg:p-40">
                  <p className="text-caption-regular site-on-dark-faint">
                    {featured.date} · {featured.source}
                  </p>
                  <span className="flex flex-col gap-16">
                    {leadFigure ? (
                      <span className="flex flex-col gap-8">
                        <span className={cn("site-number-value site-on-dark", isLongFigure(leadFigure.value) && "site-number-value-long")}>{leadFigure.value}</span>
                        <span className="site-measure-narrow text-content-regular site-on-dark-soft">{leadFigure.label}</span>
                        <QuietStamp lang={lang} asAt={leadFigure.asAt} source={leadFigure.source} check={leadFigure.check} />
                      </span>
                    ) : null}
                    <h2 className="site-title-xl site-measure-narrow pt-16 site-on-dark">
                      <CardName>{featured.title}</CardName>
                    </h2>
                    <span className="site-measure-narrow text-content-regular site-on-dark-soft">{featured.summary}</span>
                  </span>
                </SiteLink>
              )}
              <ul data-rise className="site-news-side site-r-card">
                {side.map((n) => {
                  const inner = (
                    <>
                      <span className="text-caption-regular tabular-nums text-secondary">
                        {n.date} · {n.source}
                      </span>
                      <h2 className="site-title-sm text-primary">{n.slug || n.path ? <CardName>{n.title}</CardName> : n.title}</h2>
                      <span className="site-clamp-2 text-content-regular text-secondary">{n.summary}</span>
                    </>
                  );
                  return (
                    <li key={n.id} className="flex">
                      {n.slug || n.path ? (
                        <SiteLink lang={lang} path={newsPath(n)} className="site-tint site-cell site-focus-inset group flex w-full flex-col justify-end gap-8">
                          {inner}
                        </SiteLink>
                      ) : (
                        <div className="site-tint site-cell flex w-full flex-col justify-end gap-8">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Container>
        </Section>
      ) : null}
      <Section tone="light" aria-labelledby="page-title" className="pt-0 md:pt-0">
        <Container className="flex flex-col gap-40">
          <NewsFeed
            lang={lang}
            items={items}
            topics={page.topics.map((t) => ({ value: t.id, label: t.name }))}
            labels={page.labels}
            headingLevel={2}
          />
          <SiteLink lang={lang} path={page.older.link.path} className="site-tint site-cell site-r-card site-focus-inset group flex flex-col gap-8">
            <span className="site-title-sm text-primary">
              <CardName>{page.older.link.label}</CardName>
            </span>
            <span className="text-content-regular text-secondary">{page.older.text}</span>
          </SiteLink>
        </Container>
      </Section>
      <SectionBand id="explore" tone="light" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
