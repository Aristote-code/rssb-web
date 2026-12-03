import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckMark } from "@/components/site/check-mark";
import { Reveal } from "@/components/site/reveal";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { DocumentList } from "@/components/site/sections/document-list";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Icon, type IconName } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { getGovernancePage, getLaws, getLawsPage, getPublications, getPublicationsPage, getResourcesPageUi } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, "/about/governance-and-trust", (await getGovernancePage(lang)).meta);
}

/**
 * Governance and trust (SITEMAP T15, PATTERNS T15): one plain sentence on how RSSB is governed; four proof
 * tiles, each dated and sourced (the audit opinion, data protection, the law, an ISSA certificate); who
 * oversees RSSB; personal data, complaints, fraud and how this site sources its numbers; the laws it runs
 * under and its plans and policies as document rows. Facts only, no comment on public scrutiny (Q-09).
 */
export default async function GovernancePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, ui, laws, lawsPage, publications, publicationsPage] = await Promise.all([
    getGovernancePage(lang),
    getResourcesPageUi(lang),
    getLaws(lang),
    getLawsPage(lang),
    getPublications(lang),
    getPublicationsPage(lang),
  ]);
  const trail = [
    { label: ui.breadcrumbHome, path: "/" },
    { label: ui.breadcrumbAbout, path: "/about" },
  ];
  const kindName = (id: string) => lawsPage.kinds.find((k) => k.id === id)?.name ?? id;
  const statusName = (id: string) => lawsPage.statuses.find((s) => s.id === id)?.name ?? id;
  const lawDocs = page.laws.lawIds
    .map((id) => laws.find((l) => l.id === id))
    .filter((l): l is (typeof laws)[number] => Boolean(l))
    .map((l) => ({ id: l.id, title: l.title, kind: kindName(l.kind), issuer: l.governs, date: l.date, status: statusName(l.status), check: l.check, ref: l.ref }));
  const pubKind = (id: string) => publicationsPage.kinds.find((k) => k.id === id)?.name ?? id;
  const policyDocs = page.policies.publicationIds
    .map((id) => publications.find((p) => p.id === id))
    .filter((p): p is (typeof publications)[number] => Boolean(p))
    .map((p) => ({ id: p.id, title: p.title, kind: pubKind(p.kind), issuer: p.issuer, date: p.date, check: p.check, ref: p.ref }));
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebPage", name: page.meta.title, description: page.meta.description },
    breadcrumbJsonLd(lang, trail, { label: page.meta.title, path: "/about/governance-and-trust" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} tone="light" breadcrumbs={trail} title={page.hero.title} lead={page.hero.lead}>
        <h2 className="sr-only">{page.proof.heading}</h2>
        <Reveal as="ul" aria-label={page.proof.heading} className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {page.proof.tiles.map((tile) => (
            <li key={tile.id} className="flex flex-col gap-16 rounded-xl border border-default bg-surface p-24">
              <Icon name={tile.icon as IconName} variant="bulk" size={24} className="text-icon-brand" />
              <div className="flex flex-1 flex-col gap-8">
                <h3 className="text-highlight-medium text-primary">
                  {tile.title} <CheckMark lang={lang} check={tile.check} refId={tile.ref} />
                </h3>
                <p className="text-caption-regular text-secondary">{tile.body}</p>
              </div>
              <SourceStamp lang={lang} asAt={tile.stamp.asAt} source={tile.stamp.source} sourceLong={tile.stamp.sourceLong} check={tile.stamp.check} />
              {tile.link ? (
                <Link asChild variant="standalone" size="sm" arrow="forward">
                  <SiteLink lang={lang} path={tile.link.path}>
                    {tile.link.label}
                  </SiteLink>
                </Link>
              ) : null}
            </li>
          ))}
        </Reveal>
      </PageHero>

      <SectionBand id="oversight" tone="subtle" layout="split" heading={page.oversight.heading}>
        <Reveal as="ul" className="flex flex-col border-b border-default">
          {page.oversight.items.map((item) => (
            <li key={item.id} className="flex flex-col gap-8 border-t border-default py-24">
              <h3 className="text-highlight-medium text-primary">
                {item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
              </h3>
              <p className="text-content-regular text-secondary">{item.body}</p>
              {item.link ? (
                <Link asChild variant="standalone" size="sm" arrow="forward" className="mt-4">
                  <SiteLink lang={lang} path={item.link.path}>
                    {item.link.label}
                  </SiteLink>
                </Link>
              ) : null}
            </li>
          ))}
        </Reveal>
      </SectionBand>

      <SectionBand id="topics" tone="light" heading={page.topics.heading}>
        <FeatureGrid lang={lang} items={page.topics.items} />
      </SectionBand>

      <SectionBand
        id="laws"
        tone="subtle"
        heading={page.laws.heading}
        action={
          <Link asChild variant="standalone" size="md" arrow="forward">
            <SiteLink lang={lang} path={page.laws.link.path}>
              {page.laws.link.label}
            </SiteLink>
          </Link>
        }
      >
        <DocumentList lang={lang} items={lawDocs} />
      </SectionBand>

      <SectionBand id="policies" tone="light" heading={page.policies.heading} lead={page.policies.lead}>
        <DocumentList lang={lang} items={policyDocs} />
      </SectionBand>

      <SectionBand id="explore" tone="subtle" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
