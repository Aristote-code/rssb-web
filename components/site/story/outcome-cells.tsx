import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import type { Stamp, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export type OutcomeCell = { id: string; key: string; rest: string; stamp?: Resolved<Stamp>; check?: boolean; ref?: string };

/**
 * Outcome cells (Framer S14, 9 Dec 2026; the hubs' cells without their links): tint cells in one
 * clipped radius-24 object, 2px apart, each a sentence at its foot with its key phrase in full strength
 * and the rest in the secondary colour, and the quiet stamp under any figure. Side by side from 1024
 * (two a row on tablets), one on phones.
 */
export function OutcomeCells({ lang, cells, label, className }: { lang: Lang; cells: OutcomeCell[]; label: string; className?: string }) {
  if (cells.length === 0) return null;
  const odd = cells.length % 2 === 1;
  return (
    <ul aria-label={label} className={cn("site-tint-grid site-r-card md:grid-cols-2", cells.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3", className)}>
      {cells.map((cell, i) => (
        <li key={cell.id} className={cn("flex", odd && i === cells.length - 1 && "md:col-span-2 lg:col-span-1")}>
          <div className="site-tint site-cell site-outcome-cell flex w-full flex-col justify-end gap-12">
            <p className="text-site-lead text-secondary">
              <span className="text-primary">{cell.key}</span> {cell.rest} <CheckMark lang={lang} check={cell.check} refId={cell.ref} />
            </p>
            {cell.stamp ? (
              <QuietStamp lang={lang} asAt={cell.stamp.asAt} source={cell.stamp.source} sourceLong={cell.stamp.sourceLong} check={cell.stamp.check} tone="light" />
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
