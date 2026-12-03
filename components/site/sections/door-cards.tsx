import Image from "next/image";
import { Reveal } from "@/components/site/reveal";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Icon } from "@/components/ui/icon";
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
 * Large doors into a section (the Impact overview): each card is one link with one thing on it, either a
 * photo or one stamped figure in the serif, then its title and a line. Two a row from 1024, wide and
 * narrow alternating so the two rows do not repeat; one a row below. A card without its figure or photo
 * still shows its title and line. `thirds` sets three equal doors in a row instead.
 */
export function DoorCards({ lang, items, figures, layout = "alternate" }: DoorCardsProps) {
  if (items.length === 0) return null;
  return (
    <Reveal as="ul" className="grid gap-16 md:gap-24 lg:grid-cols-12">
      {items.map((item, i) => {
        const figure = item.figureId ? figures.find((f) => f.id === item.figureId) : undefined;
        return (
          <li key={item.id} className={cn("flex min-w-0", layout === "thirds" ? "lg:col-span-4" : SPAN[i % SPAN.length])}>
            <SiteLink
              lang={lang}
              path={item.path}
              className="site-row group flex w-full flex-col overflow-hidden rounded-xl border border-default bg-surface transition-colors duration-site-quick ease-site hover:bg-subtle focus-visible:focus-ring"
            >
              {item.image ? (
                <span className="site-media-door relative block overflow-hidden">
                  <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 1024px) 700px, 100vw" className="object-cover" />
                </span>
              ) : figure ? (
                <span className="site-media-door flex flex-col justify-end gap-12 p-24 md:p-40">
                  <span className={cn("font-serif tabular-nums text-primary", layout === "thirds" && figure.value.length > 12 ? "text-site-h2" : "text-site-figure")}>{figure.value}</span>
                  <span className="flex flex-col gap-4">
                    <span className="text-content-regular text-secondary">{figure.label}</span>
                    <SourceStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} />
                  </span>
                </span>
              ) : null}
              <span className={cn("flex flex-1 items-end justify-between gap-16 p-24 md:px-40 md:pb-40", (item.image || figure) && "border-t border-default md:pt-32")}>
                <span className="flex min-w-0 flex-col gap-8">
                  <span className="font-serif text-site-h3 text-primary">{item.title}</span>
                  <span className="text-content-regular text-secondary">{item.line}</span>
                  {item.image?.credit ? <span className="font-mono text-site-stamp text-muted">{item.image.credit}</span> : null}
                </span>
                <Icon name="arrow-right" size={24} className="shrink-0 text-icon-default transition-colors duration-site-quick ease-site group-hover:text-icon-strong" />
              </span>
            </SiteLink>
          </li>
        );
      })}
    </Reveal>
  );
}
