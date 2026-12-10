import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CardName } from "@/components/site/blocks/arrow";
import { isLongFigure } from "@/components/site/blocks/big-figure";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { SiteLink } from "@/components/site/site-link";
import { CheckMark } from "@/components/site/check-mark";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { DocumentList } from "@/components/site/sections/document-list";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { getFigures, getGovernancePage, getLaws, getLawsPage, getPublications, getPublicationsPage, getResourcesPageUi } from "@/lib/content";
import { cn } from "@/lib/cn";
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
  // F-23 leads (S23): the audit tile on ink with its figure; the other proof tiles as tint cells.
  const lead = page.proof.tiles.find((t) => t.id === "audit") ?? page.proof.tiles[0];
  const rest = page.proof.tiles.filter((t) => t !== lead);
  const [audit] = await getFigures(lang, ["F-23"]);
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebPage", name: page.meta.title, description: page.meta.description },
    breadcrumbJsonLd(lang, trail, { label: page.meta.title, path: "/about/governance-and-trust" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} breadcrumbs={trail} title={page.hero.title} lead={page.hero.lead} />
      <RiseIn />

      <SectionBand id="proof" tone="light" heading={page.proof.heading}>
        <div className="grid gap-8 lg:grid-cols-12">
          {lead ? (
            (() => {
              const body = (
                <>
                  {audit ? (
                    <span className="flex flex-col gap-8">
                      <span className={cn("site-number-value site-on-dark", isLongFigure(audit.value) && "site-number-value-long")}>{audit.value}</span>
                      <span className="text-content-regular site-on-dark-soft">{audit.label}</span>
                    </span>
                  ) : null}
                  <span className="flex flex-col gap-8">
                    <span className="site-title-md site-on-dark">
                      {lead.link ? <CardName>{lead.title}</CardName> : lead.title} <CheckMark lang={lang} check={lead.check} refId={lead.ref} />
                    </span>
                    <span className="site-measure-narrow text-content-regular site-on-dark-soft">{lead.body}</span>
                  </span>
                  <QuietStamp lang={lang} asAt={lead.stamp.asAt} source={lead.stamp.source} sourceLong={lead.stamp.sourceLong} check={lead.stamp.check} />
                </>
              );
              const classes = "site-ink site-r-card site-number-cell group flex flex-col justify-end gap-24 p-24 lg:col-span-7 lg:p-40";
              return lead.link ? (
                <SiteLink lang={lang} path={lead.link.path} className={cn(classes, "focus-visible:focus-ring")}>
                  {body}
                  <span className="sr-only">{lead.link.label}</span>
                </SiteLink>
              ) : (
                <div className={classes}>{body}</div>
              );
            })()
          ) : null}
          <ul data-rise className="site-tint-grid site-r-card lg:col-span-5">
            {rest.map((tile) => {
              const inner = (
                <>
                  <span className="site-title-sm text-primary">
                    {tile.link ? <CardName>{tile.title}</CardName> : tile.title} <CheckMark lang={lang} check={tile.check} refId={tile.ref} />
                  </span>
                  <span className="text-content-regular text-secondary">{tile.body}</span>
                  <QuietStamp lang={lang} tone="light" asAt={tile.stamp.asAt} source={tile.stamp.source} sourceLong={tile.stamp.sourceLong} check={tile.stamp.check} />
                  {tile.link ? <span className="sr-only">{tile.link.label}</span> : null}
                </>
              );
              return (
                <li key={tile.id} className="flex">
                  {tile.link ? (
                    <SiteLink lang={lang} path={tile.link.path} className="site-tint site-cell site-focus-inset group flex w-full flex-col gap-8">
                      {inner}
                    </SiteLink>
                  ) : (
                    <div className="site-tint site-cell flex w-full flex-col gap-8">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </SectionBand>

      <SectionBand id="oversight" tone="light" heading={page.oversight.heading}>
        <FeatureGrid lang={lang} items={page.oversight.items} />
      </SectionBand>

      <SectionBand id="topics" tone="light" heading={page.topics.heading}>
        <FeatureGrid lang={lang} items={page.topics.items} />
      </SectionBand>

      <SectionBand
        id="laws"
        tone="light"
        heading={page.laws.heading}
        action={
          <QuietLink lang={lang} path={page.laws.link.path}>
            {page.laws.link.label}
          </QuietLink>
        }
      >
        <DocumentList lang={lang} items={lawDocs} />
      </SectionBand>

      <SectionBand id="policies" tone="light" heading={page.policies.heading} lead={page.policies.lead}>
        <DocumentList lang={lang} items={policyDocs} />
      </SectionBand>

      <SectionBand id="explore" tone="light" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
