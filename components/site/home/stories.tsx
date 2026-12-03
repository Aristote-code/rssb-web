import Image from "next/image";
import { Container } from "@/components/site/container";
import { VideoPoster } from "@/components/site/media/video-poster";
import { Reveal } from "@/components/site/reveal";
import { Section } from "@/components/site/section";
import { SectionHeader } from "@/components/site/section-header";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Badge } from "@/components/ui/badge";
import { Grid } from "@/components/ui/grid";
import { Link } from "@/components/ui/link";
import type { Figure, Homepage, Resolved, Story } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type StoriesProps = { lang: Lang; home: Resolved<Homepage>; stories: Resolved<Story>[]; figures: Resolved<Figure>[] };

function Who({ lang, story }: { lang: Lang; story: Resolved<Story> }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-content-accent text-primary">
        {story.who}
        {story.role ? <span className="text-secondary"> · {story.role}</span> : null}
      </p>
      <SourceStamp lang={lang} asAt={story.date} source={story.source} check={story.check} />
    </div>
  );
}

/**
 * Stories: Framer's featured-story card (an outcome on the left, the pensioner video on the right),
 * then two smaller story cards. Only public stories; first names only, as RSSB published them.
 */
export function Stories({ lang, home, stories, figures }: StoriesProps) {
  const copy = home.stories;
  const featured = stories.find((s) => s.id === copy.featuredId);
  const others = copy.otherIds.map((id) => stories.find((s) => s.id === id)).filter((s): s is Resolved<Story> => Boolean(s));
  return (
    <Section tone="subtle" aria-labelledby="home-stories">
      <Container className="flex flex-col gap-40">
        <SectionHeader
          id="home-stories"
          heading={copy.heading}
          action={
            <Link asChild variant="standalone" size="md" arrow="forward">
              <SiteLink lang={lang} path={copy.link.path}>
                {copy.link.label}
              </SiteLink>
            </Link>
          }
        />
        {featured ? (
          <article aria-labelledby={`story-${featured.id}`} className="flex flex-col overflow-hidden rounded-xl border border-default bg-surface lg:flex-row">
            <div className="flex flex-col gap-40 p-24 md:p-40 lg:w-1/2">
              <div className="flex flex-col gap-24">
                <div className="flex">
                  <Badge variant="neutral" size="md">
                    {featured.topic}
                  </Badge>
                </div>
                <h3 id={`story-${featured.id}`} className="site-measure font-serif text-site-h2 text-primary">
                  {featured.summary}
                </h3>
                {featured.body ? <p className="site-measure text-site-lead text-secondary">{featured.body}</p> : null}
              </div>
              <div className="mt-auto">
                <Who lang={lang} story={featured} />
              </div>
            </div>
            {featured.videoId && featured.poster ? (
              <VideoPoster
                videoId={featured.videoId}
                title={featured.videoTitle ?? featured.title}
                poster={featured.poster}
                playLabel={copy.playLabel}
                sizes="(min-width: 1024px) 600px, 100vw"
                className="aspect-video lg:aspect-square lg:w-1/2"
              />
            ) : null}
          </article>
        ) : null}
        <Reveal>
          <Grid as="ul" columns={2} gap={24} aria-label={copy.heading}>
            {others.map((story) => {
              const figure = figures.find((f) => story.figureIds.includes(f.id));
              return (
                <li key={story.id} className="grid">
                  {story.videoId && story.poster ? (
                    <article aria-labelledby={`story-${story.id}`} className="flex flex-col overflow-hidden rounded-xl border border-default bg-surface">
                      <VideoPoster
                        videoId={story.videoId}
                        title={story.videoTitle ?? story.title}
                        poster={story.poster}
                        playLabel={copy.playLabel}
                        sizes="(min-width: 1024px) 588px, 100vw"
                        className="aspect-video"
                      />
                      <div className="flex flex-1 flex-col gap-24 p-24 md:p-32">
                        <div className="flex">
                          <Badge variant="neutral" size="md">
                            {story.topic}
                          </Badge>
                        </div>
                        <h3 id={`story-${story.id}`} className="font-serif text-site-h3 text-primary">
                          {story.summary}
                        </h3>
                        <div className="mt-auto">
                          <Who lang={lang} story={story} />
                        </div>
                      </div>
                    </article>
                  ) : (
                    /* A figure-led card: the stamped number is the moment; the logo sits small beside the name. */
                    <article aria-labelledby={`story-${story.id}`} className="flex flex-col justify-between gap-40 rounded-xl border border-default bg-surface p-24 md:p-32">
                      <div className="flex flex-col gap-24">
                        <div className="flex">
                          <Badge variant="neutral" size="md">
                            {story.topic}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-12">
                          {story.logo ? (
                            <Image src={story.logo.src} alt="" width={story.logo.width} height={story.logo.height} className="h-40 w-auto" />
                          ) : null}
                          <p className="flex flex-col">
                            <span className="text-content-accent text-primary">{story.who}</span>
                            {story.role ? <span className="text-caption-regular text-secondary">{story.role}</span> : null}
                          </p>
                        </div>
                      </div>
                      {figure ? (
                        <div className="flex flex-col gap-8">
                          <p className="font-serif text-site-figure tabular-nums text-primary">{figure.value}</p>
                          <p className="text-content-regular text-secondary">{figure.label}</p>
                          <SourceStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} />
                        </div>
                      ) : null}
                      <h3 id={`story-${story.id}`} className="font-serif text-site-h3 text-primary">
                        {story.summary}
                      </h3>
                    </article>
                  )}
                </li>
              );
            })}
          </Grid>
        </Reveal>
      </Container>
    </Section>
  );
}
