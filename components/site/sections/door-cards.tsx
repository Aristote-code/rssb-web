import { CardName } from "@/components/site/blocks/arrow";
import { PictureCard } from "@/components/site/blocks/picture-card";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { SiteLink } from "@/components/site/site-link";
import type { DoorCard, Figure, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type DoorCardsProps = {
  lang: Lang;
  items: Resolved<DoorCard>[];
  figures: Resolved<Figure>[];
  /** alternate (default): wide and narrow cards, two a row. thirds: three equal doors in one row from 1024 (the About page). */
  layout?: "alternate" | "thirds";
};

/* Wide and narrow cards alternate row by row (Framer's 700 + 220 gallery rhythm, PATTERNS §5.4). */
const SPAN = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"] as const;

/**
 * Large doors into a section (8 Dec 2026): each door is one card and one link, radius 24, 8 apart.
 * A door with a photo is a picture card (its name "Name →" and a line on the navy mask); a door with a
 * stamped figure is an ink card (the value large and white, what it counts, the stamp, then its name);
 * a door with neither is a tint cell. Two a row from 1024, wide and narrow alternating so the two rows
 * do not repeat; one a row below. `thirds` sets three equal doors in a row instead.
 */
export function DoorCards({ lang, items, figures, layout = "alternate" }: DoorCardsProps) {
  if (items.length === 0) return null;
  return (
    <ul className="grid gap-8 lg:grid-cols-12">
      {items.map((item, i) => {
        const figure = item.figureId ? figures.find((f) => f.id === item.figureId) : undefined;
        const span = cn("flex min-w-0", layout === "thirds" ? "lg:col-span-4" : SPAN[i % SPAN.length]);
        if (item.image) {
          return (
            <li key={item.id} className={span}>
              <PictureCard
                lang={lang}
                path={item.path}
                image={{ src: item.image.src }}
                sizes="(min-width: 1024px) 760px, 100vw"
                className="site-door-card w-full gap-8"
              >
                <span className="site-title-md site-on-dark">
                  <CardName>{item.title}</CardName>
                </span>
                <span className="text-content-regular site-on-dark-soft">{item.line}</span>
              </PictureCard>
            </li>
          );
        }
        if (figure) {
          return (
            <li key={item.id} className={span}>
              <SiteLink lang={lang} path={item.path} className="site-ink site-door-card site-r-card group flex w-full flex-col justify-between gap-32 p-24 focus-visible:focus-ring lg:p-32">
                <span className="flex flex-col gap-12">
                  <span className={cn("site-card-value site-on-dark", figure.value.length > 10 && "site-card-value-long")}>{figure.value}</span>
                  <span className="text-content-regular site-on-dark-soft">{figure.label}</span>
                  <QuietStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} />
                </span>
                <span className="flex flex-col gap-8">
                  <span className="site-title-md site-on-dark">
                    <CardName>{item.title}</CardName>
                  </span>
                  <span className="text-content-regular site-on-dark-soft">{item.line}</span>
                </span>
              </SiteLink>
            </li>
          );
        }
        return (
          <li key={item.id} className={span}>
            <SiteLink lang={lang} path={item.path} className="site-tint site-cell site-r-card site-focus-inset group flex w-full flex-col justify-end gap-8">
              <span className="site-title-md text-primary">
                <CardName>{item.title}</CardName>
              </span>
              <span className="text-content-regular text-secondary">{item.line}</span>
            </SiteLink>
          </li>
        );
      })}
    </ul>
  );
}
