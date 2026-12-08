import * as React from "react";
import { cn } from "@/lib/cn";

type FeatureRowProps = {
  /** The visual: a product screen (or a phone) that fills the media area. */
  media: React.ReactNode;
  /** The caption inside the media card, at its bottom left. */
  title: string;
  /** 20 to 30 words. */
  body?: string;
  titleId?: string;
  /** The side panel (264 wide from 1024): who it is for, one dated figure, the one action. */
  panel: React.ReactNode;
  className?: string;
};

/**
 * K4 feature row with media card (FRAMER-STUDY §4): a media card (card radius, 8 of padding) holding the
 * visual with the caption inside at the bottom left, and a 264 panel beside it; 640 tall from 1024.
 * Phones: the media at 4:3, the caption, then the panel.
 */
export function FeatureRow({ media, title, body, titleId, panel, className }: FeatureRowProps) {
  return (
    <div className={cn("site-feature-row", className)}>
      <article aria-labelledby={titleId} className="flex min-w-0 flex-col gap-8 overflow-hidden rounded-xl border border-default bg-surface p-8">
        <div className="site-feature-media relative min-h-0 flex-1 overflow-hidden rounded-lg">{media}</div>
        <div className="flex flex-col gap-4 px-16 pb-16 pt-8 md:px-24 md:pb-24">
          <h3 id={titleId} className="text-highlight-medium text-primary">
            {title}
          </h3>
          {body ? <p className="site-measure text-content-regular text-secondary">{body}</p> : null}
        </div>
      </article>
      <aside aria-labelledby={titleId} className="flex flex-col gap-24 rounded-xl border border-default bg-surface p-24">
        {panel}
      </aside>
    </div>
  );
}
