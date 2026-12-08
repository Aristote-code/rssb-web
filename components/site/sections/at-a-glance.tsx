import { CheckMark } from "@/components/site/check-mark";
import type { GlanceItem, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type AtAGlanceProps = {
  lang: Lang;
  /** "At a glance": names the panel (read by screen readers; the cells speak for themselves). */
  heading: string;
  items: Resolved<GlanceItem>[];
  /** The heading's level: 2 beside a page's H1 (default). */
  headingLevel?: 2 | 3;
  id?: string;
  className?: string;
};

/**
 * A service page's facts (8 Dec 2026): tint cells in one clipped radius-24 object, 2px apart; in each,
 * the label at 14 in the secondary colour over the value at 18 in full strength, and a note under it.
 * Spacing, not rules. On the stage (a service hero) the cells turn soft.
 */
export function AtAGlance({ lang, heading, items, headingLevel = 2, id = "at-a-glance", className }: AtAGlanceProps) {
  if (items.length === 0) return null;
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <section aria-labelledby={id} className={className}>
      <Heading id={id} className="sr-only">
        {heading}
      </Heading>
      <dl className="site-tint-grid site-r-card">
        {items.map((item) => (
          <div key={item.id} className="site-tint flex flex-col gap-4 site-row-cell">
            <dt className="text-caption-regular text-secondary">{item.label}</dt>
            <dd className="flex flex-col gap-4">
              <span className="text-highlight-medium text-primary">
                {item.value} <CheckMark lang={lang} check={item.check} refId={item.ref} />
              </span>
              {item.note ? <span className="text-content-regular text-secondary">{item.note}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
