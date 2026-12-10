import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CardName } from "@/components/site/blocks/arrow";
import { isLongFigure } from "@/components/site/blocks/big-figure";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { SiteLink } from "@/components/site/site-link";
import { CheckMark } from "@/components/site/check-mark";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { DoorCards } from "@/components/site/sections/door-cards";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { getAboutPage, getFigures, getLeadership, getResourcesPageUi, getSiteSettings, getTimeline } from "@/lib/content";
import { cn } from "@/lib/cn";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const page = await getAboutPage(lang);
  return pageMetadata(lang, "/about", page.meta, page.hero.image);
}

/**
 * About RSSB (SITEMAP T13, PATTERNS T13, Framer About): RSSB in one sentence on the indigo with three facts
 * (value over label, each stamped) and Kigali at dusk; the mission, vision and values as RSSB words them;
 * what the law asks of RSSB; 62 years in six dates on the lifeline; what RSSB runs as three doors with one
 * stamped figure each; the executive team's faces; the audit that checks it from outside; and how to work
 * with RSSB. The help band closes the page in the footer.
 */
export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, ui, figures, timeline, leaders, site] = await Promise.all([
    getAboutPage(lang),
    getResourcesPageUi(lang),
    getFigures(lang),
    getTimeline(lang),
    getLeadership(lang),
    getSiteSettings(lang),
  ]);
  const six = page.history.entryIds
    .map((id) => timeline.find((e) => e.id === id))
    .filter((e): e is (typeof timeline)[number] => Boolean(e))
    .map((e) => ({ id: e.id, date: e.date, title: e.title, body: e.body, source: e.source, icon: e.icon ?? "calendar-tick", check: e.check, ref: e.ref }));
  const management = leaders.filter((l) => l.group === "management");
  const audit = figures.find((f) => f.id === page.governance.auditFigureId);
  const image = page.hero.image;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: page.meta.title,
      description: page.meta.description,
      mainEntity: {
        "@type": "GovernmentOrganization",
        name: site.name,
        alternateName: site.shortName,
        url: "https://rssb.rw",
        foundingDate: "2010-12-14",
        telephone: site.topBar.helpNumber,
      },
    },
    breadcrumbJsonLd(lang, [{ label: ui.breadcrumbHome, path: "/" }], { label: page.meta.title, path: "/about" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero
        lang={lang}
        breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]}
        title={page.hero.title}
        lead={page.hero.lead}
        visual={
          <div className="site-picture site-picture-strong site-r-card site-hero-photo site-hero-facts flex flex-col justify-end p-24 lg:p-40">
            <div className="site-picture-media">
              <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1248px) 1200px, 100vw" className="object-cover" />
            </div>
            <ul className="grid gap-24 sm:grid-cols-3">
              {page.hero.facts.map((fact) => {
                const figure = fact.figureId ? figures.find((f) => f.id === fact.figureId) : undefined;
                const value = figure?.value ?? fact.value;
                const label = figure?.label ?? fact.label;
                const stamp = figure ? { asAt: figure.asAt, source: figure.source, sourceLong: figure.sourceLong, check: figure.check } : fact.stamp;
                return (
                  <li key={fact.id} className="flex flex-col gap-8">
                    <p className="site-card-value tabular-nums site-on-dark">{value}</p>
                    <p className="text-content-regular site-on-dark-soft">{label}</p>
                    {stamp ? <QuietStamp lang={lang} asAt={stamp.asAt} source={stamp.source} sourceLong={stamp.sourceLong} check={stamp.check} /> : null}
                  </li>
                );
              })}
            </ul>
          </div>
        }
      />
      <RiseIn />

      <SectionBand id="mission" tone="light" heading={page.mission.heading}>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-8 lg:col-span-7">
            <div className="site-ink site-r-card flex flex-col gap-16 p-24 lg:p-40">
              <h3 className="text-caption-medium site-on-dark-soft">{page.mission.missionLabel}</h3>
              <p className="site-statement site-on-dark">
                {page.mission.mission} <CheckMark lang={lang} check={page.mission.missionCheck} refId={page.mission.missionRef} />
              </p>
              <p className="text-caption-regular site-on-dark-faint">{page.mission.missionNote}</p>
            </div>
            <div className="site-tint site-r-card flex flex-col gap-16 p-24 lg:p-40">
              <h3 className="text-caption-medium text-secondary">{page.mission.visionLabel}</h3>
              <p className="site-title-lg text-primary">{page.mission.vision}</p>
            </div>
            <div className="flex flex-col gap-12 px-8 pt-16">
              <h3 className="text-caption-medium text-secondary">{page.mission.valuesLabel}</h3>
              <ul className="flex flex-wrap gap-8">
                {page.mission.values.map((v) => (
                  <li key={v.id} className="site-chip-quiet">
                    {v.title}
                  </li>
                ))}
              </ul>
              <QuietStamp lang={lang} tone="light" asAt={page.mission.valuesStamp.asAt} source={page.mission.valuesStamp.source} />
            </div>
          </div>
          {page.mission.photos && page.mission.photos.length > 0 ? (
            <div className="site-mission-photo site-r-card relative hidden overflow-hidden bg-muted lg:col-span-5 lg:block lg:aspect-auto lg:h-full">
              <Image src={page.mission.photos[0].src} alt={page.mission.photos[0].alt} fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
            </div>
          ) : null}
        </div>
      </SectionBand>

      <SectionBand
        id="in-law"
        tone="light"
        heading={page.inLaw.heading}
        lead={page.inLaw.lead}
        action={
          <QuietLink lang={lang} path={page.inLaw.link.path}>
            {page.inLaw.link.label}
          </QuietLink>
        }
      >
        <FeatureGrid lang={lang} items={page.inLaw.items} />
        <QuietStamp lang={lang} tone="light" asAt={page.inLaw.stamp.asAt} source={page.inLaw.stamp.source} className="px-8" />
      </SectionBand>

      <SectionBand
        id="history"
        tone="dark"
        heading={page.history.heading}
        action={
          <QuietLink lang={lang} path={page.history.link.path}>
            {page.history.link.label}
          </QuietLink>
        }
      >
        <ol data-rise aria-label={page.history.heading} tabIndex={0} className="site-date-row -mx-16 px-16 sm:-mx-24 sm:px-24 xl:mx-0 xl:px-0">
          {six.map((entry) => (
            <li key={entry.id} className="site-soft site-r-card flex flex-col gap-16 p-24">
              <p className="site-date-year site-on-dark">{entry.date.match(/\d{4}/)?.[0] ?? entry.date}</p>
              <p className="text-caption-regular tabular-nums site-on-dark-faint">{entry.date}</p>
              <h3 className="site-title-sm site-on-dark">
                {entry.title} <CheckMark lang={lang} check={entry.check} refId={entry.ref} />
              </h3>
              <p className="site-clamp-2 text-content-regular site-on-dark-soft">{entry.body}</p>
              <p className="mt-auto text-site-stamp site-on-dark-faint">{entry.source}</p>
            </li>
          ))}
        </ol>
      </SectionBand>

      <SectionBand id="runs" tone="light" heading={page.runs.heading} lead={page.runs.lead}>
        <div data-rise className="contents">
          <DoorCards lang={lang} items={page.runs.items} figures={figures} layout="thirds" />
        </div>
      </SectionBand>

      <SectionBand
        id="leadership"
        tone="light"
        heading={page.leadership.heading}
        lead={page.leadership.lead}
        action={
          <QuietLink lang={lang} path={page.leadership.link.path}>
            {page.leadership.link.label}
          </QuietLink>
        }
      >
        <ul data-rise className="grid grid-cols-2 gap-x-8 gap-y-32 md:grid-cols-4">
          {management.map((person) => (
            <li key={person.id} className="flex flex-col gap-16">
              <div className="site-ink site-r-card site-portrait-card relative overflow-hidden">
                {person.portrait ? (
                  <Image src={person.portrait.src} alt={person.portrait.alt} fill sizes="(min-width: 1024px) 300px, 50vw" className="object-contain object-bottom" />
                ) : null}
              </div>
              <p className="flex flex-col gap-4 px-8">
                <span className="site-title-sm text-primary">{person.name}</span>
                <span className="text-content-regular text-secondary">{person.role}</span>
              </p>
            </li>
          ))}
        </ul>
        <p className="px-8 text-content-regular text-secondary">{page.leadership.boardLine}</p>
      </SectionBand>

      <SectionBand id="governance" tone="light" layout="split" heading={page.governance.heading}>
        <SiteLink lang={lang} path={page.governance.link.path} className="site-ink site-r-card group flex flex-col gap-16 p-24 focus-visible:focus-ring lg:p-40">
          {audit ? (
            <span className="flex flex-col gap-8">
              <span className={cn("site-number-value site-on-dark", isLongFigure(audit.value) && "site-number-value-long")}>{audit.value}</span>
              <span className="text-content-regular site-on-dark-soft">{audit.label}</span>
            </span>
          ) : null}
          <span className="site-measure-narrow text-site-lead site-on-dark">{page.governance.body}</span>
          <span className="text-content-regular site-on-dark">
            <CardName>{page.governance.link.label}</CardName>
          </span>
          {audit ? <QuietStamp lang={lang} asAt={audit.asAt} source={audit.source} sourceLong={audit.sourceLong} check={audit.check} /> : null}
        </SiteLink>
      </SectionBand>

      <SectionBand id="work" tone="light" heading={page.work.heading}>
        <CrossLinks lang={lang} links={page.work.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
