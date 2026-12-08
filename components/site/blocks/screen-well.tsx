import Image from "next/image";
import { PhoneFrame } from "@/components/site/media/screen-frame";
import type { ProductScreen, Resolved } from "@/content/types";
import { cn } from "@/lib/cn";

type ScreenWellProps = {
  screen: Resolved<ProductScreen>;
  /** next/image sizes for the screen (drawn wider than the well). */
  sizes?: string;
  className?: string;
  priority?: boolean;
  /** The well is the card itself (a hero's screen): radius 24 instead of the inner 16. */
  card?: boolean;
  /** next/image sizes for a phone screen. */
  phoneSizes?: string;
};

/**
 * A product screen as a vignette in a lit well (BRIEF "Design language, 8 Dec 2026" rule 8): the deep
 * navy well, radius 16, the screen offset into it and bleeding off its right and bottom, clipped by
 * the well with no fade at all (rollout B, 8 Dec 2026: a white screen faded on navy turns into a grey
 * band, so the well's edge is the screen's only end). A phone stands in the well, its foot running off
 * the bottom. Put it on an ink card or the stage.
 */
export function ScreenWell({ screen, sizes = "(min-width: 1248px) 900px, 150vw", className, priority, card, phoneSizes = "(min-width: 768px) 280px, 50vw" }: ScreenWellProps) {
  return (
    <div className={cn("site-well", card ? "site-r-card" : "site-r-media", className)}>
      <div className="absolute inset-0">
        {screen.frame === "phone" ? (
          <div className="site-vignette-phone site-vignette-phone-alone">
            <PhoneFrame screen={screen} sizes={phoneSizes} />
          </div>
        ) : (
          <div className="site-vignette">
            <Image src={screen.image.src} alt={screen.image.alt} width={screen.image.width} height={screen.image.height} sizes={sizes} priority={priority} className="block h-auto w-full" />
          </div>
        )}
      </div>
    </div>
  );
}
