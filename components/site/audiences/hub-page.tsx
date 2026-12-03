import type { Metadata } from "next";
import * as React from "react";
import { Container } from "@/components/site/container";
import { Figure } from "@/components/site/figure";
import { PortalRow } from "@/components/site/audiences/portal-row";
import { SchemeTiles } from "@/components/site/audiences/scheme-tiles";
import { SupportLines } from "@/components/site/portals/support-lines";
import { Section } from "@/components/site/section";
import { Checklist } from "@/components/site/sections/checklist";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { Faq } from "@/components/site/sections/faq";
import { FigureRows } from "@/components/site/sections/figure-rows";
import { MilestoneLine } from "@/components/site/sections/milestone-line";
import { PageHero } from "@/components/site/sections/page-hero";
import { RatesTable } from "@/components/site/sections/rates-table";
import { SectionBand, type Tone } from "@/components/site/sections/section-band";
import { StoryFeature } from "@/components/site/sections/story-feature";
import { TaskList } from "@/components/site/sections/task-list";
import { VideoRow } from "@/components/site/sections/video-row";
import { MomentsStrip } from "@/components/site/services/moments-strip";
import { SiteLink } from "@/components/site/site-link";
import { Link } from "@/components/ui/link";
import type { Audience } from "@/content/types";
import { getAudience, getAudiencePageUi, getAudiences, getFigures, getLifeMoments, getPortals, getSchemes, getServicePageUi, getSiteSettings, getStories } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { getLanguage, href, languages, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type HubId = Extract<Audience["id"], "individuals" | "employers" | "health-facilities">;

export async function hubMetadata(lang: Lang, id: HubId): Promise<Metadata> {
  const audience = await getAudience(lang, id);
  if (!audience?.hub) return {};
  const { meta, hero } = audience.hub;
  const path = `/${audience.slug}`;
  const image = hero.image ?? hero.screen?.image;
  return {
    title: meta.title,
    description: meta.description,
    metadataBase: new URL("https://rssb.rw"),
    alternates: { canonical: href(lang, path), languages: Object.fromEntries(languages.map((l) => [l.htmlLang, href(l.code, path)])) },
    openGraph: {
      title: `${meta.title} · RSSB`,
      description: meta.description,
      type: "website",
      locale: getLanguage(lang).htmlLang,
      ...(image ? { images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] } : {}),
    },
  };
}

/**
 * An audience hub (SITEMAP T4, PATTERNS §4 T4, Framer's "for your role" pages), told to one audience:
 * the promise on indigo with a real photo or product screen; the top tasks as a ruled two-column list;
 * the schemes that cover them; their portal as one feature row; what is changing for them, dated;
 * proof (a public story or video, or stamped figures); their duties and rights; questions with the
 * line to call; then onward links. Each hub puts a different band on indigo and a different shape of
 * proof, so no two hubs read alike. Every word and fact comes from the content layer.
 */
