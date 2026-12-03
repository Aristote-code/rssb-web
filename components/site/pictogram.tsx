import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import type { PictogramName } from "@/content/types";
import { cn } from "@/lib/cn";
import { pictograms } from "@/lib/pictograms";

type PictogramProps = {
  name: PictogramName;
  /** The tile: 48 or 64. */
  size?: 48 | 64;
  className?: string;
};

/**
 * A scheme or audience pictogram on its indigo tile. The rendered art only works on dark, so every
 * pictogram, rendered or icon, sits on the same tile (the dark theme over the indigo gradient) and
 * the family stays one. Decorative: the name beside it says what it is.
 */
export function Pictogram({ name, size = 64, className }: PictogramProps) {
  const art = pictograms[name];
  return (
    <span
      data-theme="dark"
      aria-hidden="true"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-guide",
        size === 64 ? "h-64 w-64" : "h-48 w-48",
        className,
      )}
    >
      {art.kind === "image" ? (
        <Image src={art.src} alt="" width={art.width} height={art.height} sizes={size === 64 ? "64px" : "48px"} className="h-full w-full object-contain p-4" />
      ) : (
        <Icon name={art.icon} variant="bulk" size={24} className="text-icon-brand" />
      )}
    </span>
  );
}
