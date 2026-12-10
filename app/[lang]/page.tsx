import Image from "next/image";
import { notFound } from "next/navigation";
import { Arrow, CardName } from "@/components/site/blocks/arrow";
import { BlockHeader } from "@/components/site/blocks/block-header";
import { ClosingBand } from "@/components/site/blocks/closing-band";
import { PictureCard } from "@/components/site/blocks/picture-card";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { Container } from "@/components/site/container";
import { Hero } from "@/components/site/home/hero";
import { PhoneFrame } from "@/components/site/media/screen-frame";
import { Section } from "@/components/site/section";
import { NoticeBar } from "@/components/site/sections/notice-bar";
import { StoryFeature } from "@/components/site/sections/story-feature";
import { SiteLink } from "@/components/site/site-link";
import { FadingCovers } from "@/components/site/story/fading-covers";
import { LinkList } from "@/components/site/story/link-list";
import { LitStatement } from "@/components/site/story/lit-statement";
import { Numeral } from "@/components/site/story/numeral";
import { OutcomeCells } from "@/components/site/story/outcome-cells";
import type { Notice, Resolved } from "@/content/types";
import {
  getAudiences,
  getFigures,
  getHomepage,
  getImpactPageUi,
  getInvestment,
  getLifeMoments,
  getNews,
  getPortals,
  getPortalsOverview,
  getSchemes,
  getSiteSettings,
  getStories,
} from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { isLang } from "@/lib/i18n";
import { newsPath } from "@/lib/news";

/*
 * Where each moment's photo has its subject, as CSS object-position, so the cover keeps the people in
 * its 16:9 window (checked at 1440 and 390, 9 Dec 2026).
 */
const COVER_POSITION: Record<string, string> = {
  "starting-work": "18% 30%",
  "having-a-baby": "40% 30%",
  "hurt-at-work": "50% 30%",
  "saving-on-your-own": "60% 80%",
  retiring: "40% 40%",
  "losing-a-loved-one": "50% 50%",
};

/**
 * The homepage (SITEMAP T1), told as one story (9 Dec 2026, plan-A.md): RSSB is Rwanda's social
 * security, there for you at each moment of life; you can see what it pays and who checks it, reach it
 * from your phone, and see where your money is invested. Under the owner's hero: the newest news as a
 * notice bar → what RSSB is, lit word by word as you scroll (the page's key device) → the six moments
 * of life as fading covers → straight to a scheme or a hub → a member's film and four figures in
 * sentences → the four portals and two short codes on the one dark stage → where the money is invested
 * → the closing band. Every word and fact comes from the content layer.
 */
