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
  /** The card's foot: who it is for, one dated figure, the one action. */
  panel: React.ReactNode;
  className?: string;
};

/**
 * K4 feature card (FRAMER-STUDY §4, shortened 8 Dec 2026): one card holding the visual (16:10), the
 * caption under it at the left, and a ruled foot with who it is for, one dated figure and the one
 * action. Two across from 768, one column on phones; cards in a row share a height.
 */
export function FeatureRow({ media, title, body, titleId, panel, className }: FeatureRowProps) {
  return (
    <article aria-labelledby={titleId} className={cn("flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-default bg-surface p-8", className)}>
      <div className="site-feature-media relative overflow-hidden rounded-lg">{media}</div>
      <div className="flex flex-col gap-4 px-16 pb-24 pt-16 md:px-24">
        <h3 id={titleId} className="text-highlight-medium text-primary">
          {title}
        </h3>
        {body ? <p className="text-content-regular text-secondary">{body}</p> : null}
      </div>
      <div className="mx-16 flex flex-1 flex-col gap-16 border-t border-default pb-16 pt-16 md:mx-24 md:pb-24">{panel}</div>
    </article>
  );
}
