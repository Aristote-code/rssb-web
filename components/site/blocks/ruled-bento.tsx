import * as React from "react";
import { SourceStamp } from "@/components/site/source-stamp";
import type { Figure, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/**
 * K5 ruled bento (FRAMER-STUDY §4): one hairline frame with the card radius, columns of 400 from 1024
 * (one column on phones, cells in their order), hairlines between cells. Fill it with BentoCell.
 */
export function RuledBento({ children, label, className }: { children: React.ReactNode; label?: string; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-default", className)}>
      <ul aria-label={label} className="site-bento site-frame-grid grid">
        {children}
      </ul>
    </div>
  );
}

type BentoCellProps = {
  /** wide: two columns. full: the whole row. */
  span?: "one" | "wide" | "full";
  /** tall: two rows (480). */
  tall?: boolean;
  className?: string;
  children: React.ReactNode;
};

/** One cell: 240 tall at least from 1024; its words go at the bottom left (BentoCaption). */
export function BentoCell({ span = "one", tall = false, className, children }: BentoCellProps) {
  return (
    <li
      className={cn(
        "site-bento-cell flex min-w-0 flex-col",
        span === "wide" && "site-bento-wide",
        span === "full" && "site-bento-full",
        tall && "site-bento-tall",
        className,
      )}
    >
      {children}
    </li>
  );
}

/** The "Name. one line" caption: the name in the primary colour (the link colour when its cell is a hovered link), the line muted, one size. */
export function BentoCaption({ name, line, className }: { name: string; line?: string; className?: string }) {
  return (
    <p className={cn("text-content-regular", className)}>
      <span className="text-content-accent text-primary transition-colors duration-site-quick ease-site group-hover:text-link">{name}.</span>
      {line ? <span className="text-secondary"> {line}</span> : null}
    </p>
  );
}

/** A figure cell's words: the value, its label and the source stamp under it. */
export function BentoFigure({ lang, figure, className }: { lang: Lang; figure: Resolved<Figure>; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-8", className)}>
      <p className="text-site-h1 tabular-nums text-primary">{figure.value}</p>
      <p className="text-content-regular text-secondary">{figure.label}</p>
      <SourceStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} />
    </div>
  );
}
