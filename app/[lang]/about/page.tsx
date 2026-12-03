import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckMark } from "@/components/site/check-mark";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { Section } from "@/components/site/section";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { DoorCards } from "@/components/site/sections/door-cards";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { MilestoneLine } from "@/components/site/sections/milestone-line";
import { PageHero } from "@/components/site/sections/page-hero";
import { Portrait } from "@/components/site/sections/people-grid";
import { SectionBand } from "@/components/site/sections/section-band";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Link } from "@/components/ui/link";
import { getAboutPage, getFigures, getLeadership, getResourcesPageUi, getSiteSettings, getTimeline } from "@/lib/content";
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
      <PageHero lang={lang} breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]} title={page.hero.title} lead={page.hero.lead}>
        <ul className="grid grid-cols-1 border-t border-default sm:grid-cols-3">
          {page.hero.facts.map((fact, i) => {
            const figure = fact.figureId ? figures.find((f) => f.id === fact.figureId) : undefined;
            const value = figure?.value ?? fact.value;
            const label = figure?.label ?? fact.label;
            const stamp = figure ? { asAt: figure.asAt, source: figure.source, sourceLong: figure.sourceLong, check: figure.check } : fact.stamp;
            return (
              <li key={fact.id} className={i > 0 ? "flex flex-col gap-8 border-t border-default py-24 sm:border-l sm:border-t-0 sm:pl-24" : "flex flex-col gap-8 py-24 sm:pr-24"}>
                <p className="font-serif text-site-h2 tabular-nums text-primary">{value}</p>
                <p className="text-content-regular text-secondary">{label}</p>
                {stamp ? <SourceStamp lang={lang} asAt={stamp.asAt} source={stamp.source} sourceLong={stamp.sourceLong} check={stamp.check} /> : null}
              </li>
            );
          })}
        </ul>
        <figure className="flex flex-col gap-8">
          <div className="site-media-hero relative overflow-hidden rounded-xl">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1248px) 1200px, 100vw" className="object-cover" />
          </div>
          {image.credit ? <figcaption className="font-mono text-site-stamp text-muted">{image.credit}</figcaption> : null}
        </figure>
      </PageHero>

      <SectionBand id="mission" tone="light" layout="split" heading={page.mission.heading}>
        <div className="flex flex-col gap-40">
          <div className="flex flex-col gap-12 border-t border-strong pt-24">
            <h3 className="text-caption-medium text-secondary">{page.mission.missionLabel}</h3>
            <p className="font-serif text-site-h3 text-primary">
              {page.mission.mission} <CheckMark lang={lang} check={page.mission.missionCheck} refId={page.mission.missionRef} />
            </p>
            <p className="text-caption-regular text-secondary">{page.mission.missionNote}</p>
          </div>
          <div className="flex flex-col gap-12 border-t border-strong pt-24">
            <h3 className="text-caption-medium text-secondary">{page.mission.visionLabel}</h3>
            <p className="font-serif text-site-h3 text-primary">{page.mission.vision}</p>
          </div>
          <div className="flex flex-col gap-16 border-t border-strong pt-24">
            <h3 className="text-caption-medium text-secondary">{page.mission.valuesLabel}</h3>
            <ul className="flex flex-wrap gap-x-24 gap-y-8">
              {page.mission.values.map((v) => (
                <li key={v.id} className="text-highlight-medium text-primary">
                  {v.title}
                </li>
              ))}
            </ul>
            <SourceStamp lang={lang} asAt={page.mission.valuesStamp.asAt} source={page.mission.valuesStamp.source} />
          </div>
        </div>
      </SectionBand>

      <SectionBand
        id="in-law"
        tone="subtle"
        heading={page.inLaw.heading}
        lead={page.inLaw.lead}
        action={
          <Link asChild variant="standalone" size="md" arrow="forward">
            <SiteLink lang={lang} path={page.inLaw.link.path}>
              {page.inLaw.link.label}
            </SiteLink>
          </Link>
        }
      >
        <FeatureGrid lang={lang} items={page.inLaw.items} />
        <SourceStamp lang={lang} asAt={page.inLaw.stamp.asAt} source={page.inLaw.stamp.source} />
      </SectionBand>

      <Section tone="dark" aria-labelledby="history-heading" className="bg-gradient-guide">
        <Container className="flex flex-col gap-40">
          <div className="flex flex-col gap-24 md:flex-row md:items-end md:justify-between">
            <h2 id="history-heading" className="site-measure font-serif text-site-h2 text-primary">
              {page.history.heading}
            </h2>
            <Link asChild variant="standalone" size="md" arrow="forward">
              <SiteLink lang={lang} path={page.history.link.path}>
                {page.history.link.label}
              </SiteLink>
            </Link>
          </div>
          <MilestoneLine lang={lang} items={six} regionLabel={page.history.heading} inverse />
        </Container>
      </Section>

      <SectionBand id="runs" tone="light" heading={page.runs.heading} lead={page.runs.lead}>
        <DoorCards lang={lang} items={page.runs.items} figures={figures} layout="thirds" />
      </SectionBand>

      <SectionBand
        id="leadership"
        tone="subtle"
        heading={page.leadership.heading}
        lead={page.leadership.lead}
        action={
          <Link asChild variant="standalone" size="md" arrow="forward">
            <SiteLink lang={lang} path={page.leadership.link.path}>
              {page.leadership.link.label}
            </SiteLink>
          </Link>
        }
      >
        <Reveal as="ul" className="grid grid-cols-2 gap-x-16 gap-y-24 sm:grid-cols-4 lg:grid-cols-8">
          {management.map((person) => (
            <li key={person.id} className="flex flex-col gap-8">
              <Portrait person={person} sizes="(min-width: 1024px) 130px, (min-width: 640px) 25vw, 50vw" />
              <p className="flex flex-col">
                <span className="text-caption-medium text-primary">{person.name}</span>
                <span className="text-caption-regular text-secondary">{person.role}</span>
              </p>
            </li>
          ))}
        </Reveal>
        <p className="text-content-regular text-secondary">{page.leadership.boardLine}</p>
      </SectionBand>

      <SectionBand id="governance" tone="light" layout="split" heading={page.governance.heading}>
        <div className="flex flex-col gap-24 border-t border-strong pt-24">
          <p className="text-site-lead text-primary">{page.governance.body}</p>
          {audit ? <SourceStamp lang={lang} asAt={audit.asAt} source={audit.source} sourceLong={audit.sourceLong} check={audit.check} /> : null}
          <Link asChild variant="standalone" size="md" arrow="forward">
            <SiteLink lang={lang} path={page.governance.link.path}>
              {page.governance.link.label}
            </SiteLink>
          </Link>
        </div>
      </SectionBand>

      <SectionBand id="work" tone="subtle" heading={page.work.heading}>
        <CrossLinks lang={lang} links={page.work.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
