import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BigNumber } from "@/components/site/sections/big-number";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { DoorCards } from "@/components/site/sections/door-cards";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { CardName } from "@/components/site/blocks/arrow";
import { BigFigure } from "@/components/site/blocks/big-figure";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { SiteLink } from "@/components/site/site-link";
import { getFigures, getImpactOverview, getImpactPageUi, getNews, getProjects, getSiteSettings } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { newsPath } from "@/lib/news";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { meta } = await getImpactOverview(lang);
  return pageMetadata(lang, "/impact", meta);
}

/**
 * The Impact overview (SITEMAP T16): one sentence about what RSSB's work adds up to, and the one number
 * (assets under management, stamped) at display size in the dark hero; four large doors (investment, key
 * figures, stories, reforms), each with a photo or one stamped figure; four results in a ruled strip; the
 * four reform and project pages; the latest dated items; then the other sections. The help band closes the
 * page in the footer.
 */
export default async function ImpactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, ui, figures, news, projects, site] = await Promise.all([
    getImpactOverview(lang),
    getImpactPageUi(lang),
    getFigures(lang),
    getNews(lang),
    getProjects(lang),
    getSiteSettings(lang),
  ]);
  const big = figures.find((f) => f.id === page.hero.bigNumber.figureId);
  const latest = page.latest.newsIds.map((id) => news.find((n) => n.id === id)).filter((n): n is (typeof news)[number] => Boolean(n));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: page.meta.title,
      description: page.meta.description,
      publisher: { "@type": "GovernmentOrganization", name: site.name, url: "https://rssb.rw" },
      hasPart: page.doors.items.map((d) => ({ "@type": "WebPage", name: d.title, url: `https://rssb.rw/${lang}${d.path}` })),
    },
    breadcrumbJsonLd(lang, [{ label: ui.breadcrumbHome, path: "/" }], { label: page.meta.title, path: "/impact" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]} title={page.hero.title} lead={page.hero.lead}>
        <BigNumber lang={lang} figure={big} line={page.hero.bigNumber.line} link={page.hero.bigNumber.link} />
      </PageHero>

      <RiseIn />
      <SectionBand id="doors" tone="light" heading={page.doors.heading} lead={page.doors.lead}>
        <div data-rise className="contents">
          <DoorCards lang={lang} items={page.doors.items} figures={figures} />
        </div>
      </SectionBand>

      {/* S57 big-number cards: four tall cards stepping down, two of them on photographs. */}
      <SectionBand id="results" tone="light" heading={page.outcomes.heading} lead={page.outcomes.lead}>
        <ul data-rise data-count={page.outcomes.cells.length} aria-label={page.outcomes.heading} className="site-big-cards">
          {page.outcomes.cells.map((cell) => {
            const photo = page.outcomes.photos?.find((p) => p.cellId === cell.id);
            return (
              <li key={cell.id}>
                <BigFigure
                  lang={lang}
                  figure={{ id: cell.id, value: cell.value, label: cell.text, asAt: cell.stamp.asAt, source: cell.stamp.source, sourceLong: cell.stamp.sourceLong, check: cell.stamp.check, ref: cell.ref }}
                  labelCheck={cell.check}
                  image={photo ? { src: photo.image.src, position: photo.position } : undefined}
                  sizes="(min-width: 1248px) 300px, (min-width: 768px) 50vw, 100vw"
                  path={cell.path}
                  className="site-big-card"
                />
              </li>
            );
          })}
        </ul>
      </SectionBand>

      <SectionBand id="reforms" tone="light" heading={page.projects.heading} lead={page.projects.lead}>
        <CrossLinks lang={lang} links={projects.map((p) => ({ id: p.id, title: p.name, line: p.hero.title, path: `/impact/projects/${p.slug}` }))} />
      </SectionBand>

      <SectionBand
        id="latest"
        tone="light"
        className="pt-0 md:pt-0"
        heading={page.latest.heading}
        action={
          <QuietLink lang={lang} path={page.latest.link.path}>
            {page.latest.link.label}
          </QuietLink>
        }
      >
        {/* S53's side list as three tint cells in one object: date, title, one line; each cell the link. */}
        <ul data-rise className="site-tint-grid site-news-grid site-r-card">
          {latest.map((item) => (
            <li key={item.id} className="flex">
              <SiteLink lang={lang} path={newsPath(item)} className="site-tint site-news-cell site-focus-inset group flex w-full flex-col justify-between gap-32 p-24 lg:p-32">
                <span className="text-caption-regular tabular-nums text-secondary">
                  <time>{item.date}</time> · {item.source}
                </span>
                <span className="flex flex-col gap-8">
                  <span className="site-title-sm text-primary">
                    <CardName>{item.title}</CardName>
                  </span>
                  <span className="site-clamp-2 text-content-regular text-secondary">{item.summary}</span>
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </SectionBand>

      <SectionBand id="explore" tone="subtle" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
