import { FigureCard, figureColumns } from "@/components/site/blocks/figure-card";
import type { Figure, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type FigureRowsProps = {
  lang: Lang;
  figures: Resolved<Figure>[];
  /** Kept for callers: both layouts are now a grid of ink cards. */
  layout?: "stack" | "ledger";
  /** Where each card goes (the key figures page). */
  path?: string;
  className?: string;
};

/**
 * "By the numbers" (8 Dec 2026): each figure in an ink card, the value large and white, its label and
 * the quiet stamp; two or three in a row (four as two by two, so long values keep their size), equal
 * height, 8 apart.
 */
export function FigureRows({ lang, figures, path, className }: FigureRowsProps) {
  if (figures.length === 0) return null;
  return (
    <ul className={cn("grid gap-8", figureColumns(figures.length), className)}>
      {figures.map((figure) => (
        <li key={figure.id}>
          <FigureCard lang={lang} figure={figure} path={path} />
        </li>
      ))}
    </ul>
  );
}
