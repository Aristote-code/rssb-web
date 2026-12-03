import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckMark } from "@/components/site/check-mark";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { Library } from "@/components/site/sections/library";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/components/ui/link";
import { getDictionary } from "@/lib/dictionary";
import { getPublications, getPublicationsPage, getResourcesPageUi, getSchemes } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, "/publications", (await getPublicationsPage(lang)).meta);
}

/**
 * Publications (SITEMAP T11, PATTERNS T11): the count, stamped; the latest financial statements as one
 * wide card; then the whole library grouped by type, filterable by type, year and scheme. No row links to
 * a file RSSB has not made public: those say quietly that the file is to be supplied (C-20, C-31, Q-83).
 */
export default async function PublicationsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, ui, items, schemes] = await Promise.all([getPublicationsPage(lang), getResourcesPageUi(lang), getPublications(lang), getSchemes(lang)]);
  const dict = getDictionary(lang);
  const featured = items.find((p) => p.id === page.featured.publicationId);
  const kindName = (id: string) => page.kinds.find((k) => k.id === id)?.name ?? id;
  const rows = items.map((p) => ({
    id: p.id,
    title: p.title,
    summary: p.summary,
    meta: [p.issuer, p.languages].filter(Boolean).join(" · "),
    date: p.date,
    year: p.year,
    typeId: p.kind,
    schemeIds: p.schemeIds,
    url: p.url,
    archived: p.archived,
    check: p.check,
    refId: p.ref,
  }));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: page.meta.title,
      description: page.meta.description,
      hasPart: items.map((p) => ({ "@type": "DigitalDocument", name: p.title, dateCreated: p.sortDate, ...(p.url ? { url: p.url } : {}) })),
    },
    breadcrumbJsonLd(lang, [{ label: ui.breadcrumbHome, path: "/" }], { label: page.meta.title, path: "/publications" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} tone="light" breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]} title={page.hero.title} lead={page.hero.lead}>
        <div className="flex flex-col gap-4 border-t border-default pt-24">
          <p className="text-highlight-medium text-primary">{page.count.text.replace("{count}", String(items.length))}</p>
          <SourceStamp lang={lang} asAt={page.count.stamp.asAt} source={page.count.stamp.source} />
        </div>
      </PageHero>

      {featured ? (
        <SectionBand id="latest" tone="subtle" heading={page.featured.heading}>
          <article className="grid gap-32 rounded-xl border border-default bg-surface p-24 md:grid-cols-12 md:p-40">
            <div className="flex flex-col gap-16 md:col-span-7">
              <p className="flex flex-wrap items-center gap-12">
                <Badge variant="neutral" size="sm">
                  {kindName(featured.kind)}
                </Badge>
                <span className="font-mono text-site-stamp tabular-nums text-secondary">{featured.date}</span>
              </p>
              <h3 className="font-serif text-site-h2 text-primary">
                {featured.title} <CheckMark lang={lang} check={featured.check} refId={featured.ref} />
              </h3>
              <p className="text-site-lead text-secondary">{page.featured.body}</p>
              <Link asChild variant="standalone" size="md" arrow="forward">
                <SiteLink lang={lang} path={page.featured.link.path}>
                  {page.featured.link.label}
                </SiteLink>
              </Link>
            </div>
            <div className="flex flex-col justify-end gap-8 border-t border-default pt-24 md:col-span-4 md:col-start-9 md:border-l md:border-t-0 md:pl-32 md:pt-0">
              <p className="text-content-regular text-secondary">{featured.issuer}</p>
              <p className="font-mono text-site-stamp text-muted">{page.labels.noFile}</p>
              <p className="text-caption-regular text-secondary">
                {page.hosting.text} <CheckMark lang={lang} check refId={page.hosting.ref} />
              </p>
            </div>
          </article>
        </SectionBand>
      ) : null}

      <SectionBand id="library" tone="light" heading={page.library.heading}>
        <Library
          lang={lang}
          id="pub"
          rows={rows}
          types={page.kinds.map((k) => ({ value: k.id, label: k.name }))}
          schemes={schemes.map((s) => ({ value: s.id, label: s.name }))}
          labels={{ ...page.labels, newTab: dict.newTab }}
        />
      </SectionBand>

      <SectionBand id="explore" tone="subtle" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
