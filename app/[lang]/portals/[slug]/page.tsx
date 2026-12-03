import type { Metadata } from "next";
import { notFound } from "next/navigation";
import * as React from "react";
import { SupportLines } from "@/components/site/portals/support-lines";
import { BeforeAfter } from "@/components/site/sections/before-after";
import { ChipList } from "@/components/site/sections/chip-list";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { Faq } from "@/components/site/sections/faq";
import { FigureRows } from "@/components/site/sections/figure-rows";
import { PageHero } from "@/components/site/sections/page-hero";
import { RoleGrid } from "@/components/site/sections/role-grid";
import { ScreenShowcase } from "@/components/site/sections/screen-showcase";
import { SectionBand, type Tone } from "@/components/site/sections/section-band";
import { StepsStrip } from "@/components/site/sections/steps-strip";
import { VideoRow } from "@/components/site/sections/video-row";
import { SiteLink } from "@/components/site/site-link";
import { Link } from "@/components/ui/link";
import { portals as seedPortals } from "@/content/seed";
import { getFigures, getPortal, getPortalPageUi, getPortals, getSchemes, getSiteSettings } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { cn } from "@/lib/cn";
import { getLanguage, href, isLang, languages } from "@/lib/i18n";

export const dynamicParams = false;

/** The four portal pages in every language (the [lang] layout supplies the languages). */
export function generateStaticParams() {
  return seedPortals.filter((p) => p.page).map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const portal = await getPortal(lang, slug);
  if (!portal?.page) return {};
  const { meta, hero } = portal.page;
  const path = `/portals/${portal.slug}`;
  return {
    title: meta.title,
    description: meta.description,
    // The public address of the new rssb.rw, so the Open Graph image resolves to it.
    metadataBase: new URL("https://rssb.rw"),
    alternates: { canonical: href(lang, path), languages: Object.fromEntries(languages.map((l) => [l.htmlLang, href(l.code, path)])) },
    openGraph: {
      title: `${meta.title} · RSSB`,
      description: meta.description,
      type: "website",
      locale: getLanguage(lang).htmlLang,
      images: [{ url: hero.screen.image.src, width: hero.screen.image.width, height: hero.screen.image.height, alt: hero.screen.image.alt }],
    },
  };
}

/**
 * A portal page (SITEMAP T5, PATTERNS §4 T5), shown the way Framer shows a product: the promise and
 * a large product screen rising from the hero; by the numbers; before and after; what you can do,
 * each feature with its own screen beside a sticky list; who uses it; how to start; videos; what it
 * works with; help and questions; the other portals and the schemes it serves. A section the portal
 * has nothing for is left out. Light bands alternate with the quieter tint; the videos (or, without
 * videos, the roles) sit on indigo.
 * Every word and fact comes from the content layer.
 */
