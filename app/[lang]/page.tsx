import Image from "next/image";
import { notFound } from "next/navigation";
import { Arrow, CardName } from "@/components/site/blocks/arrow";
import { BlockHeader } from "@/components/site/blocks/block-header";
import { ClosingBand } from "@/components/site/blocks/closing-band";
import { PictureCard } from "@/components/site/blocks/picture-card";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { RowControls } from "@/components/site/blocks/row-controls";
import { Container } from "@/components/site/container";
import { Hero } from "@/components/site/home/hero";
import { PhoneFrame } from "@/components/site/media/screen-frame";
import { VideoPoster } from "@/components/site/media/video-poster";
import { Section } from "@/components/site/section";
import { AUDIENCE_PHOTO_POSITION } from "@/lib/photo-positions";
import { SiteLink } from "@/components/site/site-link";
import type { Figure, Resolved, Story } from "@/content/types";
import {
  getAudiences,
  getCeoMessage,
  getFigures,
  getHomepage,
  getImpactPageUi,
  getInvestment,
  getLifeMoments,
  getNews,
  getNewsPage,
  getPortals,
  getSchemes,
  getSiteSettings,
  getStories,
} from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { isLang } from "@/lib/i18n";
import { newsPath } from "@/lib/news";
import { pictograms } from "@/lib/pictograms";
import { cn } from "@/lib/cn";

/*
 * Where each photo's subject sits, as CSS object-position, so faces stay clear of the crop and of
 * the caption (checked at 1440 and 390, 8 Dec 2026).
 */
const DOOR_POSITION = AUDIENCE_PHOTO_POSITION;
const STAGE_POSITION: Record<string, string> = {
  "starting-work": "18% 30%",
  "having-a-baby": "52% 30%",
  "hurt-at-work": "80% 35%",
  "saving-on-your-own": "70% 50%",
  retiring: "40% 40%",
  "losing-a-loved-one": "50% 50%",
};

/** A value long enough to need the smaller figure size so it breaks into two even lines. */
const isLong = (value: string) => value.length > 8;

/**
 * The homepage (SITEMAP T1): the owner's hero, then ten sections in the design language of 8 Dec 2026
 * (docs/BRIEF.md): picture doors by audience → the six schemes (tint index) → a row of life stages
 * (picture cards) → RSSB in numbers (numbers on photographs) → the four portals on the one dark stage
 * → stories → investment (picture bento) → who leads and who audits → latest news → everything RSSB
 * does → the closing band. Every card is a picture, ink or tint, and is one link; one quiet action per
 * section. Every word and fact comes from the content layer.
 */
