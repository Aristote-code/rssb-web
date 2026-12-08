import * as React from "react";
import { cn } from "@/lib/cn";

type FeaturedSplitProps = {
  id: string;
  /** The left half: a photo or a video poster (the player loads on click). It fills its area. */
  media: React.ReactNode;
  /** A muted line above the title: topic and date, or who it is. */
  meta?: React.ReactNode;
  title: string;
  /** Up to four lines. */
  body?: string;
  /** Anything stamped that belongs to the story: a figure with its source stamp. */
  children?: React.ReactNode;
  /** The one link, last. */
  action?: React.ReactNode;
  className?: string;
};

/**
 * K9 featured split card (FRAMER-STUDY §4): one frame with the card radius, 448 tall from 1024; the
 * media on the left half, the words on the right with 48 of padding. Phones: the media on top at 16:9.
 */
export function FeaturedSplit({ id, media, meta, title, body, children, action, className }: FeaturedSplitProps) {
  return (
    <article aria-labelledby={id} className={cn("site-split grid overflow-hidden rounded-xl border border-default bg-surface lg:grid-cols-2", className)}>
      <div className="site-split-media relative min-h-0 overflow-hidden">{media}</div>
      <div className="flex flex-col justify-center gap-32 p-24 md:p-48">
        <div className="flex flex-col gap-16">
          {meta ? <div className="text-caption-regular text-muted">{meta}</div> : null}
          <h3 id={id} className="text-site-h3 text-primary">
            {title}
          </h3>
          {body ? <p className="text-content-regular text-secondary">{body}</p> : null}
        </div>
        {children}
        {action ? <div className="flex">{action}</div> : null}
      </div>
    </article>
  );
}
