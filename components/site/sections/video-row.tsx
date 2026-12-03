import { ScreenShot } from "@/components/site/media/screen-crop";
import { VideoPoster } from "@/components/site/media/video-poster";
import { Reveal } from "@/components/site/reveal";
import type { Resolved, VideoRef } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type VideoRowProps = {
  lang: Lang;
  videos: Resolved<VideoRef>[];
  /** "Play video". */
  playLabel: string;
};

function Caption({ video, large }: { video: Resolved<VideoRef>; large?: boolean }) {
  return (
    <div className="flex flex-col gap-8">
      <h3 lang={video.titleLang} className={large ? "font-serif text-site-h3 text-primary" : "text-highlight-medium text-primary"}>
        {video.title}
      </h3>
      <p className="text-content-regular text-secondary">{video.about}</p>
      <p className="font-mono text-site-stamp text-muted">
        {video.date} · YouTube · {video.language}
      </p>
    </div>
  );
}

/**
 * Help and tutorials (PATTERNS T5 §9): RSSB's own videos as 16:9 posters that load the player only
 * when pressed, each with its title as published (in its own language), what it explains, and its
 * date. One video sits beside its caption; two or four make two columns; three, three. A tutorial
 * whose thumbnail repeats another's shows a legible crop of the screen it teaches instead.
 */
export function VideoRow({ videos, playLabel }: VideoRowProps) {
  if (videos.length === 0) return null;
  if (videos.length === 1) {
    const video = videos[0];
    return (
      <Reveal className="flex flex-col gap-24 lg:flex-row lg:items-center lg:gap-64">
        <VideoPoster
          videoId={video.id}
          title={video.title}
          poster={video.poster}
          playLabel={playLabel}
          sizes="(min-width: 1024px) 700px, 100vw"
          className="aspect-video rounded-xl lg:w-7/12"
        />
        <div className="lg:w-5/12">
          <Caption video={video} large />
        </div>
      </Reveal>
    );
  }
  return (
    <Reveal as="ul" className={cn("grid gap-x-24 gap-y-48 md:grid-cols-2", videos.length === 3 && "lg:grid-cols-3")}>
      {videos.map((video) => (
        <li key={video.id} className="flex flex-col gap-16">
          <VideoPoster
            videoId={video.id}
            title={video.title}
            poster={video.poster}
            playLabel={playLabel}
            sizes="(min-width: 1024px) 600px, 100vw"
            className="aspect-video rounded-xl"
            cover={video.screen ? <ScreenShot screen={video.screen} sizes="1080px" className="absolute inset-0" /> : undefined}
          />
          <Caption video={video} />
        </li>
      ))}
    </Reveal>
  );
}
