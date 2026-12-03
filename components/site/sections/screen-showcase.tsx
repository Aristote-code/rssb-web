import { CheckMark } from "@/components/site/check-mark";
import { ScreenTile } from "@/components/site/media/screen-crop";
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

/**
 * What you can do (PATTERNS §2 and T5 §4, Framer CMS): each feature on its own tile with its own
 * product screen, the caption under it. From 1024, with three features or more, a 260-wide list of
 * the features stays in view beside the tiles and marks the one in view. Below 1024 the list is not
 * drawn and the tiles stack; without scripts it is a plain list of same-page links. With one or two
 * features there is no list: each tile and its caption sit side by side, alternating.
 */
export function ScreenShowcase({ lang, items, listLabel }: ScreenShowcaseProps) {
  if (items.length === 0) return null;
  const withList = items.length >= 3;

  if (!withList) {
    return (
      <ol className="flex flex-col gap-48 lg:gap-64">
        {items.map((item, i) => (
          <li key={item.id} id={`feature-${item.id}`}>
            <article aria-labelledby={`feature-${item.id}-title`} className={cn("flex flex-col gap-24 lg:items-center lg:gap-64", i % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row")}>
              <ScreenTile screen={item.screen} className="site-shot-tile rounded-xl lg:w-7/12" />
              <div className="flex flex-col gap-12 lg:w-5/12">
                <h3 id={`feature-${item.id}-title`} className="font-serif text-site-h3 text-primary">
                  {item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
                </h3>
                <p className="text-site-lead text-secondary">{item.body}</p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <div className="site-showcase flex flex-col lg:flex-row lg:items-start lg:gap-48">
      <nav aria-label={listLabel} className="site-showcase-nav hidden self-stretch lg:block">
        <ShowcaseList items={items.map((item) => ({ id: item.id, title: item.title }))} />
      </nav>
      <ol className="flex min-w-0 flex-1 flex-col gap-24 lg:gap-32">
        {items.map((item, i) => (
          <li key={item.id} id={`feature-${item.id}`}>
            <article aria-labelledby={`feature-${item.id}-title`} className="site-card flex flex-col overflow-hidden rounded-xl bg-muted">
              <ScreenTile screen={item.screen} className="site-shot-tile" sizes="(min-width: 1024px) 1080px, 1080px" />
              <div className="flex flex-col gap-8 p-24 md:flex-row md:gap-24 md:p-32">
                <h3 id={`feature-${item.id}-title`} className="flex gap-12 text-highlight-medium text-primary md:w-5/12">
                  <span aria-hidden="true" className="font-mono text-site-stamp text-muted pt-4 lg:hidden">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    {item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
                  </span>
                </h3>
                <p className="text-content-regular text-secondary md:w-7/12">{item.body}</p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
