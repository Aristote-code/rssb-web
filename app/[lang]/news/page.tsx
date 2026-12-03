import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { NewsFeed } from "@/components/site/sections/news-feed";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { SiteLink } from "@/components/site/site-link";
import { Link } from "@/components/ui/link";
import { getNews, getNewsPage, getResourcesPageUi } from "@/lib/content";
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
  const [page, ui, news] = await Promise.all([getNewsPage(lang), getResourcesPageUi(lang), getNews(lang)]);
  const feed = news.filter((n) => n.sortDate >= page.since);
  const topicName = (id: string) => page.topics.find((t) => t.id === id)?.name ?? id;
  const items = feed.map((n) => ({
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
      <PageHero lang={lang} tone="light" breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]} title={page.hero.title} lead={page.hero.lead} />
      <Section tone="light" aria-labelledby="page-title" className="pt-0 md:pt-0">
        <Container className="flex flex-col gap-40">
          <NewsFeed
            lang={lang}
            items={items}
            topics={page.topics.map((t) => ({ value: t.id, label: t.name }))}
            labels={page.labels}
            headingLevel={2}
          />
          <div className="flex flex-col gap-12 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-content-regular text-secondary">{page.older.text}</p>
            <Link asChild variant="standalone" size="md" arrow="forward">
              <SiteLink lang={lang} path={page.older.link.path}>
                {page.older.link.label}
              </SiteLink>
            </Link>
          </div>
        </Container>
      </Section>
      <SectionBand id="explore" tone="subtle" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