export default async function PortalPage({ params }: Params) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const [portal, portals, schemes, ui, site] = await Promise.all([getPortal(lang, slug), getPortals(lang), getSchemes(lang), getPortalPageUi(lang), getSiteSettings(lang)]);
  if (!portal?.page) notFound();
  const page = portal.page;
  const dictionary = getDictionary(lang);
  const figures = await getFigures(lang, page.numbers.figureIds);

  const otherPortals = portals
    .filter((p) => p.id !== portal.id)
    .map((p) => ({ id: p.id, title: p.name, line: p.page?.hero.eyebrow ?? p.audience, path: `/portals/${p.slug}` }));
  const servedSchemes = page.explore.schemeIds
    .map((id) => schemes.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
    .map((s) => ({ id: s.id, title: s.name, line: s.outcome, path: `/schemes/${s.slug}`, pictogram: s.pictogram }));
  const portalsNav = site.nav.find((m) => m.id === "portals");

  /* The bands after the hero, in order; each renders nothing when its content is missing. */
  const bands: { key: string; dark?: boolean; render: (tone: Tone) => React.ReactNode }[] = [
    {
      key: "numbers",
      render: (tone) =>
        figures.length > 0 ? (
          <SectionBand id="numbers" tone={tone} heading={page.numbers.heading} lead={page.numbers.lead} layout="split">
            <FigureRows lang={lang} figures={figures} />
          </SectionBand>
        ) : null,
    },
    {
      key: "before-after",
      render: (tone) =>
        page.beforeAfter.items.length > 0 ? (
          <SectionBand id="before-after" tone={tone} heading={page.beforeAfter.heading} lead={page.beforeAfter.lead}>
            <BeforeAfter lang={lang} items={page.beforeAfter.items} beforeLabel={page.beforeAfter.beforeLabel} afterLabel={page.beforeAfter.afterLabel} />
          </SectionBand>
        ) : null,
    },
    {
      key: "features",
      render: (tone) =>
        page.features.items.length > 0 ? (
          <SectionBand id="features" tone={tone} heading={page.features.heading} lead={page.features.lead}>
            <ScreenShowcase lang={lang} items={page.features.items} listLabel={page.features.listLabel} />
          </SectionBand>
        ) : null,
    },
    {
      key: "roles",
      // Indigo when the page has no videos, so every portal page has one dark band between light ones.
      dark: !(page.videos && page.videos.items.length > 0),
      render: (tone) =>
        page.roles.items.length > 0 ? (
          <SectionBand id="who" tone={tone} heading={page.roles.heading} lead={page.roles.lead}>
            <RoleGrid lang={lang} roles={page.roles.items} />
          </SectionBand>
        ) : null,
    },
    {
      key: "start",
      render: (tone) =>
        page.start.steps.length > 0 ? (
          <SectionBand id="get-started" tone={tone} heading={page.start.heading} lead={page.start.lead}>
            <StepsStrip lang={lang} steps={page.start.steps} stepLabel={ui.stepLabel} />
          </SectionBand>
        ) : null,
    },
    {
      key: "videos",
      dark: true,
      render: (tone) =>
        page.videos && page.videos.items.length > 0 ? (
          <SectionBand id="watch" tone={tone} heading={page.videos.heading} lead={page.videos.lead}>
            <VideoRow lang={lang} videos={page.videos.items} playLabel={dictionary.play} />
          </SectionBand>
        ) : null,
    },
    {
      key: "works-with",
      render: (tone) =>
        page.worksWith.groups.length > 0 ? (
          <SectionBand id="works-with" tone={tone} heading={page.worksWith.heading} lead={page.worksWith.lead} layout="split">
            <ChipList lang={lang} groups={page.worksWith.groups} />
          </SectionBand>
        ) : null,
    },
    {
      key: "help",
      render: (tone) =>
        page.help.lines.length > 0 || page.help.faq.length > 0 ? (
          <SectionBand id="help" tone={tone} heading={page.help.heading} lead={page.help.lead}>
            <div className="flex flex-col gap-48 lg:flex-row lg:gap-24">
              <SupportLines lang={lang} lines={page.help.lines} className="lg:w-5/12 lg:pr-48" />
              {page.help.faq.length > 0 ? (
                <div className="flex flex-col gap-16 lg:w-7/12">
                  <h3 className="font-serif text-site-h3 text-primary">{page.help.faqHeading}</h3>
                  <Faq lang={lang} items={page.help.faq} headingLevel={4} />
                </div>
              ) : null}
            </div>
          </SectionBand>
        ) : null,
    },
    {
      key: "explore",
      render: (tone) => (
        <SectionBand
          id="explore"
          tone={tone}
          heading={page.explore.heading}
          action={
            portalsNav ? (
              <Link asChild variant="standalone" size="md" arrow="forward">
                <SiteLink lang={lang} path={portalsNav.path}>
                  {portalsNav.label}
                </SiteLink>
              </Link>
            ) : undefined
          }
        >
          {/* One or two schemes sit beside the other portals; more go on a row of their own. */}
          <div className={cn("flex flex-col gap-40", servedSchemes.length <= 2 && "lg:flex-row lg:gap-24")}>
            <div className={cn("flex min-w-0 flex-col gap-16", servedSchemes.length === 1 && "lg:w-3/4", servedSchemes.length === 2 && "lg:w-3/5")}>
              <h3 className="text-content-accent text-secondary">{page.explore.portalsLabel}</h3>
              <CrossLinks lang={lang} links={otherPortals} />
            </div>
            {servedSchemes.length > 0 ? (
              <div className={cn("flex min-w-0 flex-col gap-16", servedSchemes.length === 1 && "lg:w-1/4", servedSchemes.length === 2 && "lg:w-2/5")}>
                <h3 className="text-content-accent text-secondary">{page.explore.schemesLabel}</h3>
                <CrossLinks lang={lang} links={servedSchemes} />
              </div>
            ) : null}
          </div>
        </SectionBand>
      ),
    },
  ];

  /* Tones: the dark band is indigo; the light bands around it alternate page and tint. */
  const rendered = bands.map((band) => ({ band, node: band.render("light") })).filter((b) => b.node !== null);
  let lastLight: Tone = "subtle";
  const toned = rendered.map(({ band }) => {
    if (band.dark) {
      lastLight = "subtle";
      return { band, tone: "dark" as Tone };
    }
    const tone: Tone = lastLight === "light" ? "subtle" : "light";
    lastLight = tone;
    return { band, tone };
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: portal.name,
    alternateName: page.meta.title,
    description: page.meta.description,
    url: portal.url,
    applicationCategory: page.applicationCategory,
    operatingSystem: "Any (web browser)",
    browserRequirements: "Requires a web browser",
    inLanguage: page.languages,
    isAccessibleForFree: true,
    audience: { "@type": "Audience", audienceType: page.hero.eyebrow },
    provider: { "@type": "GovernmentOrganization", name: site.name, alternateName: site.shortName, url: "https://rssb.rw" },
  };

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        lang={lang}
        breadcrumbs={[
          { label: ui.breadcrumbHome, path: "/" },
          { label: ui.breadcrumbPortals, path: "/portals" },
        ]}
        eyebrow={`${portal.name} · ${page.hero.eyebrow}`}
        title={page.hero.title}
        lead={page.hero.lead}
        actions={[
          ...(portal.url ? [{ label: `${ui.signInLabel} ${portal.name}`, path: portal.url }] : []),
          { label: page.hero.featuresLabel, path: "#features" },
        ]}
        screen={page.hero.screen}
        newTabLabel={dictionary.newTab}
      />
      {toned.map(({ band, tone }) => (
        <React.Fragment key={band.key}>{band.render(tone)}</React.Fragment>
      ))}
    </main>
  );
}
