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
import { isSoftScreen } from "@/components/site/sections/screen-showcase";
import { FeatureStack } from "@/components/site/sections/feature-stack";
import { SectionBand, type Tone } from "@/components/site/sections/section-band";
import { StepsStrip } from "@/components/site/sections/steps-strip";
import { VideoRow } from "@/components/site/sections/video-row";
import Image from "next/image";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { ScreenWell } from "@/components/site/blocks/screen-well";
import { PhoneFrame } from "@/components/site/media/screen-frame";
import { PortalStoryView } from "@/components/site/portals/portal-story";
import { StoryMotion } from "@/components/site/story/story-motion";
import { portals as seedPortals } from "@/content/seed";
import { getFigures, getPortal, getPortalPageUi, getPortals, getSchemes, getSiteSettings } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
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
 * has nothing for is left out. Rollout B (8 Dec 2026): the numbers as ink cards, before and after as one
 * tint-and-ink object, the features as a two-column grid of ink cards, the roles on the page's one
 * stage, the videos as picture cards on white.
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
    .map((s) => ({ id: s.id, title: s.name, line: s.outcome, path: `/schemes/${s.slug}` }));
  const portalsNav = site.nav.find((m) => m.id === "portals");

  /* A story page (batch B): its questions, with the help lines in the left column, then the explore band. */
  const story = page.story;
  const helpLines =
    page.help.lines.length > 0 ? (
      <ul className="site-help-lines" aria-label={page.help.heading}>
        {page.help.lines.map((line) => (
          <li key={line.id} className="flex flex-col gap-4">
            <span className="text-caption-regular text-secondary">{line.label}</span>
            {line.href ? (
              <SiteLink
                lang={lang}
                path={line.href}
                className="w-fit rounded-sm text-content-accent text-primary underline decoration-1 underline-offset-4 focus-visible:focus-ring"
                {...(/^https?:/.test(line.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {line.value}
                {/^https?:/.test(line.href) ? <span className="sr-only"> {dictionary.newTab}</span> : null}
              </SiteLink>
            ) : (
              <span className="text-content-accent text-primary">{line.value}</span>
            )}
            {line.note ? (
              <span className="text-caption-regular text-secondary">
                {line.note} <CheckMark lang={lang} check={line.check} refId={line.ref} />
              </span>
            ) : line.check ? (
              <CheckMark lang={lang} check={line.check} refId={line.ref} />
            ) : null}
          </li>
        ))}
      </ul>
    ) : undefined;
  const storyFaq = story ? story.faqIds.flatMap((id) => page.help.faq.filter((item) => item.id === id)) : [];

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
            <BeforeAfter lang={lang} items={page.beforeAfter.items} beforeLabel={page.beforeAfter.beforeLabel} afterLabel={page.beforeAfter.afterLabel} layout="pair" />
          </SectionBand>
        ) : null,
    },
    {
      key: "features",
      render: (tone) =>
        page.features.items.length > 0 ? (
          <SectionBand id="features" tone={tone} heading={page.features.heading} lead={page.features.lead}>
            {/* S19 feature stack: one ink card per feature, its screen offset into the well and bleeding off
                its right and bottom, the sticky list of features at the right from 1024. */}
            <FeatureStack
              lang={lang}
              id="feature"
              surface="ink"
              listLabel={page.features.listLabel}
              items={page.features.items.map((item) => ({
                id: item.id,
                title: item.title,
                body: item.body,
                check: item.check,
                ref: item.ref,
                screen: isSoftScreen(item.screen.image.src) ? undefined : item.screen,
              }))}
            />
          </SectionBand>
        ) : null,
    },
    {
      key: "roles",
      // The page's one stage: between the feature cards and the steps, so two tint lists never meet.
      dark: true,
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
            <SupportLines lang={lang} lines={page.help.lines} variant="cards" />
            {page.help.faq.length > 0 ? (
              <div className="flex flex-col gap-16 lg:w-8/12">
                <h3 className="text-site-h3 text-primary">{page.help.faqHeading}</h3>
                <Faq lang={lang} items={page.help.faq} headingLevel={4} open />
              </div>
            ) : null}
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
              <QuietLink lang={lang} path={portalsNav.path}>
                {portalsNav.label}
              </QuietLink>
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

  /* Tones: the one dark band is the stage; every other band is the white page (8 Dec 2026). */
  const toned = bands
    .map((band) => ({ band, node: band.render("light") }))
    .filter((b) => b.node !== null)
    .map(({ band }) => ({ band, tone: (band.dark ? "dark" : "light") as Tone }));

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
          story ? story.hero.second : { label: page.hero.featuresLabel, path: "#features" },
        ]}
        screen={story ? undefined : page.hero.screen}
        visual={
          story?.hero.layout === "wide" ? (
            <ScreenWell screen={story.hero.screen} card priority className="site-hero-well site-hero-well-cap" sizes="(min-width: 1248px) 1200px, 150vw" />
          ) : undefined
        }
        aside={
          story?.hero.layout === "split" ? (
            story.hero.screen.frame === "phone" ? (
              <div className="site-portal-hero-phone">
                <PhoneFrame screen={story.hero.screen} sizes="(min-width: 1024px) 300px, 256px" />
              </div>
            ) : (
              <div className="site-portal-hero-window">
                <Image
                  src={story.hero.screen.image.src}
                  alt={story.hero.screen.image.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 880px, 150vw"
                  className="object-cover"
                />
              </div>
            )
          ) : undefined
        }
        asideFoot={story?.hero.layout === "split"}
        newTabLabel={dictionary.newTab}
      />
      <RiseIn />
      {story ? (
        <>
          <StoryMotion />
          <PortalStoryView lang={lang} portal={portal} story={story} />
          {storyFaq.length > 0 ? (
            <SectionBand id="questions" heading={page.help.faqHeading} layout="split" action={helpLines}>
              <Faq lang={lang} items={storyFaq} open />
            </SectionBand>
          ) : null}
          {bands.find((band) => band.key === "explore")?.render("light")}
        </>
      ) : (
        toned.map(({ band, tone }) => <React.Fragment key={band.key}>{band.render(tone)}</React.Fragment>)
      )}
    </main>
  );
}
