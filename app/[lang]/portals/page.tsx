import { RiseIn } from "@/components/site/blocks/rise-in";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TaskRouter } from "@/components/site/portals/task-router";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { Faq } from "@/components/site/sections/faq";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { DatedRows } from "@/components/site/story/dated-rows";
import { StoryMotion } from "@/components/site/story/story-motion";
import { getPortalPageUi, getPortals, getPortalsOverview, getSiteSettings } from "@/lib/content";
import { getLanguage, href, isLang, languages } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { meta } = await getPortalsOverview(lang);
  return {
    title: meta.title,
    description: meta.description,
    // The public address of the new rssb.rw, so the Open Graph image resolves to it.
    metadataBase: new URL("https://rssb.rw"),
    alternates: { canonical: href(lang, "/portals"), languages: Object.fromEntries(languages.map((l) => [l.htmlLang, href(l.code, "/portals")])) },
    openGraph: { title: `${meta.title} · RSSB`, description: meta.description, type: "website", locale: getLanguage(lang).htmlLang },
  };
}

/**
 * The portals overview (SITEMAP T16; batch B, 9 Dec 2026, plan-B.md): which portal does what, drawn as
 * the task router (every task joined by a line to where it is done, any phone among the places); then
 * how the paper went away, the dated milestones on the page's one dark band, a measured change under
 * three of them; the questions with the answers open (S39), among them whether there is an app; and
 * the other sections. No product screens: they belong to the homepage stage and each portal's page.
 */
export default async function PortalsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [overview, portals, ui, site] = await Promise.all([getPortalsOverview(lang), getPortals(lang), getPortalPageUi(lang), getSiteSettings(lang)]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: overview.meta.title,
    itemListElement: portals.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "WebApplication",
        name: p.name,
        description: p.summary,
        url: p.url,
        applicationCategory: p.page?.applicationCategory,
        operatingSystem: "Any (web browser)",
        provider: { "@type": "GovernmentOrganization", name: site.name, url: "https://rssb.rw" },
      },
    })),
  };

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero lang={lang} breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]} title={overview.hero.title} lead={overview.hero.lead} />
      <RiseIn />
      <StoryMotion />
      {overview.router ? (
        <SectionBand id="tasks" heading={overview.router.heading} lead={overview.router.lead}>
          <TaskRouter
            lang={lang}
            id="router"
            label={overview.router.heading}
            places={overview.router.destinations}
            tasks={overview.router.tasks}
            doneIn={overview.router.doneIn}
            open={overview.router.open}
          />
        </SectionBand>
      ) : null}
      <SectionBand id="milestones" tone="dark" heading={overview.milestones.heading} lead={overview.milestones.lead}>
        <DatedRows
          lang={lang}
          label={overview.milestones.heading}
          to={overview.paper?.to ?? ""}
          rows={overview.milestones.items.map((item) => {
            const line = overview.paper?.lines.find((l) => l.milestoneId === item.id);
            return {
              id: item.id,
              date: item.date,
              title: item.title,
              body: item.body,
              check: item.check,
              ref: item.ref,
              change: line ? { label: line.label, before: line.before, after: line.after, stamp: line.stamp } : undefined,
            };
          })}
        />
      </SectionBand>
      <SectionBand id="faq" tone="light" heading={overview.faq.heading} layout="split">
        <Faq lang={lang} items={overview.faqIds ? overview.faqIds.flatMap((id) => overview.faq.items.filter((item) => item.id === id)) : overview.faq.items} open />
      </SectionBand>
      <SectionBand id="explore" tone="light" heading={overview.explore.heading}>
        <CrossLinks lang={lang} links={overview.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
