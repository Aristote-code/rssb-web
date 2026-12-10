import Image from "next/image";
import type * as React from "react";
import { CardName } from "@/components/site/blocks/arrow";
import { PhoneFrame } from "@/components/site/media/screen-frame";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { FeatureStackNav } from "@/components/site/sections/feature-stack-nav";
import type { ProductScreen, Resolved, Stamp } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export type FeatureStackItem = {
  id: string;
  title: string;
  /** 20–30 words. */
  body: string;
  check?: boolean;
  ref?: string;
  /** A photograph filling the well. */
  image?: { src: string; alt: string; position?: string };
  /** A product screen, offset into the well and bleeding off its right and bottom. */
  screen?: Resolved<ProductScreen>;
  /** A visual of the page's own (a diagram, a large figure), centred in the well. */
  visual?: React.ReactNode;
  /** Up to three short facts under the words (a benefit's rules). */
  points?: { title: string; body: string; check?: boolean; ref?: string; stamp?: Resolved<Stamp> }[];
  /** The card's one "… →" link, at the caption's right. */
  link?: { label: string; path: string };
};

type FeatureStackProps = {
  lang: Lang;
  /** The stack's anchor: each card is `${id}-${item.id}`. */
  id: string;
  items: FeatureStackItem[];
  /** Names the side list: "What the pension pays". */
  listLabel: string;
  /** ink: navy cards, for product screens. tint (default): grey cards, for photographs and diagrams. */
  surface?: "tint" | "ink";
};

function Well({ item }: { item: FeatureStackItem }) {
  if (item.image) {
    return (
      <div className="site-stack-well site-r-media relative overflow-hidden bg-muted">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes="(min-width: 1248px) 916px, (min-width: 1024px) 70vw, 100vw"
          className="object-cover"
          style={item.image.position ? { objectPosition: item.image.position } : undefined}
        />
      </div>
    );
  }
  if (item.screen) {
    const screen = item.screen;
    return (
      <div className="site-stack-well site-stack-screen site-r-media relative overflow-hidden">
        {screen.frame === "phone" ? (
          <div className="site-vignette-phone site-vignette-phone-alone">
            <PhoneFrame screen={screen} sizes="(min-width: 768px) 280px, 50vw" />
          </div>
        ) : (
          <div className="site-stack-shot">
            <Image src={screen.image.src} alt={screen.image.alt} width={screen.image.width} height={screen.image.height} sizes="(min-width: 1248px) 1000px, 120vw" className="block h-auto w-full" />
          </div>
        )}
      </div>
    );
  }
  if (item.visual) {
    return <div className="site-stack-well site-stack-visual site-r-media relative flex items-center justify-center overflow-hidden bg-surface p-24 md:p-48">{item.visual}</div>;
  }
  return null;
}

/**
 * Framer's feature stack (S19, section map › "Product features with screens"): one card per feature,
 * stacked, each a radius-24 card holding a wide visual well (a photo filling it, or a product screen
 * offset into it and bleeding off its right and bottom, clipped by the well) and the caption
 * under the well: the title at 18, the words at 18 in the secondary colour, up to three short facts,
 * and one "… →" link at the right. From 1024 a sticky list of the features stands at the right; the
 * card in view is marked in it and, on tint cards, the others dim. Phones: the cards stacked, no list,
 * nothing dims.
 */
export function FeatureStack({ lang, id, items, listLabel, surface = "tint" }: FeatureStackProps) {
  if (items.length === 0) return null;
  const ink = surface === "ink";
  return (
    <div id={id} data-surface={surface} className="site-stack flex items-start gap-24">
      <ol className="flex min-w-0 flex-1 flex-col gap-24 lg:gap-40">
        {items.map((item) => (
          <li key={item.id} id={`${id}-${item.id}`} className="site-stack-card site-anchor">
            <article aria-labelledby={`${id}-${item.id}-title`} className={cn(ink ? "site-ink" : "site-tint", "site-r-card flex flex-col p-8")}>
              <Well item={item} />
              <div className="flex flex-col gap-24 px-16 pb-16 pt-24 md:px-24 md:pb-24 lg:flex-row lg:items-end lg:justify-between lg:gap-40">
                <div className="flex min-w-0 flex-col gap-8">
                  <h3 id={`${id}-${item.id}-title`} className={cn("site-title-sm", ink ? "site-on-dark" : "text-primary")}>
                    {item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
                  </h3>
                  <p className={cn("site-stack-body text-site-lead", ink ? "site-on-dark-soft" : "text-secondary")}>{item.body}</p>
                  {item.points && item.points.length > 0 ? (
                    <ul className="grid gap-16 pt-16 md:grid-cols-3 md:gap-24">
                      {item.points.slice(0, 3).map((point) => (
                        <li key={point.title} className="flex flex-col gap-4">
                          <span className={cn("text-content-accent", ink ? "site-on-dark" : "text-primary")}>
                            {point.title} <CheckMark lang={lang} check={point.check} refId={point.ref} />
                          </span>
                          <span className={cn("text-content-regular", ink ? "site-on-dark-soft" : "text-secondary")}>{point.body}</span>
                          {point.stamp ? (
                            <SourceStamp lang={lang} asAt={point.stamp.asAt} source={point.stamp.source} sourceLong={point.stamp.sourceLong} check={point.stamp.check} className="pt-4" />
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                {item.link ? (
                  <SiteLink
                    lang={lang}
                    path={item.link.path}
                    className={cn("site-arrow-link group shrink-0 text-content-accent focus-visible:focus-ring", ink && "site-on-dark")}
                  >
                    <CardName>{item.link.label}</CardName>
                  </SiteLink>
                ) : null}
              </div>
            </article>
          </li>
        ))}
      </ol>
      <div className="site-stack-aside hidden lg:block">
        <FeatureStackNav stackId={id} items={items.map((item) => ({ id: item.id, title: item.title }))} label={listLabel} />
      </div>
    </div>
  );
}