export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const ui = getDictionary(lang);
  const [home, site, figures, audiences, schemes, moments, portals, portalsOverview, stories, investment, news, impactUi] = await Promise.all([
    getHomepage(lang),
    getSiteSettings(lang),
    getFigures(lang),
    getAudiences(lang),
    getSchemes(lang),
    getLifeMoments(lang),
    getPortals(lang),
    getPortalsOverview(lang),
    getStories(lang),
    getInvestment(lang),
    getNews(lang),
    getImpactPageUi(lang),
  ]);
  const figure = (id: string) => figures.find((f) => f.id === id);

  // Under the hero: the newest dated news item that has happened (an upcoming change is not news yet).
  const newest = news.find((n) => !n.upcoming);
  const latest: Resolved<Notice> | undefined = newest
    ? { date: newest.date, kind: home.latest.kind, text: newest.title, link: { label: home.latest.read, path: newsPath(newest) } }
    : undefined;

  // 2 · The six moments, each its life page's hero photo, schemes and promise.
  const covers = moments.flatMap((m) =>
    m.page
      ? [{ id: m.id, path: `/life/${m.slug}`, image: { src: m.page.hero.image.src }, position: COVER_POSITION[m.slug], tag: m.schemes.join(" · "), title: m.title, line: m.coverLine ?? m.page.hero.title }]
      : [],
  );

  // 3 · Straight to a scheme or a hub.
  const doors = [
    ...home.straight.schemeIds.flatMap((id) => {
      const s = schemes.find((x) => x.id === id);
      return s ? [{ id: s.id, title: s.name, path: `/schemes/${s.slug}` }] : [];
    }),
    ...home.straight.audienceIds.flatMap((id) => {
      const a = audiences.find((x) => x.id === id);
      return a ? [{ id: a.id, title: a.name, path: `/${a.slug}` }] : [];
    }),
  ];

  // 4 · What RSSB pays, and who checks it.
  const featured = stories.find((s) => s.id === home.trust.storyId);
  const cells = home.trust.cells.flatMap((c) => {
    const f = figure(c.figureId);
    return f ? [{ id: f.id, key: f.value, rest: c.rest, stamp: { asAt: f.asAt, source: f.source, sourceLong: f.sourceLong, check: f.check } }] : [];
  });

  // 5 · The short codes under the portals.
  const phoneLines = home.portals.phoneLineIds.flatMap((id) => portalsOverview.offline.lines.filter((l) => l.id === id));

  // 6 · Investment.
  const mainFigure = figure(home.investment.mainFigureId);
  const [returnFigure, rwandaFigure] = home.investment.figureIds.map(figure);
  const companies = home.investment.companyIds
    .map((id) => investment.companies.find((c) => c.id === id))
    .filter((c): c is (typeof investment.companies)[number] => Boolean(c));

  const call = site.helpBand.cells.find((c) => c.id === "call");

  return (
    <main id="main" tabIndex={-1} data-page="home" className="site-main">
      <Hero lang={lang} home={home} figures={figures} />
      <NoticeBar lang={lang} notice={latest} label={home.latest.label} />
      <RiseIn />

      {/* 1 · What RSSB is: the statement that lights up as you scroll (S75), then RSSB's member-first line. */}
      <Section aria-labelledby="home-what">
        <Container>
          <h2 id="home-what" className="sr-only">
            {home.statement.heading}
          </h2>
          <LitStatement
            body={home.statement.body}
            line={home.statement.line}
            translation={home.statement.lineTranslation}
            stamp={{ label: home.statement.stamp.label, source: home.statement.stamp.source }}
          />
        </Container>
      </Section>

      {/* 2 · Start from what is happening now: the six moments as fading covers (S41). */}
      <Section aria-labelledby="home-moments" className="pt-0 md:pt-0">
        <Container className="flex flex-col gap-40">
          <BlockHeader
            id="home-moments"
            heading={home.moments.heading}
            action={
              <QuietLink lang={lang} path={home.moments.link.path}>
                {home.moments.link.label}
              </QuietLink>
            }
          />
          <FadingCovers lang={lang} items={covers} label={home.moments.heading} />
        </Container>
      </Section>

      {/* 3 · Go straight to: the six schemes and the three hubs as a compact list (S26). */}
      <Section aria-labelledby="home-straight" className="pt-0 md:pt-0">
        <Container className="flex flex-col gap-40">
          <BlockHeader id="home-straight" heading={home.straight.heading} />
          <LinkList lang={lang} items={doors} group="straight" label={home.straight.heading} />
        </Container>
      </Section>

      {/* 4 · What RSSB pays, and who checks it: a member's film (S13), then four figures in sentences (S14). */}
      <Section aria-labelledby="home-trust" className="pt-0 md:pt-0">
        <Container className="flex flex-col gap-40">
          <BlockHeader
            id="home-trust"
            heading={home.trust.heading}
            action={
              <QuietLink lang={lang} path={home.trust.link.path}>
                {home.trust.link.label}
              </QuietLink>
            }
          />
          <div className="flex flex-col gap-8">
            {featured ? (
              <StoryFeature
                lang={lang}
                playLabel={home.trust.playLabel}
                story={{
                  id: featured.id,
                  topic: featured.topic,
                  title: featured.summary,
                  body: featured.body,
                  who: featured.who,
                  role: featured.role,
                  date: featured.date,
                  source: featured.source,
                  check: featured.check,
                  videoId: featured.videoId,
                  videoTitle: featured.videoTitle ?? featured.title,
                  poster: featured.poster,
                  link: { label: impactUi.readStory, path: `/impact/stories/${featured.slug}` },
                }}
              />
            ) : null}
            <OutcomeCells lang={lang} cells={cells} label={home.trust.heading} />
          </div>
        </Container>
      </Section>

      {/* 5 · The four portals: the page's one dark stage, each portal's screen as a vignette in its card;
          under them two short codes for any phone. */}
      <section data-theme="dark" aria-labelledby="home-portals" className="site-section site-stage">
        <Container className="flex flex-col gap-40">
          <BlockHeader id="home-portals" heading={home.portals.heading} lead={home.portals.lead} onDark />
          <ul className="site-portal-grid">
            {portals.map((portal) => {
              const screen = portal.stage ?? portal.screens?.[0];
              return (
                <li key={portal.id} className="flex">
                  <article aria-labelledby={`portal-${portal.id}`} className="site-soft site-r-card group flex w-full flex-col p-8">
                    <div className="site-well site-r-media">
                      {screen ? (
                        <div className="site-vignette-fade">
                          {screen.frame === "phone" ? (
                            <div className="site-vignette-phone site-vignette-phone-alone">
                              <PhoneFrame screen={screen} sizes="(min-width: 768px) 280px, 50vw" fitImage />
                            </div>
                          ) : (
                            <div className="site-vignette">
                              <Image
                                src={screen.image.src}
                                alt={screen.image.alt}
                                width={screen.image.width}
                                height={screen.image.height}
                                sizes="(min-width: 1248px) 900px, (min-width: 768px) 75vw, 150vw"
                                className="block h-auto w-full"
                              />
                            </div>
                          )}
                        </div>
                      ) : null}
                    </div>
                    <div className="flex flex-1 flex-col gap-8 px-16 pb-16 pt-16 md:px-24 md:pb-24 md:pt-24">
                      <div className="flex items-baseline justify-between gap-16">
                        <h3 id={`portal-${portal.id}`} className="text-highlight-medium site-on-dark">
                          <SiteLink lang={lang} path={`/portals/${portal.slug}`} className="site-stretch">
                            <CardName>{portal.name}</CardName>
                          </SiteLink>
                        </h3>
                        {portal.url ? (
                          <a
                            href={portal.url}
                            aria-label={`${home.portals.signInLabel} ${portal.name}`}
                            className="site-lift group/sign shrink-0 rounded-sm text-caption-regular site-on-dark focus-visible:focus-ring focus-visible:focus-ring-inverse"
                          >
                            {ui.signIn}
                            <Arrow className="group-hover/sign:opacity-100" />
                          </a>
                        ) : null}
                      </div>
                      {portal.summary ? <p className="text-content-regular site-on-dark-faint">{portal.summary}</p> : null}
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
          {phoneLines.length > 0 ? (
            <ul aria-label={portalsOverview.offline.heading} className="grid gap-8 md:grid-cols-2">
              {phoneLines.map((line) => (
                <li key={line.id} className="flex">
                  <SiteLink
                    lang={lang}
                    path={portalsOverview.offline.link.path}
                    className="site-soft site-r-card group flex w-full flex-wrap items-baseline gap-x-24 gap-y-8 p-24 focus-visible:focus-ring focus-visible:focus-ring-inverse md:p-32"
                  >
                    <span className="site-title-lg font-mono site-on-dark">{line.value}</span>
                    <span className="flex min-w-0 flex-1 flex-col gap-4">
                      <span className="text-content-regular site-on-dark">
                        <CardName>{line.label}</CardName>
                      </span>
                      {line.note ? <span className="text-caption-regular site-on-dark-faint">{line.note}</span> : null}
                    </span>
                  </SiteLink>
                </li>
              ))}
            </ul>
          ) : null}
        </Container>
      </section>

      {/* 6 · Where members' contributions are invested: the convention centre at night carrying the assets,
          two ink cards with fading numerals, then the portfolio's logos. */}
      <Section aria-labelledby="home-investment">
        <Container className="flex flex-col gap-40">
          <BlockHeader
            id="home-investment"
            heading={home.investment.heading}
            lead={home.investment.lead}
            action={
              <QuietLink lang={lang} path={home.investment.link.path}>
                {home.investment.link.label}
              </QuietLink>
            }
          />
          <div className="flex flex-col gap-8">
            <div className="site-invest">
              {mainFigure ? (
                <PictureCard
                  lang={lang}
                  path="/impact/investment"
                  image={{ src: home.investment.image.src }}
                  sizes="(min-width: 1248px) 796px, (min-width: 1024px) 66vw, 100vw"
                  position="45% 60%"
                  strong
                  className="site-invest-main gap-8"
                >
                  <p className="site-card-value site-card-value-lg site-on-dark">{mainFigure.value}</p>
                  <p className="text-content-regular site-on-dark-soft">
                    <CardName>{mainFigure.label}</CardName>
                  </p>
                  <QuietStamp lang={lang} asAt={mainFigure.asAt} source={mainFigure.source} sourceLong={mainFigure.sourceLong} check={mainFigure.check} />
                  {home.investment.image.credit ? <p className="site-credit text-site-stamp site-on-dark-faint">{home.investment.image.credit}</p> : null}
                </PictureCard>
              ) : null}
              {[
                { f: returnFigure, path: "/impact/investment/how-we-invest" },
                { f: rwandaFigure, path: "/impact/investment/portfolio" },
              ].map(({ f, path }) =>
                f ? (
                  <SiteLink
                    key={f.id}
                    lang={lang}
                    path={path}
                    className="site-ink site-ink-plain site-invest-side site-r-card group flex flex-col justify-end gap-8 p-24 focus-visible:focus-ring lg:p-32"
                  >
                    <Numeral value={f.value} tone="ink" size={72} as="span" className="block" />
                    <span className="text-content-regular site-on-dark-soft">
                      <CardName>{f.label}</CardName>
                    </span>
                    <QuietStamp lang={lang} asAt={f.asAt} source={f.source} sourceLong={f.sourceLong} check={f.check} tone="ink" />
                  </SiteLink>
                ) : null,
              )}
            </div>
            <div className="site-tint site-r-card flex flex-col gap-24 p-24 md:p-32 lg:flex-row lg:items-center lg:gap-48">
              <h3 id="home-portfolio" className="site-portfolio-head shrink-0 text-caption-regular text-secondary">
                {home.investment.portfolioHeading}
              </h3>
              <ul aria-labelledby="home-portfolio" className="site-logo-row flex-1">
                {companies.map((c) => (
                  <li key={c.id} className="flex items-center">
                    {c.logo ? (
                      <Image
                        src={c.logo.src}
                        alt={`${c.name}, ${c.sector}`}
                        width={c.logo.width}
                        height={c.logo.height}
                        unoptimized={c.logo.src.endsWith(".svg")}
                        className="site-logo-blend"
                      />
                    ) : (
                      <span className="text-caption-regular text-secondary">{c.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* 7 · What do you need to do today? The closing band, then the footer. */}
      <ClosingBand
        lang={lang}
        id="home-closing"
        heading={home.hero.searchLabel}
        search={{ label: home.hero.searchLabel, placeholder: home.hero.searchPlaceholder, submit: home.hero.searchSubmit }}
        popular={{ label: home.hero.tasksLabel, links: home.hero.tasks.map((t) => ({ label: t.title, path: t.path })) }}
        footnote={
          call ? (
            <p>
              <a
                href={call.link.path}
                className="group rounded-sm site-on-dark transition-colors duration-site-quick ease-site focus-visible:focus-ring focus-visible:focus-ring-inverse"
              >
                <CardName>{call.link.label}</CardName>
              </a>{" "}
              {call.body}
            </p>
          ) : null
        }
      />
    </main>
  );
}
