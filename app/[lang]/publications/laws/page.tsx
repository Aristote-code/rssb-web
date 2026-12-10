import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { Library } from "@/components/site/sections/library";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { getDictionary } from "@/lib/dictionary";
import { getLaws, getLawsPage, getResourcesPageUi, getSchemes } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, "/publications/laws", (await getLawsPage(lang)).meta);
}

/**
 * Laws and regulations (SITEMAP T11 › Laws view): the count, stamped; every law, order and policy RSSB runs
 * under, grouped by kind, each with what it governs, its status (in force, amended, repealed, being
 * confirmed), its date and gazette, and the scheme pages that use it; filterable by kind, year, scheme
 * and status. Then the six schemes, each with how many of these laws it rests on.
 */
export default async function LawsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, ui, laws, schemes] = await Promise.all([getLawsPage(lang), getResourcesPageUi(lang), getLaws(lang), getSchemes(lang)]);
  const dict = getDictionary(lang);
  const statusName = (id: string) => page.statuses.find((s) => s.id === id)?.name ?? id;
  const rows = laws.map((l) => ({
    id: l.id,
    title: l.title,
    summary: l.governs,
    meta: l.gazette,
    date: l.date,
    year: l.year,
    typeId: l.kind,
    schemeIds: l.schemeIds,
    status: { id: l.status, label: statusName(l.status), note: l.statusNote },
    links: l.schemeIds
      .map((id) => schemes.find((s) => s.id === id))
      .filter((s): s is (typeof schemes)[number] => Boolean(s))
      .map((s) => ({ label: s.name, path: `/schemes/${s.slug}` })),
    check: l.check,
    refId: l.ref,
  }));
  const trail = [
    { label: ui.breadcrumbHome, path: "/" },
    { label: ui.breadcrumbPublications, path: "/publications" },
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: page.meta.title,
      description: page.meta.description,
      hasPart: laws.map((l) => ({ "@type": "Legislation", name: l.title, legislationDate: l.sortDate })),
    },
    breadcrumbJsonLd(lang, trail, { label: page.meta.title, path: "/publications/laws" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero
        lang={lang}
        breadcrumbs={trail}
        title={page.hero.title}
        lead={page.hero.lead}
        meta={
          <span className="flex flex-col gap-4">
            <span className="site-on-dark-soft">{page.count.text.replace("{count}", String(laws.length))}</span>
            <QuietStamp lang={lang} asAt={page.count.stamp.asAt} source={page.count.stamp.source} />
          </span>
        }
      />
      <RiseIn />

      {/* S54 rows grouped by kind; quiet chips choose a scheme. */}
      <SectionBand id="library" tone="light" heading={page.library.heading}>
        <Library
          lang={lang}
          id="law"
          rows={rows}
          types={page.kinds.map((k) => ({ value: k.id, label: k.name }))}
          schemes={schemes.map((s) => ({ value: s.id, label: s.name }))}
          statuses={page.statuses.map((s) => ({ value: s.id, label: s.name }))}
          labels={{ ...page.labels, newTab: dict.newTab }}
          filter="chips"
          allLabel={dict.filterAll}
        />
      </SectionBand>

      <SectionBand id="by-scheme" tone="subtle" heading={page.bySchemes.heading} lead={page.bySchemes.lead}>
        <CrossLinks
          lang={lang}
          links={schemes.map((s) => {
            const count = laws.filter((l) => l.schemeIds.includes(s.id)).length;
            return {
              id: s.id,
              title: s.name,
              line: count === 1 ? page.labels.countOne : page.labels.countOther.replace("{count}", String(count)),
              path: `/schemes/${s.slug}`,
            };
          })}
        />
      </SectionBand>

      <SectionBand id="explore" tone="light" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
