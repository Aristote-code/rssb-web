import Image from "next/image";
import type { ProductScreen, Resolved } from "@/content/types";
import { cn } from "@/lib/cn";

/**
 * A product screen in a plain hairline frame with the card radius (no address bar, no grey tile), filling
 * the frame from the top (the frame's size is set by its parent).
 */
export function BrowserFrame({ screen, sizes, className }: { screen: Resolved<ProductScreen>; sizes: string; className?: string }) {
  return (
    <div className={cn("flex flex-col overflow-hidden rounded-xl border border-default bg-surface", className)}>
      <div className="relative min-h-0 flex-1">
        <Image src={screen.image.src} alt={screen.image.alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}

/**
 * A plain phone built from tokens: a rounded body with a thin edge around the screen, as tall as its parent.
 * `fitImage` gives the body the image's own proportions instead of the 780 × 1688 phone, so a screen of
 * another shape (the 500 × 900 EjoHeza loop poster) shows whole, not cropped at its sides.
 */
export function PhoneFrame({ screen, sizes, className, fitImage }: { screen: Resolved<ProductScreen>; sizes: string; className?: string; fitImage?: boolean }) {
  return (
    <div
      className={cn("site-phone h-full overflow-hidden rounded-xl border border-strong bg-surface p-4", className)}
      style={fitImage ? { aspectRatio: `${screen.image.width} / ${screen.image.height}` } : undefined}
    >
      <Image
        src={screen.image.src}
        alt={screen.image.alt}
        width={screen.image.width}
        height={screen.image.height}
        sizes={sizes}
        className="block h-full w-full rounded-lg object-cover object-top"
      />
    </div>
  );
}
