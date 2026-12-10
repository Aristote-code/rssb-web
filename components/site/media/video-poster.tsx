"use client";

import Image from "next/image";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { ImageRef, Resolved } from "@/content/types";
import { cn } from "@/lib/cn";

type VideoPosterProps = {
  videoId: string;
  title: string;
  poster: Resolved<ImageRef>;
  playLabel: string;
  sizes: string;
  /** Classes for the box: its aspect ratio and radius. */
  className?: string;
  /** Drawn instead of the poster image (a cropped product screen). */
  cover?: React.ReactNode;
  /** round: a small round play control over the film (the homepage's picture cards). Default: the labelled button. */
  play?: "button" | "round";
};

/**
 * An RSSB YouTube video as its poster and a Play button. The player (youtube-nocookie) loads only
 * after the press, so the page carries no video weight and sets no cookies until then.
 */
export function VideoPoster({ videoId, title, poster, playLabel, sizes, className, cover, play = "button" }: VideoPosterProps) {
  const [playing, setPlaying] = React.useState(false);
  const frameRef = React.useRef<HTMLIFrameElement>(null);

  React.useEffect(() => {
    if (playing) frameRef.current?.focus();
  }, [playing]);

  return (
    <div className={cn("relative overflow-hidden bg-page", className)}>
      {playing ? (
        <iframe
          ref={frameRef}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <>
          {cover ?? <Image src={poster.src} alt={poster.alt} fill sizes={sizes} className="object-cover" />}
          <div className="absolute inset-0 flex items-center justify-center">
            {play === "round" ? (
              <button type="button" aria-label={`${playLabel}: ${title}`} onClick={() => setPlaying(true)} className="site-play focus-visible:focus-ring">
                <Icon name="play" variant="bold" size={24} />
              </button>
            ) : (
              <Button variant="primary" size="lg" leadingIcon="play" aria-label={`${playLabel}: ${title}`} onClick={() => setPlaying(true)}>
                {playLabel}
              </Button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
