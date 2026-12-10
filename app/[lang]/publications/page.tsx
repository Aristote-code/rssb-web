import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckMark } from "@/components/site/check-mark";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { Library } from "@/components/site/sections/library";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { CardName } from "@/components/site/blocks/arrow";
import { isLongFigure } from "@/components/site/blocks/big-figure";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { SiteLink } from "@/components/site/site-link";
import { getDictionary } from "@/lib/dictionary";
import { getFigures, getNews, getPublications, getPublicationsPage, getResourcesPageUi, getSchemes } from "@/lib/content";
import { cn } from "@/lib/cn";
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
  const [page, ui, items, schemes, news, allFigures] = await Promise.all([getPublicationsPage(lang), getResourcesPageUi(lang), getPublications(lang), getSchemes(lang), getNews(lang), getFigures(lang)]);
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

  // The report's headline figure, where the news article that announced it has one.
  const story = news.find((n) => n.slug && `/news/${n.slug}` === page.featured.link.path);
  const leadFigure = (() => {
    const a = story?.article;
    if (!a) return undefined;
    const f = a.figureIds?.map((fid) => allFigures.find((x) => x.id === fid)).find(Boolean);
    if (f) return { value: f.value, label: f.label, asAt: f.asAt, source: f.source, check: f.check };
    const own = a.figures?.[0];
    return own ? { value: own.value, label: own.label, asAt: own.stamp.asAt, source: own.stamp.source, check: own.check } : undefined;
  })();
  // S53's side list: the four types with the newest documents, each a link to its group in the library.
  const newest = (kind: string) => items.filter((p) => p.kind === kind && p.id !== featured?.id).sort((a, b) => b.sortDate.localeCompare(a.sortDate))[0];
  const sideKinds = page.kinds
    .filter((k) => newest(k.id))
    .sort((a, b) => (newest(b.id)?.sortDate ?? "").localeCompare(newest(a.id)?.sortDate ?? ""))
    .slice(0, 4);
  const countFor = (kind: string) => {
    const n = items.filter((p) => p.kind === kind).length;
    return n === 1 ? page.labels.countOne : page.labels.countOther.replace("{count}", String(n));
  };

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero
        lang={lang}
        breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]}
        title={page.hero.title}
        lead={page.hero.lead}
        meta={
          <span className="flex flex-col gap-4">
            <span className="site-on-dark-soft">{page.count.text.replace("{count}", String(items.length))}</span>
            <QuietStamp lang={lang} asAt={page.count.stamp.asAt} source={page.count.stamp.source} />
          </span>
        }
      />
      <RiseIn />

      {featured ? (
        <SectionBand id="latest" tone="light" heading={page.featured.heading}>
          <div className="site-news-lead grid gap-8">
            <SiteLink lang={lang} path={page.featured.link.path} className="site-ink site-news-feature site-r-card group flex flex-col justify-between gap-40 p-24 focus-visible:focus-ring lg:p-40">
              <p className="text-caption-regular site-on-dark-faint">
                {kindName(featured.kind)} · {featured.date} · {featured.issuer}
              </p>
              <span className="flex flex-col gap-16">
                {leadFigure ? (
                  <span className="flex flex-col gap-8">
                    <span className={cn("site-number-value site-on-dark", isLongFigure(leadFigure.value) && "site-number-value-long")}>{leadFigure.value}</span>
                    <span className="site-measure-narrow text-content-regular site-on-dark-soft">{leadFigure.label}</span>
                    <QuietStamp lang={lang} asAt={leadFigure.asAt} source={leadFigure.source} check={leadFigure.check} />
                  </span>
                ) : null}
                <h3 className="site-title-xl site-measure-narrow pt-16 site-on-dark">
                  {featured.title} <CheckMark lang={lang} check={featured.check} refId={featured.ref} />
                </h3>
                <span className="site-measure text-content-regular site-on-dark-soft">{page.featured.body}</span>
                <span className="text-content-regular site-on-dark">
                  <CardName>{page.featured.link.label}</CardName>
                </span>
              </span>
            </SiteLink>
            <ul data-rise className="site-news-side site-r-card">
              {sideKinds.map((k) => {
                const doc = newest(k.id);
                return (
                  <li key={k.id} className="flex">
                    <a href={`#pub-${k.id}`} className="site-tint site-cell site-focus-inset group flex w-full flex-col justify-end gap-8">
                      <span className="text-caption-regular tabular-nums text-secondary">
                        {countFor(k.id)} · {doc?.date}
                      </span>
                      <span className="site-title-sm text-primary">
                        <CardName>{k.name}</CardName>
                      </span>
                      {doc ? <span className="site-clamp-2 text-content-regular text-secondary">{doc.title}</span> : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </SectionBand>
      ) : null}

      {/* S54: the whole library, grouped by type; the design system's filter bar on its four dimensions. */}
      <SectionBand id="library" tone="light" heading={page.library.heading}>
        <p className="site-tint site-notice flex items-center rounded-xl px-24 py-16 text-content-regular text-primary">
          <span>
            {page.hosting.text} <CheckMark lang={lang} check refId={page.hosting.ref} />
          </span>
        </p>
        <Library
          lang={lang}
          id="pub"
          rows={rows}
          types={page.kinds.map((k) => ({ value: k.id, label: k.name }))}
          schemes={schemes.map((s) => ({ value: s.id, label: s.name }))}
          labels={{ ...page.labels, newTab: dict.newTab }}
        />
      </SectionBand>

      <SectionBand id="explore" tone="light" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
