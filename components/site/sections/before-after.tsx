import { CheckMark } from "@/components/site/check-mark";
import { Reveal } from "@/components/site/reveal";
import { SourceStamp } from "@/components/site/source-stamp";
import type { BeforeAfterItem, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type BeforeAfterProps = {
  lang: Lang;
  items: Resolved<BeforeAfterItem>[];
  /** "Before Ishema", "Then". */
  beforeLabel: string;
  /** "With Ishema", "Now". */
  afterLabel: string;
  /**
   * rows (default): one ruled row per change, what it took before on the left in the quieter colour,
   * what it takes now on the right at full strength. figures: one column per change, the old value
   * small and the new one large (the portals overview's three measures).
   */
  layout?: "rows" | "figures";
};

function Stamp({ lang, item }: { lang: Lang; item: Resolved<BeforeAfterItem> }) {
  if (!item.stamp) return null;
  return <SourceStamp lang={lang} asAt={item.stamp.asAt} source={item.stamp.source} sourceLong={item.stamp.sourceLong} check={item.stamp.check} />;
}

/**
 * Before and after (PATTERNS T5 §3), built from tokens: what a task took before the portal and what it
 * takes now. Rows sit under one header row from 768 (the labels repeat in each cell on phones), with a
 * hairline between the two halves; a row with values leads with them in the serif. Every change with
 * a number carries its stamp.
 */
export function BeforeAfter({ lang, items, beforeLabel, afterLabel, layout = "rows" }: BeforeAfterProps) {
  if (items.length === 0) return null;

  if (layout === "figures") {
    return (
      <Reveal as="ul" className={cn("grid gap-x-24 gap-y-48 md:grid-cols-2", items.length % 3 === 0 && "lg:grid-cols-3")}>
        {items.map((item) => (
          <li key={item.id} className="flex flex-col gap-24 border-t border-strong pt-24">
            {item.label ? (
              <h3 className="text-highlight-medium text-primary">
                {item.label} <CheckMark lang={lang} check={item.check} refId={item.ref} />
              </h3>
            ) : null}
            <dl className="flex flex-col gap-16">
              <div className="flex flex-col gap-4">
                <dt className="font-mono text-site-stamp text-muted">{beforeLabel}</dt>
                <dd className="flex flex-col gap-4">
                  {item.beforeValue ? <span className="font-serif text-site-h3 tabular-nums text-secondary">{item.beforeValue}</span> : null}
                  <span className="text-caption-regular text-secondary">{item.before}</span>
                </dd>
              </div>
              <div className="flex flex-col gap-4 border-t border-default pt-16">
                <dt className="font-mono text-site-stamp text-muted">{afterLabel}</dt>
                <dd className="flex flex-col gap-4">
                  {item.afterValue ? <span className="font-serif text-site-figure tabular-nums text-primary">{item.afterValue}</span> : null}
                  <span className="text-caption-regular text-secondary">{item.after}</span>
                </dd>
              </div>
            </dl>
            <Stamp lang={lang} item={item} />
          </li>
        ))}
      </Reveal>
    );
  }

  return (
    <div className="flex flex-col">
      <div aria-hidden="true" className="hidden border-b border-strong pb-16 md:flex md:gap-24">
        <p className="font-mono text-site-stamp text-muted md:w-1/2">{beforeLabel}</p>
        <p className="font-mono text-site-stamp text-muted md:w-1/2 md:pl-24">{afterLabel}</p>
      </div>
      <Reveal as="ul" className="flex flex-col">
        {items.map((item) => (
          <li key={item.id} className="flex flex-col gap-16 border-b border-default py-32">
            {item.label ? (
              <h3 className="text-content-accent text-primary">
                {item.label} <CheckMark lang={lang} check={item.check} refId={item.ref} />
              </h3>
            ) : null}
            <div className="flex flex-col gap-16 md:flex-row md:gap-24">
              <div className="flex flex-col gap-8 md:w-1/2 md:pr-48">
                <p className="font-mono text-site-stamp text-muted md:sr-only">{beforeLabel}</p>
                {item.beforeValue ? <p className="font-serif text-site-h2 tabular-nums text-secondary">{item.beforeValue}</p> : null}
                <p className="text-site-lead text-secondary">{item.before}</p>
              </div>
              <div className="flex flex-col gap-8 border-t border-default pt-16 md:w-1/2 md:border-l md:border-t-0 md:pl-24 md:pt-0">
                <p className="font-mono text-site-stamp text-muted md:sr-only">{afterLabel}</p>
                {item.afterValue ? <p className="font-serif text-site-h2 tabular-nums text-primary">{item.afterValue}</p> : null}
                <p className="text-site-lead text-primary">
                  {item.after} {item.label ? null : <CheckMark lang={lang} check={item.check} refId={item.ref} />}
                </p>
                <Stamp lang={lang} item={item} />
              </div>
            </div>
          </li>
        ))}
      </Reveal>
    </div>
  );
}
