import { CardName } from "@/components/site/blocks/arrow";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { SiteLink } from "@/components/site/site-link";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export type FigureCardData = { id: string; value: string; label: string; asAt: string; source: string; sourceLong?: string; check?: boolean };

type FigureCardProps = {
  lang: Lang;
  figure: FigureCardData;
  /** Where the whole card goes: the label gets its arrow. */
  path?: string;
  className?: string;
};

/** A value too long for the card's figure size steps down so it never breaks mid-word. */
export const isLongValue = (value: string) => value.length > 10;

/**
 * A number on ink (BRIEF "Design language, 8 Dec 2026" rule 6): Ishema navy with the purple glow, the
 * value large and white (44, 56 from 1024), its label at 76% under it and the quiet stamp. Radius 24;
 * the whole card is the link when it has one. On the stage it turns soft (app/globals.css).
 */
export function FigureCard({ lang, figure, path, className }: FigureCardProps) {
  const classes = cn("site-ink site-figure-card site-r-card group flex h-full flex-col justify-end gap-12 p-24 lg:p-32", path && "focus-visible:focus-ring", className);
  const body = (
    <>
      <span className={cn("site-card-value site-on-dark", isLongValue(figure.value) && "site-card-value-long")}>{figure.value}</span>
      <span className="text-content-regular site-on-dark-soft">{path ? <CardName>{figure.label}</CardName> : figure.label}</span>
      <QuietStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} />
    </>
  );
  return path ? (
    <SiteLink lang={lang} path={path} className={classes}>
      {body}
    </SiteLink>
  ) : (
    <div className={classes}>{body}</div>
  );
}

/** Columns for two to four equal cards: 2 → two, 3 → three, 4 → two by two (long values need the room). */
export function figureColumns(count: number) {
  if (count >= 3 && count % 3 === 0) return "md:grid-cols-3";
  if (count === 1) return "";
  return "md:grid-cols-2";
}