export async function HubPage({ lang, id }: { lang: Lang; id: HubId }) {
  const [audience, audiences, schemes, portals, stories, moments, ui, serviceUi, site] = await Promise.all([
    getAudience(lang, id),
    getAudiences(lang),
    getSchemes(lang),
    getPortals(lang),
    getStories(lang),
    getLifeMoments(lang),
    getAudiencePageUi(lang),
    getServicePageUi(lang),
    getSiteSettings(lang),
  ]);
  const hub = audience?.hub;
  if (!audience || !hub) return null;
  const dictionary = getDictionary(lang);
  const portal = portals.find((p) => p.id === audience.portalId);
  const signIn = site.portalSignIn.find((p) => p.id === audience.portalId);
  const proofFigureIds = hub.proof.kind === "story" ? [] : hub.proof.figureIds;
  const figures = await getFigures(lang, [hub.portal.figureId, ...proofFigureIds]);
  const portalFigure = figures.find((f) => f.id === hub.portal.figureId);
  const proofFigures = proofFigureIds.map((fid) => figures.find((f) => f.id === fid)).filter((f): f is NonNullable<typeof f> => Boolean(f));
  const hubSchemes = hub.schemes.schemeIds.map((sid) => schemes.find((s) => s.id === sid)).filter((s): s is NonNullable<typeof s> => Boolean(s));
  const story = hub.proof.kind === "story" ? stories.find((s) => s.id === (hub.proof as { storyId: string }).storyId) : undefined;
  const others = audiences
    .filter((a) => a.hub && a.id !== audience.id)
    .map((a) => ({ id: a.id, title: a.hub!.hero.eyebrow, line: portals.find((p) => p.id === a.portalId)?.name ?? "", path: `/${a.slug}`, pictogram: a.pictogram }));

  /* The bands after the hero, in order. One is on indigo: the changes for individuals, the proof for
     employers and facilities. */
  const darkBand = id === "individuals" ? "changes" : "proof";
  const bands: { key: string; render: (tone: Tone) => React.ReactNode }[] = [
    {
      key: "tasks",
      render: (tone) =>
        hub.tasks.items.length > 0 ? (
          <SectionBand
            id="tasks"
            tone={tone}
            heading={hub.tasks.heading}
            lead={hub.tasks.lead}
            action={
              <Link asChild variant="standalone" size="md" arrow="forward">
                <SiteLink lang={lang} path={hub.tasks.link.path}>
                  {hub.tasks.link.label}
                </SiteLink>
              </Link>
            }
          >
            <TaskList
              lang={lang}
              items={hub.tasks.items.map((t) => ({ id: t.path, title: t.title, description: t.description, path: t.path }))}
              comingLabel={serviceUi.comingLabel}
              pendingLabel={serviceUi.pendingLabel}
              className="border-b border-default"
            />
          </SectionBand>
        ) : null,
    },
    {
      key: "schemes",
      render: (tone) =>
        hubSchemes.length > 0 ? (
          <SectionBand id="schemes" tone={tone} heading={hub.schemes.heading} lead={hub.schemes.lead}>
            <SchemeTiles lang={lang} schemes={hubSchemes} />
          </SectionBand>
        ) : null,
    },
    {
      key: "portal",
      render: (tone) =>
        portal && signIn ? (
          <Section id="portal" tone={tone === "dark" ? "light" : tone} aria-labelledby="portal-heading">
            <Container>
              <PortalRow
                lang={lang}
                id="portal"
                heading={hub.portal.heading}
                body={hub.portal.body}
                screen={hub.portal.screen}
                figure={portalFigure}
                signIn={{ label: `${ui.signInLabel} ${portal.name}`, url: signIn.url }}
                about={{ label: hub.portal.aboutLabel, path: `/portals/${portal.slug}` }}
                newTabLabel={dictionary.newTab}
              />
            </Container>
          </Section>
        ) : null,
    },
    {
      key: "changes",
      render: (tone) =>
        hub.changes.items.length > 0 ? (
          <SectionBand id="changes" tone={tone} heading={hub.changes.heading} lead={hub.changes.lead}>
            <MilestoneLine lang={lang} items={hub.changes.items} regionLabel={hub.changes.heading} inverse={tone === "dark"} />
          </SectionBand>
        ) : null,
    },
    {
      key: "proof",
      render: (tone) => {
        const proof = hub.proof;
        if (proof.kind === "story") {
          if (!story) return null;
          return (
            <SectionBand id="proof" tone={tone} heading={proof.heading} lead={proof.lead}>
              <StoryFeature
                lang={lang}
                playLabel={dictionary.play}
                story={{
                  id: story.id,
                  topic: story.topic,
                  title: story.summary,
                  body: story.body,
                  who: story.who,
                  role: story.role,
                  date: story.date,
                  source: story.source,
                  check: story.check,
                  videoId: story.videoId,
                  videoTitle: story.videoTitle ?? story.title,
                  poster: story.poster,
                }}
              />
            </SectionBand>
          );
        }
        if (proof.kind === "video") {
          return (
            <SectionBand id="proof" tone={tone} heading={proof.heading} lead={proof.lead}>
              <VideoRow lang={lang} videos={proof.videos} playLabel={dictionary.play} />
              {proofFigures.length > 0 ? (
                <ul className={cn("grid gap-x-24 gap-y-32", proofFigures.length > 1 && "md:grid-cols-2")}>
                  {proofFigures.map((figure) => (
                    <li key={figure.id} className="border-t border-strong pt-24">
                      <Figure lang={lang} figure={figure} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </SectionBand>
          );
        }
        return proofFigures.length > 0 ? (
          <SectionBand id="proof" tone={tone} heading={proof.heading} lead={proof.lead} layout="split">
            <FigureRows lang={lang} figures={proofFigures} />
          </SectionBand>
        ) : null;
      },
    },
    {
      key: "duties",
      render: (tone) =>
        hub.duties.columns.length > 0 ? (
          <SectionBand id="duties" tone={tone} heading={hub.duties.heading} lead={hub.duties.lead}>
            {hub.duties.table ? (
              <div className="flex flex-col gap-24 border-t border-strong pt-32 lg:flex-row lg:gap-24">
                <div className="flex flex-col gap-16 lg:w-5/12 lg:pr-48">
                  <h3 className="font-serif text-site-h3 text-primary">{hub.duties.table.heading}</h3>
                  {hub.duties.table.lead ? <p className="text-site-lead text-secondary">{hub.duties.table.lead}</p> : null}
                </div>
                <RatesTable lang={lang} table={hub.duties.table} className="min-w-0 lg:w-7/12" />
              </div>
            ) : null}
            <div className="grid gap-x-24 gap-y-40 md:grid-cols-2">
              {hub.duties.columns.map((column) => (
                <div key={column.id} className="flex flex-col gap-16">
                  <h3 className="font-serif text-site-h3 text-primary">{column.heading}</h3>
                  <Checklist lang={lang} items={column.items} className="border-b border-default" />
                </div>
              ))}
            </div>
          </SectionBand>
        ) : null,
    },
    {
      key: "faq",
      render: (tone) =>
        hub.faq.items.length > 0 ? (
          <SectionBand
            id="questions"
            tone={tone}
            heading={hub.faq.heading}
            layout="split"
            action={<SupportLines lang={lang} lines={hub.support} className="w-full" />}
          >
            <Faq lang={lang} items={hub.faq.items} />
          </SectionBand>
        ) : null,
    },
    {
      key: "more",
      render: (tone) => (
        <SectionBand id="more" tone={tone} heading={hub.more.heading} lead={hub.more.lead}>
          {hub.more.lifeMoments ? <MomentsStrip lang={lang} moments={moments} label={ui.lifeMomentsLabel} /> : null}
          {others.length > 0 ? (
            <div className="flex flex-col gap-16">
              <h3 className="text-content-accent text-secondary">{hub.more.audiencesLabel}</h3>
              <CrossLinks lang={lang} links={others} />
            </div>
          ) : null}
        </SectionBand>
      ),
    },
  ];

  /* Tones: the dark band is indigo; the light bands around it alternate page and tint. */
  const rendered = bands.map((band) => ({ band, node: band.render("light") })).filter((b) => b.node !== null);
  let lastLight: Tone = "subtle";
  const toned = rendered.map(({ band }) => {
    if (band.key === darkBand) {
      lastLight = "subtle";
      return { band, tone: "dark" as Tone };
    }
    const tone: Tone = lastLight === "light" ? "subtle" : "light";
    lastLight = tone;
    return { band, tone };
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: hub.meta.title,
    description: hub.meta.description,
    audience: { "@type": "Audience", audienceType: hub.hero.eyebrow },
    publisher: { "@type": "GovernmentOrganization", name: site.name, alternateName: site.shortName, url: "https://rssb.rw" },
    hasPart: hub.tasks.items.map((t) => ({ "@type": "WebPage", name: t.title, url: `https://rssb.rw${href(lang, t.path)}` })),
  };

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        lang={lang}
        breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]}
        pictogram={audience.pictogram}
        eyebrow={hub.hero.eyebrow}
        title={hub.hero.title}
        lead={hub.hero.lead}
        actions={[...(portal && signIn ? [{ label: `${ui.signInLabel} ${portal.name}`, path: signIn.url }] : []), { label: hub.hero.tasksLabel, path: "#tasks" }]}
        image={hub.hero.image}
        screen={hub.hero.screen}
        newTabLabel={dictionary.newTab}
      />
      {toned.map(({ band, tone }) => (
        <React.Fragment key={band.key}>{band.render(tone)}</React.Fragment>
      ))}
    </main>
  );
}
