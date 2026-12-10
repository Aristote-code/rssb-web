import Image from "next/image";
import type * as React from "react";
import { Icon } from "@/components/ui/icon";
import type { PictogramName } from "@/content/types";
import { cn } from "@/lib/cn";
import { pictograms } from "@/lib/pictograms";

type GlowPictogramProps = {
  name: PictogramName;
  /** next/image sizes: the box's rendered width ("240px"). */
  sizes: string;
  /** soft (0.6), normal (1) or strong (1.45); a style's --site-glow sets any other strength. */
  strength?: "soft" | "normal" | "strong";
  /** ink: light behind the object. white: a soft indigo pool. */
  surface: "ink" | "white";
  priority?: boolean;
  /** Sizes and places the box (app/globals.css › Storytelling). */
  className?: string;
  style?: React.CSSProperties;
};

/**
 * A 3D pictogram standing bare with its glow behind it (Storytelling, 8 Dec 2026): never on a tile.
 * Decorative: the words beside it say what it is.
 */
export function GlowPictogram({ name, sizes, strength = "normal", surface, priority = false, className, style }: GlowPictogramProps) {
  const art = pictograms[name];
  return (
    <span
      aria-hidden="true"
      className={cn(
        "site-glow inline-flex shrink-0 items-center justify-center",
        strength === "strong" && "site-glow-strong",
        strength === "soft" && "site-glow-soft",
        surface === "white" && "site-glow-on-white",
        className,
      )}
      style={style}
    >
      {art.kind === "image" ? (
        <Image src={art.src} alt="" width={art.width} height={art.height} sizes={sizes} quality={90} priority={priority} className="h-full w-full object-contain" />
      ) : (
        <Icon name={art.icon} variant="bulk" size={24} className="text-icon-brand" />
      )}
    </span>
  );
}
