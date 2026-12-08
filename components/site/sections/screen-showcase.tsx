import { ScreenWell } from "@/components/site/blocks/screen-well";
import { CheckMark } from "@/components/site/check-mark";
import { ShowcaseList } from "@/components/site/sections/screen-showcase-list";
import type { PortalFeature, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type ScreenShowcaseProps = {
  lang: Lang;
  items: Resolved<PortalFeature>[];
  /** Names the feature list: "Ishema features". */
  listLabel: string;
};

/** One feature as an ink card: its product screen as a vignette in a lit well, the caption on the ink. */
function FeatureCard({ lang, item, wide }: { lang: Lang; item: Resolved<PortalFeature>; wide?: boolean }) {
  return (
    <article aria-labelledby={`feature-${item.id}-title`} className={cn("site-ink site-r-card flex flex-col gap-24 p-8", wide && "lg:flex-row lg:items-center lg:gap-0")}>
      <ScreenWell screen={item.screen} className={cn(wide && "lg:w-7/12")} sizes="(min-width: 1024px) 1080px, 150vw" />
      <div className={cn("flex flex-col gap-8 px-16 pb-16 md:px-24 md:pb-24", wide ? "lg:w-5/12 lg:p-40" : "md:flex-row md:gap-24")}>
        <h3 id={`feature-${item.id}-title`} className={cn("site-title-md site-on-dark", !wide && "md:w-5/12")}>
          {item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
        </h3>
        <p className={cn("text-content-regular site-on-dark-soft", !wide && "md:w-7/12")}>{item.body}</p>
      </div>
    </article>
  );
}

/**
 * What you can do (8 Dec 2026): each feature an ink card with its own product screen as a vignette in
 * a lit well (never faded with a long mask) and its caption on the ink. From 1024, with three features
 * or more, a 260-wide list of the features stays in view beside the cards and marks the one in view on
 * the tint. Below 1024 the list is not drawn and the cards stack; without scripts it is a plain list of
 * same-page links. With one or two features there is no list: the screen and caption sit side by side.
 */
export function ScreenShowcase({ lang, items, listLabel }: ScreenShowcaseProps) {
  if (items.length === 0) return null;
  const withList = items.length >= 3;

  if (!withList) {
    return (
      <ol className="flex flex-col gap-8">
        {items.map((item) => (
          <li key={item.id} id={`feature-${item.id}`}>
            <FeatureCard lang={lang} item={item} wide />
          </li>
        ))}
      </ol>
    );
  }

  return (
    <div className="site-showcase flex flex-col lg:flex-row lg:items-start lg:gap-24">
      <nav aria-label={listLabel} className="site-showcase-nav hidden self-stretch lg:block">
        <ShowcaseList items={items.map((item) => ({ id: item.id, title: item.title }))} />
      </nav>
      <ol className="flex min-w-0 flex-1 flex-col gap-8">
        {items.map((item) => (
          <li key={item.id} id={`feature-${item.id}`}>
            <FeatureCard lang={lang} item={item} />
          </li>
        ))}
      </ol>
    </div>
  );
}
