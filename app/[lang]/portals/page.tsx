import { RiseIn } from "@/components/site/blocks/rise-in";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortalCards } from "@/components/site/portals/portal-cards";
import { SupportLines } from "@/components/site/portals/support-lines";
import { BeforeAfter } from "@/components/site/sections/before-after";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { Faq } from "@/components/site/sections/faq";
import { MilestoneLine } from "@/components/site/sections/milestone-line";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { getPortalPageUi, getPortals, getPortalsOverview, getSiteSettings } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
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
 * The portals overview (SITEMAP T16; rollout B, 8 Dec 2026): which portal is yours, each an ink card that
 * is one link to its page, with its screen, three tasks and "Sign in →"; the phone codes as one ink
 * object, the codes large; what changed, in three stamped ink figure cards (S57), then the dated
 * milestones as soft cells on the stage (S33, rollout E order); questions with the answers open (S39),
 * among them whether there is an app; and the other sections. The help band closes the page in the footer.
 */
export default async function PortalsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [overview, portals, ui, site] = await Promise.all([getPortalsOverview(lang), getPortals(lang), getPortalPageUi(lang), getSiteSettings(lang)]);
  const dictionary = getDictionary(lang);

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
      <SectionBand id="choose" tone="light" heading={overview.chooser.heading} lead={overview.chooser.lead}>
        <PortalCards
          lang={lang}
          portals={portals}
          labels={{ tasks: overview.chooser.tasksLabel, signIn: dictionary.signIn, signInTo: ui.signInLabel, newTab: dictionary.newTab }}
        />
      </SectionBand>
      <SectionBand
        id="no-internet"
        tone="light"
        heading={overview.offline.heading}
        lead={overview.offline.lead}
        action={
          <QuietLink lang={lang} path={overview.offline.link.path}>
            {overview.offline.link.label}
          </QuietLink>
        }
      >
        <SupportLines lang={lang} lines={overview.offline.lines} variant="board" />
      </SectionBand>
      <SectionBand id="what-changed" tone="light" heading={overview.change.heading} lead={overview.change.lead}>
        <BeforeAfter lang={lang} items={overview.change.items} beforeLabel={overview.change.beforeLabel} afterLabel={overview.change.afterLabel} layout="figures" />
      </SectionBand>
      <SectionBand id="milestones" tone="dark" heading={overview.milestones.heading} lead={overview.milestones.lead}>
        <MilestoneLine lang={lang} items={overview.milestones.items} regionLabel={overview.milestones.heading} inverse variant="cells" />
      </SectionBand>
      <SectionBand id="faq" tone="light" heading={overview.faq.heading} layout="split">
        <Faq lang={lang} items={overview.faq.items} open />
      </SectionBand>
      <SectionBand id="explore" tone="light" heading={overview.explore.heading}>
        <CrossLinks lang={lang} links={overview.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