export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const ui = getDictionary(lang);
  const [home, site, figures, audiences, schemes, moments, portals, stories, investment, ceo, news, newsPage, impactUi] = await Promise.all([
    getHomepage(lang),
    getSiteSettings(lang),
    getFigures(lang),
    getAudiences(lang),
    getSchemes(lang),
    getLifeMoments(lang),
    getPortals(lang),
    getStories(lang),
    getInvestment(lang),
    getCeoMessage(lang),
    getNews(lang),
    getNewsPage(lang),
    getImpactPageUi(lang),
  ]);
  const figure = (id: string) => figures.find((f) => f.id === id);
  const story = (id: string) => stories.find((s) => s.id === id);

  // 4 · RSSB in numbers: each figure on its photograph.
  const numbers = home.proofFigureIds.flatMap((id) => {
    const f = figure(id);
    const photo = home.proof.photos.find((p) => p.figureId === id);
    return f && photo ? [{ figure: f, photo }] : [];
  });

  // 6 · Stories.
  const featured = story(home.stories.featuredId);
  const others = home.stories.otherIds.map(story).filter((s): s is Resolved<Story> => Boolean(s));

  // 7 · Investment.
  const mainFigure = figure(home.investment.mainFigureId);
  const [returnFigure, rwandaFigure] = home.investment.figureIds.map(figure);
  const companies = home.investment.companyIds
    .map((id) => investment.companies.find((c) => c.id === id))
    .filter((c): c is (typeof investment.companies)[number] => Boolean(c));

  // 9 · News: the latest dated items, never the upcoming ones.
  const topicName = (id: string) => newsPage.topics.find((t) => t.id === id)?.name;
  const latest = news.filter((n) => !n.upcoming).slice(0, home.news.count);

  const audit = figure(home.trust.auditFigureId);
  const call = site.helpBand.cells.find((c) => c.id === "call");

  return (
    <main id="main" tabIndex={-1} data-page="home" className="site-main">
      <Hero lang={lang} home={home} figures={figures} />

      {/* 1 · Start with who you are: three picture doors, one per audience hub. */}
      <Section aria-labelledby="home-audiences" className="pt-24 md:pt-64">
        <Container className="flex flex-col gap-40">
          <BlockHeader id="home-audiences" heading={home.audiences.heading} />
          <ul className="grid gap-8 md:grid-cols-3">
            {audiences.map((a, i) => (
              <li key={a.id}>
                <PictureCard
                  lang={lang}
                  path={`/${a.slug}`}
                  image={{ src: a.image?.src ?? "" }}
                  sizes="(min-width: 1248px) 395px, (min-width: 768px) 33vw, 100vw"
                  position={DOOR_POSITION[a.id]}
                  priority={i === 0}
                  className="site-door gap-8"
                >
                  <h3 className="site-title-lg site-on-dark">
                    <CardName>{a.name}</CardName>
                  </h3>
                  <p className="text-caption-regular site-on-dark-soft md:text-content-regular">{a.summary}</p>
                </PictureCard>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 2 · The six schemes: one clipped object of tint cells, each pictogram bare at its top left. */}
      <Section aria-labelledby="home-schemes">
        <Container className="flex flex-col gap-40">
          <BlockHeader
            id="home-schemes"
            heading={home.schemes.heading}
            lead={home.schemes.lead}
            action={
              <QuietLink lang={lang} path={home.schemes.link.path}>
                {home.schemes.link.label}
              </QuietLink>
            }
          />
          <ul aria-label={home.schemes.heading} className="site-tint-grid site-scheme-grid site-r-card">
            {schemes.map((scheme) => {
              const art = pictograms[scheme.pictogram];
              return (
                <li key={scheme.id} className="flex">
                  <SiteLink
                    lang={lang}
                    path={`/schemes/${scheme.slug}`}
                    className="site-tint site-scheme-cell site-focus-inset group flex w-full flex-col justify-between gap-24 p-16 md:p-24"
                  >
                    {art.kind === "image" ? (
                      <Image src={art.src} alt="" width={art.width} height={art.height} sizes="88px" quality={90} className="site-scheme-art -ml-4 -mt-4 object-contain" />
                    ) : (
                      <span aria-hidden="true" className="site-scheme-art" />
                    )}
                    <span className="flex flex-col gap-4">
                      <span className="text-highlight-medium text-primary">
                        <CardName>{scheme.name}</CardName>
                      </span>
                      <span className="site-clamp-2 site-two-lines hidden text-content-regular text-secondary sm:block">{scheme.outcome}</span>
                    </span>
                  </SiteLink>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      {/* 3 · RSSB at every stage of life: a row of picture cards that runs off the page's right edge. */}
      <Section aria-labelledby="home-lifeline">
        <div className="flex flex-col gap-40">
          <Container>
            <BlockHeader
              id="home-lifeline"
              heading={home.lifeline.heading}
              lead={home.lifeline.lead}
              action={<RowControls target="home-stages" previousLabel={ui.rowPrevious} nextLabel={ui.rowNext} />}
            />
          </Container>
          <div id="home-stages" role="region" aria-label={home.lifeline.regionLabel} tabIndex={0} className="site-strip">
            <ol className="site-strip-list">
              {moments.map((moment) => {
                const photo = moment.page?.hero.image;
                return (
                  <li key={moment.id} className="site-strip-item">
                    <PictureCard
                      lang={lang}
                      path={`/life/${moment.slug}`}
                      image={{ src: photo?.src ?? "" }}
                      sizes="(min-width: 768px) 360px, 280px"
                      position={STAGE_POSITION[moment.slug]}
                      className="site-stage-card h-full gap-8"
                    >
                      <h3 className="site-title-lg site-on-dark">
                        <CardName>{moment.title}</CardName>
                      </h3>
                      <p className="site-clamp-2 text-content-regular site-on-dark-soft">{moment.schemes.join(" · ")}</p>
                    </PictureCard>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Section>

      {/* 4 · RSSB in numbers: each figure large on a photograph, with its label and its quiet stamp. */}
      <Section aria-labelledby="home-numbers">
        <Container className="flex flex-col gap-40">
          <BlockHeader
            id="home-numbers"
            heading={home.proof.heading}
            action={
              home.proof.link ? (
                <QuietLink lang={lang} path={home.proof.link.path}>
                  {home.proof.link.label}
                </QuietLink>
              ) : undefined
            }
          />
          <ul className="site-number-grid">
            {numbers.map(({ figure: f, photo }) => (
              <li key={f.id}>
                <PictureCard
                  lang={lang}
                  path="/impact/key-figures"
                  image={{ src: photo.image.src }}
                  sizes="(min-width: 1248px) 395px, (min-width: 768px) 33vw, 100vw"
                  position={photo.position}
                  strong
                  className="site-number-card gap-12"
                >
                  <p className={cn("site-number-value site-on-dark", isLong(f.value) && "site-number-value-long")}>{f.value}</p>
                  <p className="text-content-regular site-on-dark-soft">
                    <CardName>{f.label}</CardName>
                  </p>
                  <QuietStamp lang={lang} asAt={f.asAt} source={f.source} sourceLong={f.sourceLong} check={f.check} />
                </PictureCard>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 5 · The four portals: the page's one dark stage, each portal's screen as a vignette in its card. */}
      <section data-theme="dark" aria-labelledby="home-portals" className="site-section site-stage">
        <Container className="flex flex-col gap-40">
          <BlockHeader id="home-portals" heading={home.portals.heading} lead={home.portals.lead} onDark />
          <ul className="site-portal-grid">
            {portals.map((portal) => {
              const screen = portal.screens?.[0];
              const panelId = home.portals.panelFigureIds?.find((p) => p.portalId === portal.id)?.figureId;
              const panel = panelId ? figure(panelId) : undefined;
              return (
                <li key={portal.id} className="flex">
                  <article aria-labelledby={`portal-${portal.id}`} className="site-soft site-r-card group flex w-full flex-col p-8">
                    <div className="site-well site-r-media">
                      {panel ? (
                        <div className="site-well-figure absolute left-16 top-16 flex w-1/2 flex-col gap-8 md:w-2/5 md:left-24 md:top-24">
                          <p className="site-well-value site-on-dark">{panel.value}</p>
                          <p className="text-caption-regular site-on-dark-faint">{panel.label}</p>
                          <QuietStamp lang={lang} asAt={panel.asAt} source={panel.source} sourceLong={panel.sourceLong} check={panel.check} tone="ink" />
                        </div>
                      ) : null}
                      {screen ? (
                        <div className="site-vignette-fade">
                          {screen.frame === "phone" ? (
                            <div className={cn("site-vignette-phone", !panel && "site-vignette-phone-alone")}>
                              <PhoneFrame screen={screen} sizes="(min-width: 768px) 240px, 50vw" />
                            </div>
                          ) : (
                            <div className={cn("site-vignette", panel && "site-vignette-beside")}>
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
        </Container>
      </section>

      {/* 6 · Stories: the featured film as one object, then a film card and a company card. */}
      <Section aria-labelledby="home-stories">
        <Container className="flex flex-col gap-40">
          <BlockHeader
            id="home-stories"
            heading={home.stories.heading}
            action={
              <QuietLink lang={lang} path={home.stories.link.path}>
                {home.stories.link.label}
              </QuietLink>
            }
          />
          <div className="flex flex-col gap-8">
            {featured ? (
              <article aria-labelledby={`story-${featured.id}`} className="site-feature-story site-r-card group relative overflow-hidden">
                <div className="site-ink flex flex-col justify-between gap-40 p-24 md:p-40">
                  <p className="text-caption-regular site-on-dark-faint">{featured.topic}</p>
                  <h3 id={`story-${featured.id}`} className="site-quote site-measure-narrow font-normal site-on-dark-soft">
                    {featured.summary}
                  </h3>
                  <div className="flex flex-wrap items-end justify-between gap-16">
                    <p className="flex flex-col text-caption-regular">
                      <span className="site-on-dark">{featured.who}</span>
                      {featured.role ? <span className="site-on-dark-faint">{featured.role}</span> : null}
                    </p>
                    <SiteLink lang={lang} path={`/impact/stories/${featured.slug}`} className="site-stretch text-caption-regular site-on-dark">
                      {impactUi.readStory}
                      <Arrow />
                    </SiteLink>
                  </div>
                </div>
                {featured.videoId && featured.poster ? (
                  <div className="site-feature-story-film site-lift">
                    <VideoPoster
                      videoId={featured.videoId}
                      title={featured.videoTitle ?? featured.title}
                      poster={featured.poster}
                      playLabel={home.stories.playLabel}
                      sizes="(min-width: 1248px) 600px, (min-width: 1024px) 50vw, 100vw"
                      className="h-full w-full"
                      play="round"
                    />
                  </div>
                ) : null}
              </article>
            ) : null}
            <ul className="grid gap-8 md:grid-cols-2">
              {others.map((s) => {
                const f = figure(s.figureIds[0]) as Resolved<Figure> | undefined;
                if (s.poster) {
                  return (
                    <li key={s.id}>
                      <PictureCard lang={lang} path={`/impact/stories/${s.slug}`} image={{ src: s.poster.src }} sizes="(min-width: 1248px) 596px, (min-width: 768px) 50vw, 100vw" position="0% 25%" className="site-story-card h-full gap-12">
                        <p className="text-caption-regular site-on-dark-faint">{s.topic}</p>
                        <h3 className="site-measure-narrow text-highlight-medium site-on-dark">{s.summary}</h3>
                        <p className="text-caption-regular site-on-dark">
                          {impactUi.readStory}
                          <Arrow />
                        </p>
                      </PictureCard>
                    </li>
                  );
                }
                return (
                  <li key={s.id}>
                    <SiteLink lang={lang} path={`/impact/stories/${s.slug}`} className="site-ink site-story-card site-r-card group flex h-full flex-col justify-between gap-24 p-24 focus-visible:focus-ring lg:p-32">
                      <span className="flex items-center gap-12">
                        {s.logo ? (
                          <span className="flex h-40 w-40 items-center justify-center overflow-hidden rounded-md bg-surface p-2">
                            <Image src={s.logo.src} alt="" width={s.logo.width} height={s.logo.height} className="h-full w-auto object-contain" />
                          </span>
                        ) : null}
                        <span className="text-caption-regular site-on-dark-soft">{s.who}</span>
                      </span>
                      <span className="flex flex-col gap-8">
                        {f ? (
                          <>
                            <span className="site-card-value site-on-dark">{f.value}</span>
                            <span className="site-measure-narrow text-content-regular site-on-dark-soft">{f.label}</span>
                            <QuietStamp lang={lang} asAt={f.asAt} source={f.source} sourceLong={f.sourceLong} check={f.check} tone="ink" />
                          </>
                        ) : (
                          <span className="text-highlight-medium site-on-dark">{s.summary}</span>
                        )}
                        <span className="pt-8 text-caption-regular site-on-dark">
                          <span className="sr-only">{s.summary}. </span>
                          {impactUi.readStory}
                          <Arrow />
                        </span>
                      </span>
                    </SiteLink>
                  </li>
                );
              })}
            </ul>
          </div>
        </Container>
      </Section>

      {/* 7 · Where members' contributions are invested: a picture bento, then the portfolio's logos. */}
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
                  position="50% 60%"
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
              {returnFigure ? (
                <SiteLink lang={lang} path="/impact/investment/how-we-invest" className="site-ink site-invest-side site-r-card group flex flex-col justify-end gap-8 p-24 focus-visible:focus-ring lg:p-32">
                  <span className="site-card-value site-on-dark">{returnFigure.value}</span>
                  <span className="text-content-regular site-on-dark-soft">
                    <CardName>{returnFigure.label}</CardName>
                  </span>
                  <QuietStamp lang={lang} asAt={returnFigure.asAt} source={returnFigure.source} sourceLong={returnFigure.sourceLong} check={returnFigure.check} tone="ink" />
                </SiteLink>
              ) : null}
              {rwandaFigure ? (
                <PictureCard
                  lang={lang}
                  path="/impact/investment/portfolio"
                  image={{ src: home.investment.sideImage.src }}
                  sizes="(min-width: 1248px) 396px, (min-width: 1024px) 33vw, 100vw"
                  position="50% 40%"
                  strong
                  className="site-invest-side gap-8"
                >
                  <p className="site-card-value site-on-dark">{rwandaFigure.value}</p>
                  <p className="text-content-regular site-on-dark-soft">
                    <CardName>{rwandaFigure.label}</CardName>
                  </p>
                  <QuietStamp lang={lang} asAt={rwandaFigure.asAt} source={rwandaFigure.source} sourceLong={rwandaFigure.sourceLong} check={rwandaFigure.check} />
                </PictureCard>
              ) : null}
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

      {/* 8 · Who leads RSSB, and who checks its accounts: the CEO's portrait beside the audit. */}
      <Section aria-labelledby="home-trust">
        <Container className="flex flex-col gap-40">
          <BlockHeader id="home-trust" heading={home.trust.heading} />
          <div className="site-trust">
            <PictureCard
              lang={lang}
              image={{ src: ceo.portrait.src, alt: ceo.portrait.alt }}
              sizes="(min-width: 1248px) 500px, (min-width: 768px) 42vw, 100vw"
              fit="contain"
              className="site-ink site-trust-portrait gap-4"
            >
              <p className="text-highlight-medium site-on-dark">{ceo.name}</p>
              <p className="text-caption-regular site-on-dark-soft">{ceo.role}</p>
            </PictureCard>
            <SiteLink lang={lang} path={home.trust.link.path} className="site-ink site-r-card group flex flex-col justify-between gap-40 p-24 focus-visible:focus-ring md:p-40">
              <span className="text-caption-regular site-on-dark-faint">{home.trust.auditHeading}</span>
              <span className="flex flex-wrap items-end justify-between gap-24">
                {audit ? (
                  <span className="flex flex-col gap-12">
                    <span className="site-card-value site-card-value-xl site-on-dark">{audit.value}</span>
                    <span className="flex flex-col gap-4">
                      <span className="text-content-regular site-on-dark-soft">{audit.label}</span>
                      <span className="site-measure-narrow text-content-regular site-on-dark-faint">{home.trust.auditBody}</span>
                    </span>
                    <QuietStamp lang={lang} asAt={audit.asAt} source={audit.source} sourceLong={audit.sourceLong} check={audit.check} tone="ink" />
                  </span>
                ) : null}
                <span className="text-caption-regular site-on-dark">
                  {home.trust.link.label}
                  <Arrow />
                </span>
              </span>
            </SiteLink>
          </div>
        </Container>
      </Section>

      {/* 9 · Latest from RSSB: three tint cells, each one link. */}
      <Section aria-labelledby="home-news">
        <Container className="flex flex-col gap-40">
          <BlockHeader
            id="home-news"
            heading={home.news.heading}
            action={
              <QuietLink lang={lang} path={home.news.link.path}>
                {home.news.link.label}
              </QuietLink>
            }
          />
          <ul className="site-tint-grid site-news-grid site-r-card">
            {latest.map((n) => (
              <li key={n.id} className="flex">
                <SiteLink lang={lang} path={newsPath(n)} className="site-tint site-news-cell site-focus-inset group flex w-full flex-col justify-between gap-32 p-24 lg:p-32">
                  <span className="text-caption-regular text-secondary">
                    <time>{n.date}</time>
                    {topicName(n.topicId) ? ` · ${topicName(n.topicId)}` : null}
                  </span>
                  <span className="flex flex-col gap-8">
                    <span className="text-highlight-medium text-primary">
                      <CardName>{n.title}</CardName>
                    </span>
                    <span className="site-clamp-2 text-content-regular text-secondary">{n.summary}</span>
                  </span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 10 · Everything RSSB does: the site's ten doors as tint cells. */}
      {home.doors ? (
        <Section aria-labelledby="home-doors">
          <Container className="flex flex-col gap-40">
            <BlockHeader id="home-doors" heading={home.doors.heading} />
            <ul className="site-tint-grid site-doors-grid site-r-card">
              {home.doors.items.map((d) => (
                <li key={d.id} className="flex">
                  <SiteLink lang={lang} path={d.path} className="site-tint site-doors-cell site-focus-inset group flex w-full flex-col gap-4 p-16 md:p-24">
                    <span className="text-content-accent text-primary">
                      <CardName>{d.title}</CardName>
                    </span>
                    <span className="text-caption-regular text-secondary">{d.line}</span>
                  </SiteLink>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {/* 11 · What do you need to do today? The closing band, then the footer. */}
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
