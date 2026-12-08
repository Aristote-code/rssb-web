import { CardName } from "@/components/site/blocks/arrow";
import type { FigureCardData } from "@/components/site/blocks/figure-card";
import { PictureCard } from "@/components/site/blocks/picture-card";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type BigFigureProps = {
  lang: Lang;
  figure: FigureCardData & { ref?: string };
  /** The photograph behind the number (S57, S23); without one the card is ink. */
  image?: { src: string; position?: string };
  /** next/image sizes. */
  sizes?: string;
  /** Where the whole card goes: the label gets its arrow. */
  path?: string;
  /** The label carries a review marker of its own (a sentence cell). */
  labelCheck?: boolean;
  className?: string;
};

/** A value long enough to need the smaller number size ("Rwf 223 billion"). */
export const isLongFigure = (value: string) => value.length > 8;

/**
 * A number given a picture (Framer's S57 big-number cards and S23 big-number cell, 8 Dec 2026): the
 * value at the numbers size (64, 104 from 1024) and white, on a photo under the strong navy mask or, with
 * no fitting photo, on ink; what it counts under it at 76% and the quiet stamp. The whole card is the
 * link when it has one. Size the card with the className (site-big-card, site-number-cell).
 */
export function BigFigure({ lang, figure, image, sizes = "(min-width: 1024px) 400px, 100vw", path, labelCheck, className }: BigFigureProps) {
  const body = (
    <>
      <span className={cn("site-number-value site-on-dark", isLongFigure(figure.value) && "site-number-value-long")}>{figure.value}</span>
      <span className="site-measure-narrow text-content-regular site-on-dark-soft">
        {path ? <CardName>{figure.label}</CardName> : figure.label}
        {labelCheck ? (
          <>
            {" "}
            <CheckMark lang={lang} check refId={figure.ref} />
          </>
        ) : null}
      </span>
      <QuietStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} />
    </>
  );
  if (image) {
    return (
      <PictureCard lang={lang} path={path} image={{ src: image.src }} position={image.position} sizes={sizes} strong className={cn("h-full gap-12", className)}>
        {body}
      </PictureCard>
    );
  }
  const classes = cn("site-ink site-r-card group flex h-full flex-col justify-end gap-12 p-24 lg:p-32", path && "focus-visible:focus-ring", className);
  return path ? (
    <SiteLink lang={lang} path={path} className={classes}>
      {body}
    </SiteLink>
  ) : (
    <div className={classes}>{body}</div>
  );
}
