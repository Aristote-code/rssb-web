import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BigFigure } from "@/components/site/blocks/big-figure";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { CheckMark } from "@/components/site/check-mark";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { DocumentList } from "@/components/site/sections/document-list";
import { Faq } from "@/components/site/sections/faq";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { FeatureRows } from "@/components/site/sections/feature-rows";
import { MilestoneLine } from "@/components/site/sections/milestone-line";
import { NoticeBar } from "@/components/site/sections/notice-bar";
import { PageHero } from "@/components/site/sections/page-hero";
import { RatesTable } from "@/components/site/sections/rates-table";
import { SectionBand } from "@/components/site/sections/section-band";
import { TrendBars } from "@/components/site/sections/trend-bars";
import { projects as seedProjects } from "@/content/seed";
import { getFigures, getImpactPageUi, getProject, getProjects, getScheme, getSiteSettings } from "@/lib/content";
import { cn } from "@/lib/cn";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export const dynamicParams = false;

/** The four reform and project pages in every language. */
export function generateStaticParams() {
  return seedProjects.map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const project = await getProject(lang, slug);
  if (!project) return {};
  return pageMetadata(lang, `/impact/projects/${project.slug}`, project.meta);
}

/**
 * A reform or project page (SITEMAP T8): what changed and when (the hero and its dated status), why, what
 * it means for each audience with the task to do, the dated steps on a line, stamped figures, then the
 * rates, rows, laws and questions it shares with its scheme page, taken from that page by id so nothing is
 * written twice; then the other reforms.
 */
export default async function ProjectPage({ params }: Params) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const [project, projects, ui, site] = await Promise.all([getProject(lang, slug), getProjects(lang), getImpactPageUi(lang), getSiteSettings(lang)]);
  if (!project) notFound();
  const [scheme, figures] = await Promise.all([getScheme(lang, project.reuse.schemeId), getFigures(lang, project.figures?.figureIds ?? [])]);
  const reuse = project.reuse;
  const rows = scheme ? (reuse.rowIds ?? []).map((id) => scheme.page.benefits.rows.find((r) => r.id === id)).filter((r): r is NonNullable<typeof r> => Boolean(r)) : [];
  const allTables = scheme ? [...scheme.page.contributions.tables, ...(scheme.page.benefits.table ? [scheme.page.benefits.table] : [])] : [];
  const tables = (reuse.tableIds ?? []).map((id) => allTables.find((t) => t.id === id)).filter((t): t is NonNullable<typeof t> => Boolean(t));
  const trend = reuse.trend ? scheme?.page.trend : undefined;
  const documents = scheme ? (reuse.documentIds ?? []).map((id) => scheme.page.documents.items.find((d) => d.id === id)).filter((d): d is NonNullable<typeof d> => Boolean(d)) : [];
  const faq = scheme ? (reuse.faqIds ?? []).map((id) => scheme.page.faq.items.find((q) => q.id === id)).filter((q): q is NonNullable<typeof q> => Boolean(q)) : [];
  const others = projects.filter((p) => p.id !== project.id);
  const path = `/impact/projects/${project.slug}`;
  const trail = [
    { label: ui.breadcrumbHome, path: "/" },
    { label: ui.breadcrumbImpact, path: "/impact" },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: project.meta.title,
      description: project.meta.description,
      datePublished: undefined,
      about: scheme ? { "@type": "GovernmentService", name: scheme.name, provider: { "@type": "GovernmentOrganization", name: site.name, url: "https://rssb.rw" } } : undefined,
    },
    breadcrumbJsonLd(lang, trail, { label: project.name, path }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero
        lang={lang}
        breadcrumbs={trail}
        eyebrow={project.hero.eyebrow}
        title={project.hero.title}
        lead={project.hero.lead}
        actions={project.hero.actions}
      />
      <NoticeBar lang={lang} label={ui.noticeLabel} tone="light" notice={{ date: project.hero.date, kind: project.hero.status, text: project.name }} />

      <RiseIn />
      {project.figures && figures.length > 0 ? (
        <SectionBand id="numbers" tone="light" heading={project.figures.heading} lead={project.figures.lead}>
          <ul data-rise aria-label={project.figures.heading} className={cn("grid gap-8 md:grid-cols-2", figures.length % 3 === 0 && "lg:grid-cols-3")}>
            {figures.map((figure) => (
              <li key={figure.id}>
                <BigFigure lang={lang} figure={figure} className="site-number-cell" />
              </li>
            ))}
          </ul>
        </SectionBand>
      ) : null}

      <SectionBand id="why" tone="light" heading={project.why.heading} layout="split">
        <p className="text-site-h3 text-primary">
          {project.why.body} <CheckMark lang={lang} check={project.why.check} refId={project.why.ref} />
        </p>
      </SectionBand>

      <SectionBand id="changes" tone="light" heading={project.changes.heading} lead={project.changes.lead}>
        <FeatureGrid lang={lang} items={project.changes.items} />
      </SectionBand>

      <SectionBand id="when" tone="dark" heading={project.timeline.heading} lead={project.timeline.lead}>
        <div data-rise className="contents">
          <MilestoneLine lang={lang} items={project.timeline.items} regionLabel={project.timeline.heading} inverse variant="cells" />
        </div>
      </SectionBand>

      {rows.length > 0 || tables.length > 0 || trend ? (
        <SectionBand id="detail" tone="light" heading={reuse.heading} lead={reuse.lead}>
          {rows.length > 0 ? <FeatureRows lang={lang} rows={rows} /> : null}
          {tables.map((table) => (
            <RatesTable key={table.id} lang={lang} table={table} />
          ))}
          {trend ? (
            <div className="flex flex-col gap-24 pt-32">
              <h3 className="text-site-h3 text-primary">{trend.heading}</h3>
              <TrendBars lang={lang} bars={trend.bars} stamp={trend.stamp} note={trend.note} />
            </div>
          ) : null}
        </SectionBand>
      ) : null}

      {documents.length > 0 ? (
        <SectionBand id="documents" tone="light" heading={project.documents.heading} lead={project.documents.lead}>
          <DocumentList lang={lang} items={documents} />
        </SectionBand>
      ) : null}

      {faq.length > 0 ? (
        <SectionBand id="faq" tone="light" heading={project.faq.heading} layout="split">
          <Faq lang={lang} items={faq} />
        </SectionBand>
      ) : null}

      <SectionBand id="explore" tone="light" heading={ui.otherProjects}>
        <CrossLinks lang={lang} links={others.map((p) => ({ id: p.id, title: p.name, line: p.hero.title, path: `/impact/projects/${p.slug}` }))} />
      </SectionBand>
    </main>
  );
}
