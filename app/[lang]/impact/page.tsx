import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/site/reveal";
import { BigNumber } from "@/components/site/sections/big-number";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { DoorCards } from "@/components/site/sections/door-cards";
import { NumberStrip } from "@/components/site/sections/number-strip";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { SiteLink } from "@/components/site/site-link";
import { Link } from "@/components/ui/link";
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

      <SectionBand id="doors" tone="light" heading={page.doors.heading} lead={page.doors.lead}>
        <DoorCards lang={lang} items={page.doors.items} figures={figures} />
      </SectionBand>

      <SectionBand id="results" tone="subtle" heading={page.outcomes.heading} lead={page.outcomes.lead}>
        <NumberStrip lang={lang} kind="sentences" cells={page.outcomes.cells} label={page.outcomes.heading} />
      </SectionBand>

      <SectionBand id="reforms" tone="light" heading={page.projects.heading} lead={page.projects.lead}>
        <CrossLinks lang={lang} links={projects.map((p) => ({ id: p.id, title: p.name, line: p.hero.title, path: `/impact/projects/${p.slug}`, pictogram: p.hero.pictogram }))} />
      </SectionBand>

      <SectionBand
        id="latest"
        tone="light"
        className="pt-0 md:pt-0"
        heading={page.latest.heading}
        action={
          <Link asChild variant="standalone" size="md" arrow="forward">
            <SiteLink lang={lang} path={page.latest.link.path}>
              {page.latest.link.label}
            </SiteLink>
          </Link>
        }
      >
        <Reveal as="ul" className="flex flex-col border-b border-default">
          {latest.map((item) => (
            <li key={item.id} className="grid gap-8 border-t border-default py-24 md:grid-cols-12 md:items-baseline md:gap-24">
              <p className="font-mono text-site-stamp tabular-nums text-muted md:col-span-2">
                <time>{item.date}</time>
              </p>
              <h3 className="text-highlight-medium text-primary md:col-span-6">
                <SiteLink
                  lang={lang}
                  path={newsPath(item)}
                  className="rounded-sm underline-offset-4 transition-colors duration-site-quick ease-site hover:text-link hover:underline focus-visible:focus-ring"
                >
                  {item.title}
                </SiteLink>
              </h3>
              <p className="text-content-regular text-secondary md:col-span-4">
                {item.summary} <span className="font-mono text-site-stamp text-muted">{ui.latestSource}: {item.source}</span>
              </p>
            </li>
          ))}
        </Reveal>
      </SectionBand>

      <SectionBand id="explore" tone="subtle" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path, pictogram: l.pictogram }))} />
      </SectionBand>
    </main>
  );
}
