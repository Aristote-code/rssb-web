import Image from "next/image";
import { VideoPoster } from "@/components/site/media/video-poster";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Link } from "@/components/ui/link";
import { Badge } from "@/components/ui/badge";
import type { ImageRef, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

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
 * Framer's featured story card, as on the homepage: the outcome and its context on the left, the
 * person and the stamp right under them, the group centred against the media; the video poster on the right half (square from 1024), which
 * loads RSSB's YouTube player only when pressed.
 */
export function StoryFeature({ lang, story, playLabel, headingLevel = 3 }: StoryFeatureProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const media = story.videoId && story.poster;
  return (
    <article aria-labelledby={`story-${story.id}`} className="site-card flex flex-col overflow-hidden rounded-xl border border-default bg-surface lg:flex-row">
      <div className="flex flex-col gap-40 p-24 md:p-40 lg:w-1/2 lg:justify-center">
        <div className="flex flex-col gap-24">
          <div className="flex">
            <Badge variant="neutral" size="md">
              {story.topic}
            </Badge>
          </div>
          <Heading id={`story-${story.id}`} className="site-measure font-serif text-site-h2 text-primary">
            {story.title}
          </Heading>
          {story.body ? <p className="site-measure text-site-lead text-secondary">{story.body}</p> : null}
        </div>
        <div className="flex flex-col gap-4">
          {story.who ? (
            <p className="text-content-accent text-primary">
              {story.who}
              {story.role ? <span className="text-secondary"> · {story.role}</span> : null}
            </p>
          ) : null}
          <SourceStamp lang={lang} asAt={story.date} source={story.source} check={story.check} />
          {story.link ? (
            <div className="flex pt-16">
              <Link asChild variant="standalone" size="md" arrow="forward">
                <SiteLink lang={lang} path={story.link.path}>
                  {story.link.label}
                </SiteLink>
              </Link>
            </div>
          ) : null}
        </div>
      </div>
      {media ? (
        <VideoPoster
          videoId={story.videoId!}
          title={story.videoTitle ?? story.title}
          poster={story.poster!}
          playLabel={playLabel}
          sizes="(min-width: 1024px) 600px, 100vw"
          className="aspect-video lg:aspect-square lg:w-1/2"
        />
      ) : story.poster ? (
        <div className="relative aspect-video lg:aspect-square lg:w-1/2">
          <Image src={story.poster.src} alt={story.poster.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
        </div>
      ) : null}
    </article>
  );
}
