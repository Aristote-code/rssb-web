import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { ArticleBody } from "@/components/site/sections/article-body";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { SectionBand } from "@/components/site/sections/section-band";
import { SiteLink } from "@/components/site/site-link";
import { Badge } from "@/components/ui/badge";
import { BreadcrumbItem, Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Link } from "@/components/ui/link";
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
      <Section tone="light" aria-labelledby="page-title">
        <Container className="flex flex-col gap-48">
          <header className="flex flex-col gap-24">
            <Breadcrumbs parentsOnly>
              {trail.map((crumb) => (
                <BreadcrumbItem key={crumb.path} asChild>
                  <SiteLink lang={lang} path={crumb.path}>
                    {crumb.label}
                  </SiteLink>
                </BreadcrumbItem>
              ))}
            </Breadcrumbs>
            <p className="flex flex-wrap items-center gap-12">
              <span className="font-mono text-site-stamp tabular-nums text-secondary">
                {ui.article.published} <time dateTime={item.sortDate}>{item.date}</time>
              </span>
              {topic ? (
                <Badge variant="neutral" size="sm">
                  {topic}
                </Badge>
              ) : null}
            </p>
            <h1 id="page-title" className="site-measure font-serif text-site-h1 text-primary">
              {article.meta.title}
            </h1>
          </header>
          {article.image ? (
            <figure className="site-measure-wide flex flex-col gap-12">
              <div className="relative aspect-video overflow-hidden rounded-xl">
                <Image src={article.image.src} alt={article.image.alt} fill priority sizes="(min-width: 816px) 768px, 100vw" className="object-cover" />
              </div>
              {article.image.credit ? <figcaption className="text-caption-regular text-muted">{article.image.credit}</figcaption> : null}
            </figure>
          ) : null}
          <ArticleBody lang={lang} article={article} figures={figures} ownFigures={article.figures} numbersLabel={ui.article.numbers} sourcesLabel={ui.article.sources} />
        </Container>
      </Section>

      <SectionBand id="meaning" tone="subtle" heading={article.meaning.heading}>
        <FeatureGrid lang={lang} items={article.meaning.items} />
      </SectionBand>

      {article.links.length > 0 ? (
        <SectionBand id="next" tone="light" heading={ui.article.next}>
          <CrossLinks lang={lang} links={article.links.map((l) => ({ id: l.path, title: l.label, line: l.line ?? "", path: l.path }))} />
        </SectionBand>
      ) : null}

      {more.length > 0 ? (
        <SectionBand
          id="more"
          tone="light"
          className="pt-0 md:pt-0"
          heading={ui.article.more}
          action={
            <Link asChild variant="standalone" size="md" arrow="forward">
              <SiteLink lang={lang} path="/news">
                {page.meta.title}
              </SiteLink>
            </Link>
          }
        >
          <ul className="flex flex-col border-b border-default">
            {more.map((n) => (
              <li key={n.id} className="grid gap-8 border-t border-default py-24 md:grid-cols-12 md:items-baseline md:gap-24">
                <p className="font-mono text-site-stamp tabular-nums text-muted md:col-span-2">
                  <time>{n.date}</time>
                </p>
                <h3 className="text-highlight-medium text-primary md:col-span-6">
                  <SiteLink
                    lang={lang}
                    path={newsPath(n)}
                    className="rounded-sm underline-offset-4 transition-colors duration-site-quick ease-site hover:text-link hover:underline focus-visible:focus-ring"
                  >
                    {n.title}
                  </SiteLink>
                </h3>
                <p className="text-content-regular text-secondary md:col-span-4">{n.summary}</p>
              </li>
            ))}
          </ul>
        </SectionBand>
      ) : null}
    </main>
  );
}
