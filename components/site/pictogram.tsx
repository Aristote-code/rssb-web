import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import type { PictogramName } from "@/content/types";
import { cn } from "@/lib/cn";
import { pictograms } from "@/lib/pictograms";

type PictogramProps = {
  name: PictogramName;
  /** The tile: 48, 64 or 96 (scheme cards, where the pictogram is the card's moment). */
  size?: 48 | 64 | 96;
  /** On a dark band the art sits on the surface itself, with no tile. */
  onDark?: boolean;
  className?: string;
};

/**
 * A scheme or audience pictogram. The rendered art only works on dark, so on a light section it sits
 * on a flat tile in the one solid indigo; on a dark band (`onDark`) it sits on the surface with no
 * tile. Used in three places only: the homepage hero and schemes section, the schemes overview, and a
 * scheme's or audience's own hero. Decorative: the name beside it says what it is.
 */
export function Pictogram({ name, size = 64, onDark = false, className }: PictogramProps) {
  const art = pictograms[name];
  return (
    <span
      data-theme="dark"
      aria-hidden="true"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden",
        onDark ? null : "rounded-xl bg-site-dark",
        size === 96 ? "site-tile-96" : size === 64 ? "h-64 w-64" : "h-48 w-48",
        className,
      )}
    >
      {art.kind === "image" ? (
        <Image
          src={art.src}
          alt=""
          width={art.width}
          height={art.height}
          sizes={`${size}px`}
          quality={90}
          className={cn("h-full w-full object-contain", size === 96 ? "p-8" : "p-4")}
        />
      ) : (
        <Icon name={art.icon} variant="bulk" size={24} className="text-icon-brand" />
      )}
    </span>
  );
}
