import Image from "next/image";
import { CardName } from "@/components/site/blocks/arrow";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { VideoPoster } from "@/components/site/media/video-poster";
import { SiteLink } from "@/components/site/site-link";
import type { ImageRef, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export type StoryFeatureData = {
  id: string;
  topic: string;
  /** The outcome, in one sentence: the card's headline. */
  title: string;
  body?: string;
  who?: string;
  role?: string;
  date: string;
  source: string;
  check: boolean;
  videoId?: string;
  videoTitle?: string;
  poster?: Resolved<ImageRef>;
  /** The story's own page, when it has one. */
  link?: { label: string; path: string };
};

type StoryFeatureProps = {
  lang: Lang;
  story: StoryFeatureData;
  playLabel: string;
  /** 3 under a section's H2 (the default). */
  headingLevel?: 2 | 3;
};

/**
 * The homepage's featured-story object (8 Dec 2026), on any page: one radius-24 object 520 tall from
 * 1024, the ink panel on the left (topic, the outcome, the person and the quiet stamp, "Read the story →"
 * at its foot, the whole object being the link) and the film on the right with the round play button,
 * which loads RSSB's YouTube player only when pressed (it sits above the link). Without a film the
 * poster stands in; without either the ink panel takes the width.
 */
export function StoryFeature({ lang, story, playLabel, headingLevel = 3 }: StoryFeatureProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const film = story.videoId && story.poster;
  const media = film || story.poster;
  return (
    <article aria-labelledby={`story-${story.id}`} className={cn("site-feature-story site-r-card group relative overflow-hidden", !media && "site-feature-story-solo")}>
      <div className="site-ink flex flex-col justify-between gap-40 p-24 md:p-40">
        <p className="text-caption-regular site-on-dark-faint">{story.topic}</p>
        <div className="flex flex-col gap-16">
          <Heading id={`story-${story.id}`} className="site-measure-narrow text-site-h3 site-on-dark">
            {story.title}
          </Heading>
          {story.body ? <p className="site-measure-narrow text-content-regular site-on-dark-soft">{story.body}</p> : null}
        </div>
        <div className="flex flex-wrap items-end justify-between gap-16">
          <div className="flex flex-col gap-8">
            {story.who ? (
              <p className="flex flex-col text-caption-regular">
                <span className="site-on-dark">{story.who}</span>
                {story.role ? <span className="site-on-dark-faint">{story.role}</span> : null}
              </p>
            ) : null}
            <QuietStamp lang={lang} asAt={story.date} source={story.source} check={story.check} />
          </div>
          {story.link ? (
            <SiteLink lang={lang} path={story.link.path} className="site-stretch text-content-regular site-on-dark">
              <CardName>{story.link.label}</CardName>
            </SiteLink>
          ) : null}
        </div>
      </div>
      {film ? (
        <div className="site-feature-story-film site-lift">
          <VideoPoster
            videoId={story.videoId!}
            title={story.videoTitle ?? story.title}
            poster={story.poster!}
            playLabel={playLabel}
            sizes="(min-width: 1248px) 600px, (min-width: 1024px) 50vw, 100vw"
            className="h-full w-full"
            play="round"
          />
        </div>
      ) : story.poster ? (
        <div className="site-feature-story-film relative">
          <Image src={story.poster.src} alt={story.poster.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
        </div>
      ) : null}
    </article>
  );
}
