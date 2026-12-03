import { SourceStamp } from "@/components/site/source-stamp";
import type { Figure as FigureData, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type FigureProps = {
  lang: Lang;
  figure: Resolved<FigureData>;
  className?: string;
};

/** A big serif number, what it counts, and its source stamp. */
export function Figure({ lang, figure, className }: FigureProps) {
  return (
    <div className={cn("flex flex-col gap-8", className)}>
      <p className="font-serif text-site-figure text-primary">{figure.value}</p>
      <div className="flex flex-col gap-4">
        <p className="text-content-regular text-secondary">{figure.label}</p>
        <SourceStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} />
      </div>
    </div>
  );
}
