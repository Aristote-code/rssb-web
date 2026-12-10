import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CardName } from "@/components/site/blocks/arrow";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { ArticleBody } from "@/components/site/sections/article-body";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { SiteLink } from "@/components/site/site-link";
import { news as seedNews } from "@/content/seed";
import { getFigures, getNews, getNewsArticle, getNewsPage, getResourcesPageUi, getSiteSettings } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { newsPath } from "@/lib/news";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export const dynamicParams = false;

/** An article for every news entry that has one, in every language. */
export function generateStaticParams() {
  return seedNews.filter((n) => n.slug && n.article).map((n) => ({ slug: n.slug as string }));
}

type Params = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const item = await getNewsArticle(lang, slug);
  if (!item?.article) return {};
  return pageMetadata(lang, `/news/${slug}`, item.article.meta);
}

/**
 * A news article (SITEMAP T10 › Article, the T7 reading column): the date and topic, the headline as H1,
 * then the article (lead, paragraphs, the figures it names with their stamps, the sources), what it means
 * for members as ruled points, where to go next, and the latest other news.
 */
export default async function NewsArticlePage({ params }: Params) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const [item, all, page, ui, site] = await Promise.all([getNewsArticle(lang, slug), getNews(lang), getNewsPage(lang), getResourcesPageUi(lang), getSiteSettings(lang)]);
  if (!item?.article) notFound();
  const article = item.article;
  const figures = article.figureIds?.length ? await getFigures(lang, article.figureIds) : [];
  const topic = page.topics.find((t) => t.id === item.topicId)?.name;
  const more = all.filter((n) => n.id !== item.id && n.article && !n.upcoming).slice(0, 3);
  const path = `/news/${slug}`;
  const trail = [
    { label: ui.breadcrumbHome, path: "/" },
    { label: ui.article.breadcrumbNews, path: "/news" },
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: article.meta.title,
      description: article.meta.description,
      datePublished: item.sortDate,
      publisher: { "@type": "GovernmentOrganization", name: site.name, url: "https://rssb.rw" },
      citation: article.sources.map((s) => `${s.label}, ${s.date}`),
    },
    breadcrumbJsonLd(lang, trail, { label: item.title, path }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero
        lang={lang}
        layout="story"
        breadcrumbs={trail}
        title={article.meta.title}
        lead={item.summary}
        meta={
          <>
            <time dateTime={item.sortDate}>{item.date}</time> · {item.source}
            {topic ? ` · ${topic}` : null}
          </>
        }
        image={article.image}
      />
      <RiseIn />
      <Section tone="light">
        <Container className="flex flex-col items-center">
          <div className="w-full">
            <ArticleBody lang={lang} article={article} figures={figures} ownFigures={article.figures} numbersLabel={ui.article.numbers} sourcesLabel={ui.article.sources} />
          </div>
        </Container>
      </Section>

      <SectionBand id="meaning" tone="light" className="pt-0 md:pt-0" heading={article.meaning.heading}>
        <FeatureGrid lang={lang} items={article.meaning.items} />
      </SectionBand>

      {more.length > 0 ? (
        <SectionBand
          id="more"
          tone="light"
          heading={ui.article.more}
          action={
            <QuietLink lang={lang} path="/news">
              {page.meta.title}
            </QuietLink>
          }
        >
          <ul className="site-tint-grid site-r-card">
            {more.map((n) => (
              <li key={n.id} className="flex">
                <SiteLink lang={lang} path={newsPath(n)} className="site-tint site-row-cell site-focus-inset group grid w-full gap-8 md:grid-cols-12 md:gap-24">
                  <span className="text-caption-regular tabular-nums text-secondary md:col-span-2 md:pt-4">
                    <time>{n.date}</time>
                  </span>
                  <span className="flex min-w-0 flex-col gap-8 md:col-span-10">
                    <span className="site-title-sm text-primary">
                      <CardName>{n.title}</CardName>
                    </span>
                    <span className="site-clamp-2 text-content-regular text-secondary">{n.summary}</span>
                  </span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </SectionBand>
      ) : null}
      {article.links.length > 0 ? (
        <SectionBand id="next" tone="light" heading={ui.article.next}>
          <CrossLinks lang={lang} links={article.links.map((l) => ({ id: l.path, title: l.label, line: l.line ?? "", path: l.path }))} />
        </SectionBand>
      ) : null}

    </main>
  );
}
