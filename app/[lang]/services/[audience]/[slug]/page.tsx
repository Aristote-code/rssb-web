import type { Metadata } from "next";
import { notFound } from "next/navigation";
import * as React from "react";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { SupportLines } from "@/components/site/portals/support-lines";
import { AtAGlance } from "@/components/site/sections/at-a-glance";
import { ChipList } from "@/components/site/sections/chip-list";
import { Checklist } from "@/components/site/sections/checklist";
import { CrossLinks, type CrossLink } from "@/components/site/sections/cross-links";
import { Faq } from "@/components/site/sections/faq";
import { NoticeBar } from "@/components/site/sections/notice-bar";
import { RatesTable } from "@/components/site/sections/rates-table";
import { SectionBand, type Tone } from "@/components/site/sections/section-band";
import { StepList } from "@/components/site/sections/step-list";
import { StepsCanvas } from "@/components/site/sections/steps-canvas";
import { CheckMark } from "@/components/site/check-mark";
import { TaskList } from "@/components/site/sections/task-list";
import { VideoRow } from "@/components/site/sections/video-row";
import { NextList } from "@/components/site/services/next-list";
import { PrimaryAction } from "@/components/site/services/primary-action";
import { ServiceHero } from "@/components/site/services/service-hero";
import { services as seedServices } from "@/content/seed";
import { getAudiences, getLifeMoments, getPortals, getSchemes, getService, getServicePageUi, getServices, getSiteSettings } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { getLanguage, href, isLang, languages } from "@/lib/i18n";

export const dynamicParams = false;

/** The P1 service pages in every language (the [lang] layout supplies the languages). */
export function generateStaticParams() {
  return seedServices.filter((s) => s.page).map((s) => ({ audience: s.audience, slug: s.slug }));
}

type Params = { params: Promise<{ lang: string; audience: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, audience, slug } = await params;
  if (!isLang(lang)) return {};
  const service = await getService(lang, audience, slug);
  if (!service?.page) return {};
  const { meta } = service.page;
  const path = `/services/${service.audience}/${service.slug}`;
  return {
    title: meta.title,
    description: meta.description,
    metadataBase: new URL("https://rssb.rw"),
    alternates: { canonical: href(lang, path), languages: Object.fromEntries(languages.map((l) => [l.htmlLang, href(l.code, path)])) },
    openGraph: { title: `${meta.title} · RSSB`, description: meta.description, type: "website", locale: getLanguage(lang).htmlLang },
  };
}

/**
 * A service page (SITEMAP T3, PATTERNS §4 T3): one task, said in the person's words, and exactly what
 * to do. The light hero names the task, the result and the place to do it, with the facts at a
 * glance; then what you need, the steps (a tab per way of doing it, a product screen beside them where
 * one exists), what happens next, problems and questions with the right line to call, and related
 * pages. The help band closes the page in the footer. A section the task has nothing for is left
 * out; thin tasks stay short. Every word and fact comes from the content layer.
 */
