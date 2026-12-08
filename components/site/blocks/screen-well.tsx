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
};

/**
 * A product screen as a vignette in a lit well (BRIEF "Design language, 8 Dec 2026" rule 8): the deep
 * navy well, radius 16, the screen offset into it and bleeding off its right and bottom, with only a
 * short fade at the foot (a white screen is never faded with a long mask on dark: it turns grey). A
 * phone stands in the well, its foot running off the bottom. Put it on an ink card or the stage.
 */
export function ScreenWell({ screen, sizes = "(min-width: 1248px) 900px, 150vw", className, priority }: ScreenWellProps) {
  return (
    <div className={cn("site-well site-r-media", className)}>
      <div className="site-vignette-fade">
        {screen.frame === "phone" ? (
          <div className="site-vignette-phone site-vignette-phone-alone">
            <PhoneFrame screen={screen} sizes="(min-width: 768px) 280px, 50vw" />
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
