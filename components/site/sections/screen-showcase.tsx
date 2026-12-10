import { ScreenWell } from "@/components/site/blocks/screen-well";
import { CheckMark } from "@/components/site/check-mark";
import type { PortalFeature, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type ScreenShowcaseProps = {
  lang: Lang;
  items: Resolved<PortalFeature>[];
  /** Names the feature list: "Ishema features". */
  listLabel: string;
};

/**
 * RSSB's promotional mock-ups (`*-rssb-mockup.webp`) are soft crops of a marketing image: shown at a
 * feature card's size they read blurred, so a feature card leaves them out and stands on its words
 * (rollout B, 8 Dec 2026). The hero, drawn smaller, may still use them.
 */
export const isSoftScreen = (src: string) => src.includes("-rssb-mockup");

/** One feature as an ink card: its product screen as a vignette in a lit well, the caption on the ink. */
function FeatureCard({ lang, item, wide }: { lang: Lang; item: Resolved<PortalFeature>; wide?: boolean }) {
  const screen = isSoftScreen(item.screen.image.src) ? undefined : item.screen;
  return (
    <article
      aria-labelledby={`feature-${item.id}-title`}
      className={cn("site-ink site-r-card flex h-full flex-col gap-24 p-8", wide && screen && "lg:flex-row lg:items-center lg:gap-0", !screen && "justify-end")}
    >
      {screen ? <ScreenWell screen={screen} className={cn(wide && "lg:w-7/12")} sizes={wide ? "(min-width: 1024px) 1080px, 150vw" : "(min-width: 768px) 900px, 150vw"} /> : null}
      <div className={cn("flex flex-col gap-8 px-16 pb-16 md:px-24 md:pb-24", wide && screen && "lg:w-5/12 lg:p-40", !screen && "pt-64")}>
        <h3 id={`feature-${item.id}-title`} className={cn(wide || !screen ? "text-site-h3" : "site-title-md", "site-on-dark")}>
          {item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
        </h3>
        <p className="site-measure text-content-regular site-on-dark-soft">{item.body}</p>
      </div>
    </article>
  );
}

/**
 * What you can do (rollout B, 8 Dec 2026): a two-column grid of ink feature cards, each with its own
 * product screen as a vignette in a lit well on top and its title and two lines under it. The first
 * card spans both columns, its screen beside the caption from 1024; an odd last card spans the row too,
 * so the grid never leaves a hole. One card a row on phones.
 */
export function ScreenShowcase({ lang, items, listLabel }: ScreenShowcaseProps) {
  if (items.length === 0) return null;
  const rest = items.length - 1;
  return (
    <ol aria-label={listLabel} className="grid gap-8 md:grid-cols-2">
      {items.map((item, i) => {
        const wide = i === 0 || (rest % 2 === 1 && i === items.length - 1);
        return (
          <li key={item.id} id={`feature-${item.id}`} className={cn(wide && "md:col-span-2")}>
            <FeatureCard lang={lang} item={item} wide={wide} />
          </li>
        );
      })}
    </ol>
  );
}