export default async function ServicePage({ params }: Params) {
  const { lang, audience, slug } = await params;
  if (!isLang(lang)) notFound();
  const [service, all, audiences, schemes, portals, moments, ui, site] = await Promise.all([
    getService(lang, audience, slug),
    getServices(lang),
    getAudiences(lang),
    getSchemes(lang),
    getPortals(lang),
    getLifeMoments(lang),
    getServicePageUi(lang),
    getSiteSettings(lang),
  ]);
  if (!service?.page) notFound();
  const page = service.page;
  const dictionary = getDictionary(lang);
  const who = audiences.find((a) => a.id === service.audience);
  const hubLabel = who?.hub?.hero.eyebrow ?? who?.name ?? "";
  const channels = page.steps?.channels ?? [];

  /* Related: the schemes and the portal as one ruled row; sibling tasks and life moments as a task list. */
  const relatedCards: CrossLink[] = [
    ...page.related.schemeIds
      .map((id) => schemes.find((s) => s.id === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s))
      .map((s) => ({ id: s.id, title: s.name, line: s.outcome, path: `/schemes/${s.slug}` })),
    ...(page.related.portalId
      ? portals
          .filter((p) => p.id === page.related.portalId)
          .map((p) => ({ id: `portal-${p.id}`, title: p.name, line: p.page?.hero.eyebrow ?? p.audience, path: `/portals/${p.slug}` }))
      : []),
  ].slice(0, 4);
  const relatedTasks = [
    ...page.related.serviceIds
      .map((id) => all.find((s) => s.id === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s))
      .map((s) => ({ id: s.id, title: s.title, description: s.summary, path: `/services/${s.audience}/${s.slug}` })),
    ...(page.related.lifeMomentIds ?? [])
      .map((id) => moments.find((m) => m.id === id))
      .filter((m): m is NonNullable<typeof m> => Boolean(m))
      .map((m) => ({ id: `life-${m.id}`, title: m.title, description: m.page?.hero.title ?? m.schemes.join(", "), path: `/life/${m.slug}` })),
  ];

  /* Where the task happens in a portal, that portal's screen hangs off the hero's foot. */
  const portal = page.related.portalId ? portals.find((p) => p.id === page.related.portalId) : undefined;
  const heroScreen = portal?.page?.hero.screen;
  const faq = page.faq ?? [];

  /* The bands after the hero, in order; each renders nothing when its content is missing. */
  const bands: { key: string; render: (tone: Tone) => React.ReactNode }[] = [
    {
      key: "before",
      render: (tone) =>
        page.before && page.before.items.length > 0 ? (
          <SectionBand id="before" tone={tone} heading={page.before.heading} lead={page.before.lead} layout="split">
            <div className="flex flex-col gap-40">
              <Checklist lang={lang} items={page.before.items} />
              {page.before.table ? <RatesTable lang={lang} table={page.before.table} /> : null}
            </div>
          </SectionBand>
        ) : null,
    },
    {
      key: "steps",
      render: (tone) =>
        page.steps && channels.length > 0 ? (
          <SectionBand id="steps" tone={tone} heading={page.steps.heading} lead={page.steps.lead}>
            {channels.length === 1 ? (
              /* One way of doing it: S18, the steps under the one large visual where it happens. */
              <div className="flex flex-col gap-16">
                <StepsCanvas
                  lang={lang}
                  steps={channels[0].steps}
                  stepLabel={ui.stepLabel}
                  screen={channels[0].visual?.kind === "screen" ? channels[0].visual.screen : undefined}
                  image={channels[0].visual?.kind === "image" ? { src: channels[0].visual.image.src, alt: channels[0].visual.image.alt } : undefined}
                />
                {channels[0].note ? (
                  <p className="site-measure text-content-regular text-secondary">
                    {channels[0].note.text} <CheckMark lang={lang} check={channels[0].note.check} refId={channels[0].note.ref} />
                  </p>
                ) : null}
              </div>
            ) : (
              <StepList lang={lang} channels={channels} stepLabel={ui.stepLabel} channelsLabel={ui.channelsLabel} />
            )}
          </SectionBand>
        ) : null,
    },
    {
      key: "table",
      render: (tone) =>
        page.table ? (
          <SectionBand id="rates" tone={tone} heading={page.table.heading} lead={page.table.lead}>
            <RatesTable lang={lang} table={page.table.table} />
          </SectionBand>
        ) : null,
    },
    {
      key: "places",
      render: (tone) =>
        page.places ? (
          <SectionBand id="where-to-pay" tone={tone} heading={page.places.heading} lead={page.places.lead} layout="split">
            <ChipList lang={lang} groups={page.places.groups} />
          </SectionBand>
        ) : null,
    },
    {
      key: "video",
      render: (tone) =>
        page.video && page.video.items.length > 0 ? (
          <SectionBand id="watch" tone={tone} heading={page.video.heading} lead={page.video.lead}>
            <VideoRow lang={lang} videos={page.video.items} playLabel={dictionary.play} />
          </SectionBand>
        ) : null,
    },
    {
      key: "next",
      render: (tone) =>
        page.next && page.next.items.length > 0 ? (
          <SectionBand id="next" tone={tone} heading={page.next.heading} lead={page.next.lead}>
            <NextList lang={lang} items={page.next.items} />
          </SectionBand>
        ) : null,
    },
    {
      key: "problems",
      render: (tone) => (
        <SectionBand id="problems" tone={tone} heading={ui.problemsHeading}>
          {faq.length > 0 ? (
            <div className="lg:w-8/12">
              <Faq lang={lang} items={faq} open />
            </div>
          ) : null}
          <div className="flex flex-col gap-16">
            <h3 className="text-site-h3 text-primary">{ui.somethingWrong}</h3>
            <SupportLines lang={lang} lines={page.support} variant="cards" />
          </div>
        </SectionBand>
      ),
    },
    {
      key: "related",
      render: (tone) =>
        relatedCards.length > 0 || relatedTasks.length > 0 ? (
          <SectionBand id="related" tone={tone} heading={ui.relatedHeading}>
            <div className="flex flex-col gap-40">
              {relatedCards.length > 0 ? (
                <div className="flex flex-col gap-16">
                  <h3 className="text-content-accent text-secondary">{ui.relatedSchemesLabel}</h3>
                  <CrossLinks lang={lang} links={relatedCards} />
                </div>
              ) : null}
              {relatedTasks.length > 0 ? (
                <div className="flex flex-col gap-16">
                  <h3 className="text-content-accent text-secondary">{ui.relatedTasksLabel}</h3>
                  <TaskList lang={lang} items={relatedTasks} comingLabel={ui.comingLabel} pendingLabel={ui.pendingLabel} />
                </div>
              ) : null}
            </div>
          </SectionBand>
        ) : null,
    },
  ];
  const rendered = bands.map((band) => ({ key: band.key, node: band.render("light") })).filter((b) => b.node !== null);
  /* 8 Dec 2026: every section on white; the objects in them carry the surfaces. */
  const tones: Tone[] = rendered.map(() => "light");

  /* schema.org: a HowTo when the first way of doing it has three real steps or more. */
  const firstSteps = channels[0]?.steps ?? [];
  const provider = { "@type": "GovernmentOrganization", name: site.name, alternateName: site.shortName, url: "https://rssb.rw" };
  const jsonLd =
    firstSteps.length >= 3
      ? {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: service.title,
          description: page.meta.description,
          step: firstSteps.map((step, i) => ({ "@type": "HowToStep", position: i + 1, name: step.title, text: step.body ?? step.title })),
          ...(page.before ? { supply: page.before.items.map((item) => ({ "@type": "HowToSupply", name: item.text })) } : {}),
          provider,
        }
      : { "@context": "https://schema.org", "@type": "GovernmentService", name: service.title, description: page.meta.description, provider };

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ServiceHero
        lang={lang}
        breadcrumbs={[
          { label: ui.breadcrumbHome, path: "/" },
          { label: ui.breadcrumbServices, path: "/services" },
          ...(who ? [{ label: hubLabel, path: `/${who.slug}` }] : []),
        ]}
        audience={hubLabel}
        title={service.title}
        outcome={page.outcome}
        actions={
          <div className="flex flex-col gap-24">
            <PrimaryAction lang={lang} action={page.primary} dialLabel={ui.dialLabel} newTabLabel={dictionary.newTab} />
            {page.secondary ? <PrimaryAction lang={lang} action={page.secondary} quiet dialLabel={ui.dialLabel} newTabLabel={dictionary.newTab} /> : null}
          </div>
        }
        glance={<AtAGlance lang={lang} heading={ui.glanceHeading} items={page.glance} />}
        screen={heroScreen}
      />
      <NoticeBar lang={lang} notice={page.notice} tone="light" label={ui.noticeLabel} />
      <RiseIn />
      {bands
        .filter((band) => rendered.some((r) => r.key === band.key))
        .map((band, i) => (
          <React.Fragment key={band.key}>{band.render(tones[i])}</React.Fragment>
        ))}
    </main>
  );
}
