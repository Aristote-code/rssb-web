import { CheckMark } from "@/components/site/check-mark";
import type { GlanceItem, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type AtAGlanceProps = {
  lang: Lang;
  /** "At a glance". */
  heading: string;
  items: Resolved<GlanceItem>[];
  /** The heading's level: 2 beside a page's H1 (default). */
  headingLevel?: 2 | 3;
  id?: string;
  className?: string;
};

/**
 * A service page's fact panel (PATTERNS T3, the story fact bar grown into a panel): where the task is
 * done, what it costs and how long it takes when the library says, and who it is for. One hairline
 * box, a ruled row per fact, its label above in the secondary role and the value in full strength.
 * Reads its light or dark tokens from the band it sits in.
 */
export function AtAGlance({ lang, heading, items, headingLevel = 2, id = "at-a-glance", className }: AtAGlanceProps) {
  if (items.length === 0) return null;
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <section aria-labelledby={id} className={cn("site-card flex flex-col rounded-xl border border-default bg-surface px-24 pt-24 md:px-32 md:pt-32", className)}>
      <Heading id={id} className="pb-16 text-caption-medium text-secondary">
        {heading}
      </Heading>
      <dl className="flex flex-col">
        {items.map((item) => (
          <div key={item.id} className="flex flex-col gap-4 border-t border-default py-16 last:pb-24 md:last:pb-32">
            <dt className="text-caption-regular text-secondary">{item.label}</dt>
            <dd className="flex flex-col gap-4">
              <span className="text-content-accent text-primary">
                {item.value} <CheckMark lang={lang} check={item.check} refId={item.ref} />
              </span>
              {item.note ? <span className="text-caption-regular text-secondary">{item.note}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
