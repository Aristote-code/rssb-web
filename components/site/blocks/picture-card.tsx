import Image from "next/image";
import * as React from "react";
import { SiteLink } from "@/components/site/site-link";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type PictureCardProps = {
  lang: Lang;
  /** Where the whole card goes. Leave it out for a card that is not a link (a portrait). */
  path?: string;
  image: { src: string; alt?: string };
  /** next/image sizes. */
  sizes: string;
  /** CSS object-position: keeps faces clear of the crop and of the caption. */
  position?: string;
  /** strong: the heavier mask, for a big number. */
  strong?: boolean;
  /** contain: a cut-out (a portrait) standing on the card's foot, not cropped. */
  fit?: "cover" | "contain";
  /** Loads with the page (the first cards under the hero). */
  priority?: boolean;
  className?: string;
  /** The caption, at the card's bottom left. */
  children: React.ReactNode;
};

/**
 * Picture card (BRIEF "Design language, 8 Dec 2026" rule 2): a photo or a film poster fills the card
 * edge to edge, radius 24; a navy mask over its lower part carries a white caption at the bottom left.
 * The whole card is the one link. On hover the photo scales to 1.03 and the arrow brightens.
 * The photo is decorative: the caption names the card.
 */
export function PictureCard({ lang, path, image, sizes, position, strong = false, fit = "cover", priority = false, className, children }: PictureCardProps) {
  const classes = cn(
    "site-picture site-r-card group flex flex-col justify-end p-24 lg:p-32",
    strong && "site-picture-strong",
    path && "focus-visible:focus-ring",
    className,
  );
  const body = (
    <>
      <div className="site-picture-media">
        <Image
          src={image.src}
          alt={image.alt ?? ""}
          fill
          sizes={sizes}
          priority={priority}
          className={fit === "contain" ? "object-contain object-bottom" : "object-cover"}
          style={position ? { objectPosition: position } : undefined}
        />
      </div>
      {children}
    </>
  );
  return path ? (
    <SiteLink lang={lang} path={path} className={classes}>
      {body}
    </SiteLink>
  ) : (
    <div className={classes}>{body}</div>
  );
}
