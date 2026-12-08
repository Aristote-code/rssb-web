import Image from "next/image";
import { CardName } from "@/components/site/blocks/arrow";
import { ScreenWell } from "@/components/site/blocks/screen-well";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import type { ProductScreen, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export type CanvasStep = { id: string; title: string; body?: string; check?: boolean; ref?: string; link?: { label: string; path: string } };

type StepsCanvasProps = {
  lang: Lang;
  steps: CanvasStep[];
  /** "Step", read before each number. */
  stepLabel: string;
  /** The one large visual over the steps: a photograph… */
  image?: { src: string; alt: string; position?: string };
  /** …or the product screen where the steps happen, as a vignette in a lit well. */
  screen?: Resolved<ProductScreen>;
};

/* Three steps a row from 1024 (four when there are four), two on tablets, one on phones. */
function columns(count: number) {
  if (count === 4) return "md:grid-cols-2 lg:grid-cols-4";
  if (count === 2) return "md:grid-cols-2";
  if (count === 5) return "md:grid-cols-2 lg:grid-cols-6";
  return "md:grid-cols-2 lg:grid-cols-3";
}

/**
 * Framer's three steps under one canvas (S18, section map › "Steps"): one large visual, radius 24 —
 * the product screen where the steps happen, or a photograph — and under it the steps as tint cells in
 * one clipped object, 2px apart: the number at 14, the title at 18, a line of 14–19 words at 16. Where a
 * step has a page the whole cell is the link and its title carries the arrow. Up to five steps; an odd
 * last cell on tablets spans the row. Phones: the visual, then the steps stacked.
 */
export function StepsCanvas({ lang, steps, stepLabel, image, screen }: StepsCanvasProps) {
  if (steps.length === 0) return null;
  const list = steps.slice(0, 6);
  const oddOnTablet = list.length > 2 && list.length % 2 === 1;
  return (
    <div className="flex flex-col gap-8">
      {screen ? (
        <ScreenWell screen={screen} card className="site-canvas" sizes="(min-width: 1248px) 1400px, 150vw" phoneSizes="(min-width: 768px) 320px, 60vw" />
      ) : image ? (
        <div className="site-canvas site-r-card relative overflow-hidden bg-muted">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1248px) 1200px, 100vw"
            className="object-cover"
            style={image.position ? { objectPosition: image.position } : undefined}
          />
        </div>
      ) : null}
      <ol data-rise className={cn("site-tint-grid site-r-card", columns(list.length))}>
        {list.map((step, i) => {
          const inner = (
            <>
              <span className="text-caption-regular tabular-nums text-secondary">
                <span className="sr-only">{stepLabel} </span>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex flex-col gap-8">
                <h3 className="site-title-sm text-primary">
                  {step.link ? <CardName>{step.title}</CardName> : step.title} <CheckMark lang={lang} check={step.check} refId={step.ref} />
                </h3>
                {step.body ? <span className="text-content-regular text-secondary">{step.body}</span> : null}
              </span>
              {step.link ? <span className="sr-only">{step.link.label}</span> : null}
            </>
          );
          return (
            <li key={step.id} className={cn("flex", oddOnTablet && i === list.length - 1 && "md:col-span-2", oddOnTablet && i === list.length - 1 && list.length !== 5 && "lg:col-span-1", list.length === 5 && (i < 3 ? "lg:col-span-2" : "lg:col-span-3"))}>
              {step.link ? (
                <SiteLink lang={lang} path={step.link.path} className="site-tint site-cell site-step-cell site-focus-inset group flex w-full flex-col gap-32">
                  {inner}
                </SiteLink>
              ) : (
                <div className="site-tint site-cell site-step-cell flex w-full flex-col gap-32">{inner}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
