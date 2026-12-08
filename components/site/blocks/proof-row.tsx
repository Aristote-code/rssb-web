import { SourceStamp } from "@/components/site/source-stamp";
import type { Figure, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type ProofRowProps = { lang: Lang; figures: Resolved<Figure>[]; className?: string };

/**
 * K8 proof row (FRAMER-STUDY §4): up to four figures in columns under one hairline, no frame, nothing
 * moving. Each: the figure, its label and the source stamp under it (the signature). Two by two on
 * phones and tablets, four across once the container is at its full 1200 (.site-proof-row).
 */
export function ProofRow({ lang, figures, className }: ProofRowProps) {
  return (
    <ul className={cn("site-proof-row grid gap-x-24 gap-y-40 border-t border-default pt-32", className)}>
      {figures.map((figure) => (
        <li key={figure.id} className="flex min-w-0 flex-col gap-8">
          {/* The figure at the section-title size, so "Rwf 3.9 trillion" keeps one line in a 282 column
              (text-site-figure, 56, would break it). */}
          <p className="text-site-h2 tabular-nums text-primary">{figure.value}</p>
          <p className="text-content-regular text-secondary">{figure.label}</p>
          <SourceStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} className="mt-auto pt-8" />
        </li>
      ))}
    </ul>
  );
}
