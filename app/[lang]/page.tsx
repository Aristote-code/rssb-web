import Image from "next/image";
import { notFound } from "next/navigation";
import { BlockHeader } from "@/components/site/blocks/block-header";
import { CardRow, CardRowItem } from "@/components/site/blocks/card-row";
import { ClosingBand } from "@/components/site/blocks/closing-band";
import { CrossLinkGrid } from "@/components/site/blocks/cross-link-grid";
import { FeatureRow } from "@/components/site/blocks/feature-row";
import { FeaturedSplit } from "@/components/site/blocks/featured-split";
import { IndexGrid, type IndexCell } from "@/components/site/blocks/index-grid";
import { MediaCardGrid, type MediaCardItem } from "@/components/site/blocks/media-card-grid";
import { ProofRow } from "@/components/site/blocks/proof-row";
import { BentoCaption, BentoCell, BentoFigure, RuledBento } from "@/components/site/blocks/ruled-bento";
import { Container } from "@/components/site/container";
import { Hero } from "@/components/site/home/hero";
import { PhoneFrame } from "@/components/site/media/screen-frame";
import { VideoPoster } from "@/components/site/media/video-poster";
import { Pictogram } from "@/components/site/pictogram";
import { Section } from "@/components/site/section";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Button } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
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
  getSchemeGroups,
  getSchemes,
  getSiteSettings,
  getStories,
} from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { isLang, type Lang } from "@/lib/i18n";
import { newsPath } from "@/lib/news";

/** The section's one action: a quiet standalone link with an arrow. */
function Action({ lang, label, path }: { lang: Lang; label: string; path: string }) {
  return (
    <Link asChild variant="standalone" size="md" arrow="forward">
      <SiteLink lang={lang} path={path}>
        {label}
      </SiteLink>
    </Link>
  );
}

/** A figure set in a card: the value, its label and its source stamp, under a hairline. */
function StampedFigure({ lang, figure }: { lang: Lang; figure: Resolved<Figure> }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-site-h3 tabular-nums text-primary">{figure.value}</p>
      <p className="text-caption-regular text-secondary">{figure.label}</p>
      <SourceStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} className="pt-4" />
    </div>
  );
}

/**
 * The homepage (SITEMAP T1): the owner's hero, then the eleven sections of docs/FRAMER-STUDY.md §6,
 * each built from the block kit in components/site/blocks: proof (K8) → who you are (K2) → the six
 * schemes (K5) → the lifeline (card row) → the four portals (K4) → stories (K9 + K10) → investment
 * (K5) → trust (K9) → news (K10) → everything RSSB does (K6) → the closing band (K12, which replaces the
 * footer's help band on this page). Every word and fact comes from the content layer.
 */
