import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import type { PictogramName } from "@/content/types";
import { cn } from "@/lib/cn";
import { pictograms } from "@/lib/pictograms";

type PictogramProps = {
  name: PictogramName;
  /** 48, 64 or 96; "fill" takes its size from className (the hero's row, sized in app/globals.css). */
  size?: 48 | 64 | 96 | "fill";
  /** Kept for callers; the art stands bare on every surface now (8 Dec 2026: no tiles). */
  onDark?: boolean;
  className?: string;
};

/**
 * A scheme or audience pictogram, standing bare on its surface (BRIEF "Design language, 8 Dec 2026":
 * no tiles; the homepage set the look). Used in few places: the homepage hero and schemes section, the
 * schemes overview, and a scheme's or audience's own hero. Decorative: the name beside it says what it is.
 */
export function Pictogram({ name, size = 64, className }: PictogramProps) {
  const art = pictograms[name];
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        size === "fill" ? undefined : size === 96 ? "site-tile-96" : size === 64 ? "h-64 w-64" : "h-48 w-48",
        className,
      )}
    >
      {art.kind === "image" ? (
        <Image
          src={art.src}
          alt=""
          width={art.width}
          height={art.height}
          sizes={size === "fill" ? "80px" : `${size}px`}
          quality={90}
          className="h-full w-full object-contain"
        />
      ) : (
        <Icon name={art.icon} variant="bulk" size={24} className="text-icon-brand" />
      )}
    </span>
  );
}
