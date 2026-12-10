import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { Numeral } from "@/components/site/story/numeral";
import type { Figure, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { fieldClasses, type Field } from "@/lib/story-art";
import { cn } from "@/lib/cn";

/**
 * A figure as a report card (Framer S57 + N05, 8 Dec 2026): an ink card with its own grainy colour
 * field bleeding in from one corner, the figure as a 72 numeral on the near-solid ink at the foot,
 * what it counts under it and the quiet stamp. No photograph. Without a field it is plain ink (a page
 * whose gradients are spent elsewhere).
 */
export function FieldCard({ lang, figure, field, className }: { lang: Lang; figure: Resolved<Figure>; field?: Field; className?: string }) {
  return (
    <div className={cn("site-report-card site-r-card h-full", field ? fieldClasses(field) : "site-ink site-ink-plain", className)}>
      <Numeral value={figure.value} tone="ink" size={72} />
      <p className="site-report-label site-measure-narrow text-content-regular site-on-dark-soft">{figure.label}</p>
      <QuietStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} tone="ink" />
    </div>
  );
}

/** Report cards in one row of equal cards from 1024 (one column below), rising 60ms apart as they enter. No fields: plain ink. */
export function ReportCards({ lang, figures, fields, label }: { lang: Lang; figures: Resolved<Figure>[]; fields?: Field[]; label: string }) {
  if (figures.length === 0) return null;
  return (
    <ul data-rise className="site-report-cards" aria-label={label}>
      {figures.map((figure, i) => (
        <li key={figure.id}>
          <FieldCard lang={lang} figure={figure} field={fields && fields.length > 0 ? fields[i % fields.length] : undefined} />
        </li>
      ))}
    </ul>
  );
}