export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const ui = getDictionary(lang);
  const [home, site, figures, audiences, schemes, groups, moments, portals, stories, investment, ceo, news, newsPage, impactUi] = await Promise.all([
    getHomepage(lang),
    getSiteSettings(lang),
    getFigures(lang),
    getAudiences(lang),
    getSchemes(lang),
    getSchemeGroups(lang),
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
  const pick = (ids: string[]) => ids.map(figure).filter((f): f is Resolved<Figure> => Boolean(f));
  const story = (id: string) => stories.find((s) => s.id === id);

  // 2 · Start with who you are: the three audiences, three tasks each, and the hub.
  const audienceCells: IndexCell[] = (home.audiences.taskPaths ?? []).flatMap(({ audienceId, paths }) => {
    const a = audiences.find((x) => x.id === audienceId);
    if (!a) return [];
    const links = paths
      .map((p) => a.tasks?.find((t) => t.path === p))
      .filter((t): t is NonNullable<typeof t> => Boolean(t))
      .map((t) => ({ label: t.title, path: t.path }));
    return [{ id: a.id, title: a.name, line: a.summary, links, more: { label: `${home.audiences.hubLabel} ${a.hubLabel ?? a.name}`, path: `/${a.slug}` } }];
  });

  // 6 · Stories: the featured film, then the others as media cards.
  const featured = story(home.stories.featuredId);
  const featuredFigure = featured ? pick(featured.figureIds)[0] : undefined;
  const storyCards: MediaCardItem[] = home.stories.otherIds
    .map(story)
    .filter((s): s is Resolved<Story> => Boolean(s))
    .map((s) => {
      const f = pick(s.figureIds)[0];
      return {
        id: s.id,
        meta: s.topic,
        title: s.summary,
        path: `/impact/stories/${s.slug}`,
        media:
          s.videoId && s.poster ? (
            <VideoPoster videoId={s.videoId} title={s.videoTitle ?? s.title} poster={s.poster} playLabel={home.stories.playLabel} sizes="(min-width: 1024px) 588px, 100vw" className="h-full w-full" />
          ) : s.logo ? (
            /* No still for a company story: its logo on the page surface, in a hairline frame. */
            <div className="flex h-full w-full items-center justify-center rounded-xl border border-default bg-surface">
              <Image src={s.logo.src} alt={s.who} width={s.logo.width} height={s.logo.height} className="h-1/2 w-auto object-contain" />
            </div>
          ) : undefined,
        extra:
          s.videoId || !f ? (
            <SourceStamp lang={lang} asAt={s.date} source={s.source} check={s.check} />
          ) : (
            <StampedFigure lang={lang} figure={f} />
          ),
      };
    });

  // 7 · Investment.
  const mainFigure = figure(home.investment.mainFigureId);
  const moreFigures = pick(home.investment.figureIds);
  const companies = home.investment.companyIds
    .map((id) => investment.companies.find((c) => c.id === id))
    .filter((c): c is (typeof investment.companies)[number] => Boolean(c));

  // 9 · News: the latest dated items, never the upcoming ones.
  const topicName = (id: string) => newsPage.topics.find((t) => t.id === id)?.name;
  const newsRows: MediaCardItem[] = news
    .filter((n) => !n.upcoming)
    .slice(0, home.news.count)
    .map((n) => ({
      id: n.id,
      meta: (
        <>
          <time>{n.date}</time>
          {topicName(n.topicId) ? ` · ${topicName(n.topicId)}` : null}
        </>
      ),
      title: n.title,
      path: newsPath(n),
      line: n.summary,
      extra: (
        <p className="text-caption-regular text-muted">
          {ui.sourceLabel}: {n.source}
        </p>
      ),
    }));

  const audit = figure(home.trust.auditFigureId);
  const call = site.helpBand.cells.find((c) => c.id === "call");

  return (
    <main id="main" tabIndex={-1} data-page="home" className="site-main">
      <Hero lang={lang} home={home} figures={figures} />

      {/* 1 · RSSB in four figures (K8), straight under the hero's fade. */}
      <Section aria-labelledby="home-proof" className="pb-0 pt-48 md:pb-0 md:pt-64">
        <Container>
          <BlockHeader id="home-proof" heading={home.proof.heading} hidden />
          <ProofRow lang={lang} figures={pick(home.proofFigureIds)} />
        </Container>
      </Section>

      {/* 2 · Start with who you are (K2): the three audiences side by side, not a switch. */}
      <Section aria-labelledby="home-audiences">
        <Container className="flex flex-col gap-40">
          <BlockHeader id="home-audiences" heading={home.audiences.heading} />
          <IndexGrid lang={lang} cells={audienceCells} columns={3} label={home.audiences.heading} />
        </Container>
      </Section>

      {/* 3 · The six schemes (K5): one framed object, a column per group. */}
      <Section aria-labelledby="home-schemes">
        <Container className="flex flex-col gap-40">
          <BlockHeader
            id="home-schemes"
            heading={home.schemes.heading}
            lead={home.schemes.lead}
            action={<Action lang={lang} label={home.schemes.link.label} path={home.schemes.link.path} />}
          />
          <RuledBento label={home.schemes.heading}>
            {groups.map((group) => (
              <BentoCell key={group.id}>
                <h3 id={`scheme-group-${group.id}`} className="px-24 pt-24 text-caption-medium text-secondary">
                  {group.name}
                </h3>
                <ul aria-labelledby={`scheme-group-${group.id}`} className="flex flex-1 flex-col">
                  {schemes
                    .filter((s) => s.group === group.id)
                    .map((scheme, i) => (
                      <li key={scheme.id} className={i > 0 ? "flex flex-1 border-t border-default" : "flex flex-1"}>
                        <SiteLink
                          lang={lang}
                          path={`/schemes/${scheme.slug}`}
                          className="group flex w-full flex-col justify-between gap-32 p-24 transition-colors duration-site-quick ease-site hover:bg-subtle focus-visible:focus-ring"
                        >
                          <Pictogram name={scheme.pictogram} size={96} />
                          <BentoCaption name={scheme.name} line={scheme.outcome} />
                        </SiteLink>
                      </li>
                    ))}
                </ul>
              </BentoCell>
            ))}
          </RuledBento>
        </Container>
      </Section>

      {/* 4 · RSSB at every stage of life: the lifeline, six stages along one line, as a sideways row of cards. */}
      <Section aria-labelledby="home-lifeline">
        <Container className="flex flex-col gap-40">
          <BlockHeader id="home-lifeline" heading={home.lifeline.heading} lead={home.lifeline.lead} />
          <CardRow label={home.lifeline.regionLabel} ordered>
            {moments.map((moment) => (
              <CardRowItem
                key={moment.id}
                above={
                  <>
                    {/* The line: drawn from each node to the next, unbroken from the first stage to the last. */}
                    <span aria-hidden="true" className="site-lifeline-line absolute block" />
                    <span aria-hidden="true" className="site-lifeline-node relative flex items-center justify-center bg-page">
                      <Icon name={moment.icon as IconName} variant="bulk" size={20} className="text-icon-brand" />
                    </span>
                  </>
                }
              >
                <h3 className="text-site-h3 text-primary">
                  <SiteLink
                    lang={lang}
                    path={`/life/${moment.slug}`}
                    className="rounded-sm underline-offset-4 transition-colors duration-site-quick ease-site hover:text-link hover:underline focus-visible:focus-ring"
                  >
                    {moment.title}
                  </SiteLink>
                </h3>
                <div className="flex flex-col gap-8">
                  <p className="text-caption-regular text-muted">{home.lifeline.schemesLabel}</p>
                  <ul className="flex flex-col">
                    {moment.schemes.map((s) => (
                      <li key={s} className="border-t border-default py-8 text-content-regular text-secondary">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-auto flex">
                  <Link asChild variant="standalone" size="sm" arrow="forward">
                    <SiteLink lang={lang} path={moment.nextStep.path}>
                      {moment.nextStep.label}
                    </SiteLink>
                  </Link>
                </div>
              </CardRowItem>
            ))}
          </CardRow>
        </Container>
      </Section>

      {/* 5 · The four portals (K4): a media card with the caption inside, and a side panel. */}
      <Section aria-labelledby="home-portals">
        <Container className="flex flex-col gap-40">
          <BlockHeader id="home-portals" heading={home.portals.heading} lead={home.portals.lead} />
          <ul className="site-feature-row">
            {portals.map((portal) => {
              const screen = portal.screens?.[0];
              const panelId = home.portals.panelFigureIds?.find((p) => p.portalId === portal.id)?.figureId;
              const panelFigure = panelId ? figure(panelId) : undefined;
              return (
                <li key={portal.id}>
                  <FeatureRow
                    titleId={`portal-${portal.id}`}
                    title={portal.name}
                    body={portal.summary}
                    media={
                      screen?.frame === "phone" ? (
                        <div className="flex h-full justify-center py-16">
                          <PhoneFrame screen={screen} sizes="(min-width: 1024px) 240px, 40vw" />
                        </div>
                      ) : screen ? (
                        <div className="relative h-full w-full overflow-hidden rounded-lg border border-default">
                          <Image
                            src={screen.image.src}
                            alt={screen.image.alt}
                            fill
                            sizes="(min-width: 1248px) 580px, (min-width: 768px) 50vw, 100vw"
                            className="object-cover"
                            style={{ objectPosition: `${(screen.focus?.x ?? 0.5) * 100}% ${(screen.focus?.y ?? 0) * 100}%` }}
                          />
                        </div>
                      ) : null
                    }
                    panel={
                      <>
                        <p className="text-content-regular text-secondary">
                          {home.portals.forLabel} {portal.audience.toLowerCase()}
                        </p>
                        {panelFigure ? <StampedFigure lang={lang} figure={panelFigure} /> : null}
                        <div className="mt-auto flex flex-wrap items-center gap-x-24 gap-y-12 pt-8">
                          <Button asChild variant="outline" size="md">
                            <a href={portal.url}>
                              {home.portals.signInLabel} {portal.name}
                            </a>
                          </Button>
                          <Link asChild variant="standalone" size="sm" arrow="forward">
                            <SiteLink lang={lang} path={`/portals/${portal.slug}`}>
                              {home.portals.aboutLabel} {portal.name}
                            </SiteLink>
                          </Link>
                        </div>
                      </>
                    }
                  />
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      {/* 6 · Members, pensioners and companies (K9 featured film + K10 cards). */}
      <Section aria-labelledby="home-stories">
        <Container className="flex flex-col gap-40">
          <BlockHeader id="home-stories" heading={home.stories.heading} action={<Action lang={lang} label={home.stories.link.label} path={home.stories.link.path} />} />
          {featured ? (
            <FeaturedSplit
              id={`story-${featured.id}`}
              meta={featured.topic}
              title={featured.summary}
              body={featured.body}
              media={
                featured.videoId && featured.poster ? (
                  <VideoPoster
                    videoId={featured.videoId}
                    title={featured.videoTitle ?? featured.title}
                    poster={featured.poster}
                    playLabel={home.stories.playLabel}
                    sizes="(min-width: 1024px) 600px, 100vw"
                    className="h-full w-full"
                  />
                ) : null
              }
              action={<Action lang={lang} label={impactUi.readStory} path={`/impact/stories/${featured.slug}`} />}
            >
              <div className="flex flex-col gap-4">
                <p className="text-content-accent text-primary">
                  {featured.who}
                  {featured.role ? <span className="text-secondary"> · {featured.role}</span> : null}
                </p>
                <SourceStamp lang={lang} asAt={featured.date} source={featured.source} check={featured.check} />
              </div>
              {featuredFigure ? <StampedFigure lang={lang} figure={featuredFigure} /> : null}
            </FeaturedSplit>
          ) : null}
          <MediaCardGrid lang={lang} items={storyCards} />
        </Container>
      </Section>

      {/* 7 · Where members' contributions are invested (K5). */}
      <Section aria-labelledby="home-investment">
        <Container className="flex flex-col gap-40">
          <BlockHeader
            id="home-investment"
            heading={home.investment.heading}
            lead={home.investment.lead}
            action={<Action lang={lang} label={home.investment.link.label} path={home.investment.link.path} />}
          />
          <RuledBento label={home.investment.heading}>
            {mainFigure ? (
              <BentoCell span="wide" tall className="gap-8 p-8">
                <div className="relative aspect-video overflow-hidden rounded-lg lg:aspect-auto lg:flex-1">
                  <Image src={home.investment.image.src} alt={home.investment.image.alt} fill sizes="(min-width: 1248px) 784px, 100vw" className="object-cover" />
                </div>
                <BentoFigure lang={lang} figure={mainFigure} className="p-16 md:p-24" />
              </BentoCell>
            ) : null}
            {moreFigures.map((f) => (
              <BentoCell key={f.id} className="justify-end p-24">
                <BentoFigure lang={lang} figure={f} />
              </BentoCell>
            ))}
            <BentoCell span="full" className="gap-24 p-24">
              <h3 id="home-portfolio" className="text-caption-medium text-secondary">
                {home.investment.portfolioHeading}
              </h3>
              <ul aria-labelledby="home-portfolio" className="site-logo-grid">
                {companies.map((c) => (
                  <li key={c.id} className="flex flex-col gap-12">
                    <div className="site-logo-plate flex items-center justify-start py-16">
                      {c.logo ? (
                        <Image
                          src={c.logo.src}
                          alt=""
                          width={c.logo.width}
                          height={c.logo.height}
                          unoptimized={c.logo.src.endsWith(".svg")}
                          className="h-full w-auto object-contain"
                        />
                      ) : null}
                    </div>
                    <div className="flex flex-col">
                      <p className="text-caption-medium text-primary">{c.name}</p>
                      <p className="text-caption-regular text-secondary">{c.sector}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </BentoCell>
          </RuledBento>
        </Container>
      </Section>

      {/* 8 · Who leads RSSB, and who checks its accounts (K9): the CEO's portrait beside the audit. */}
      <Section aria-labelledby="home-trust">
        <Container className="flex flex-col gap-40">
          <BlockHeader id="home-trust" heading={home.trust.heading} />
          <FeaturedSplit
            id="home-audit"
            meta={
              /* On phones the 16:9 crop leaves no room for the caption on the portrait: the name goes here. */
              <span className="lg:hidden">
                {ceo.name} · {ceo.role}
              </span>
            }
            title={home.trust.auditHeading}
            body={home.trust.auditBody}
            media={
              <figure className="h-full w-full">
                <Image src={ceo.portrait.src} alt={ceo.portrait.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover object-top" />
                <figcaption className="absolute bottom-16 left-16 hidden flex-col rounded-md bg-surface px-12 py-8 lg:flex">
                  <span className="text-caption-medium text-primary">{ceo.name}</span>
                  <span className="text-caption-regular text-secondary">{ceo.role}</span>
                </figcaption>
              </figure>
            }
            action={<Action lang={lang} label={home.trust.link.label} path={home.trust.link.path} />}
          >
            {audit ? <StampedFigure lang={lang} figure={audit} /> : null}
          </FeaturedSplit>
        </Container>
      </Section>

      {/* 9 · Latest from RSSB (K10 rows): the dated items, never the upcoming ones. */}
      <Section aria-labelledby="home-news">
        <Container className="flex flex-col gap-40">
          <BlockHeader id="home-news" heading={home.news.heading} action={<Action lang={lang} label={home.news.link.label} path={home.news.link.path} />} />
          <MediaCardGrid lang={lang} items={newsRows} layout="rows" />
        </Container>
      </Section>

      {/* 10 · Everything RSSB does (K6): the site's ten doors. */}
      {home.doors ? (
        <Section aria-labelledby="home-doors">
          <Container className="flex flex-col gap-40">
            <BlockHeader id="home-doors" heading={home.doors.heading} />
            <CrossLinkGrid lang={lang} links={home.doors.items} label={home.doors.heading} />
          </Container>
        </Section>
      ) : null}

      {/* 11 · What do you need to do today? (K12), then the footer. */}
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
                className="rounded-sm text-primary underline underline-offset-4 transition-colors duration-site-quick ease-site hover:text-secondary focus-visible:focus-ring focus-visible:focus-ring-inverse"
              >
                {call.link.label}
              </a>{" "}
              {call.body}
            </p>
          ) : null
        }
      />
    </main>
  );
}
