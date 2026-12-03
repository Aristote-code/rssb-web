import Image from "next/image";
import type * as React from "react";
import { Icon } from "@/components/ui/icon";
import type { ProductScreen, Resolved } from "@/content/types";
import { cn } from "@/lib/cn";

type Screen = Resolved<ProductScreen>;

/** The crop's custom properties (globals.css › Portal pages): focus point, image ratio and zoom. */
function cropVars(screen: Screen): React.CSSProperties {
  return {
    "--site-fx": screen.focus?.x ?? 0.5,
    "--site-fy": screen.focus?.y ?? 0,
    "--site-fx-sm": screen.focusSmall?.x ?? screen.focus?.x ?? 0.5,
    "--site-fy-sm": screen.focusSmall?.y ?? screen.focus?.y ?? 0,
    "--site-ratio": screen.image.height / screen.image.width,
    "--site-zoom": screen.zoom ?? 1,
  } as React.CSSProperties;
}

type ScreenShotProps = {
  screen: Screen;
  sizes: string;
  /** The crop's shape (an aspect class) or its size in a flex parent. */
  className?: string;
  priority?: boolean;
};

/**
 * A product screen, cropped rather than shrunk: a browser screen is never drawn below three quarters
 * of its size, so a narrow frame shows the part around the screen's focus point; a phone screen
 * fills its frame's width. Phones therefore see one legible piece of the screen, not a thumbnail.
 */
export function ScreenShot({ screen, sizes, className, priority }: ScreenShotProps) {
  return (
    <div className={cn("site-shot", screen.frame === "phone" && "site-shot-phone", className)} style={cropVars(screen)}>
      <Image src={screen.image.src} alt={screen.image.alt} width={screen.image.width} height={screen.image.height} sizes={sizes} priority={priority} className="site-shot-img" />
    </div>
  );
}

type WindowProps = ScreenShotProps & {
  /** Classes for the screen's crop (its aspect), inside the window. */
  viewClassName?: string;
  /**
   * The window runs off the edge of what holds it: "bottom" (a hero, the screen rising from the band's
   * foot) or "corner" (a tile, the window sitting in its bottom-right corner).
   */
  cut?: "bottom" | "corner";
};

/**
 * A plain browser window built from tokens: one bar with the address in mono, then the cropped screen.
 * On indigo the bar keeps the band's colour and is drawn by its hairlines only (globals.css), so no
 * neutral grey sits on the gradient.
 */
export function BrowserWindow({ screen, sizes, className, viewClassName, cut, priority }: WindowProps) {
  return (
    <div
      className={cn(
        "site-card flex flex-col overflow-hidden border border-default bg-surface",
        cut === "bottom" ? "rounded-t-xl border-b-0" : cut === "corner" ? "rounded-tl-lg border-b-0 border-r-0" : "rounded-lg",
        className,
      )}
    >
      <div className="site-window-bar flex h-32 shrink-0 items-center justify-center border-b border-default bg-subtle px-12">
        {screen.address ? (
          <span className="flex min-w-0 items-center gap-4 truncate font-mono text-site-stamp text-muted">
            <Icon name="lock" size={16} className="shrink-0" />
            {screen.address}
          </span>
        ) : null}
      </div>
      <ScreenShot screen={screen} sizes={sizes} priority={priority} className={viewClassName} />
    </div>
  );
}

/** A plain phone built from tokens, rising from the bottom of what holds it (its foot runs off the edge). */
export function PhoneWindow({ screen, sizes, className, priority }: ScreenShotProps) {
  return (
    <div className={cn("site-card site-phone-rise flex h-full flex-col rounded-t-xl border border-b-0 border-strong bg-surface px-4 pt-4", className)}>
      <ScreenShot screen={screen} sizes={sizes} priority={priority} className="min-h-0 flex-1 rounded-t-lg" />
    </div>
  );
}

type ScreenTileProps = {
  screen: Screen;
  /** The tile's shape: an aspect class (site-shot-tile, site-shot-card). */
  className?: string;
  /** The browser window's width in the layout, for next/image. */
  sizes?: string;
};

/**
 * A product screen on a calm tile: a browser window set into the tile's bottom-right corner, or a
 * phone rising from its foot. The tile is the page's one quiet surface step (bg-muted on light; on
 * indigo it keeps the band's colour).
 */
export function ScreenTile({ screen, className, sizes = "1080px" }: ScreenTileProps) {
  if (screen.frame === "phone") {
    return (
      <div className={cn("site-card flex justify-center overflow-hidden bg-muted px-24 pt-32 md:pt-40", className)}>
        <PhoneWindow screen={screen} sizes="320px" />
      </div>
    );
  }
  return (
    <div className={cn("site-card flex overflow-hidden bg-muted pl-24 pt-24 md:pl-40 md:pt-40", className)}>
      <BrowserWindow screen={screen} sizes={sizes} cut="corner" className="min-w-0 flex-1" viewClassName="min-h-0 flex-1" />
    </div>
  );
}
