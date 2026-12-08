import { CheckMark } from "@/components/site/check-mark";
import { isLongValue } from "@/components/site/blocks/figure-card";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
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
   * rows (default): one tint object per change, what it took before in the quieter colour and what it
   * takes now at full strength. figures: an ink card per change, the old value small and the new one
   * large (the portals overview's three measures). pair: one clipped object, a row per change, what it
   * took before in a tint cell and what it takes now in an ink cell with the new value large (a portal page).
   */
  layout?: "rows" | "figures" | "pair";
};

/**
 * Before and after (8 Dec 2026): what a task took before the portal and what it takes now. Rows: tint
 * cells in one clipped object, the two halves side by side from 768 with their labels at 14; figures:
 * ink cards, the new value large and white, the old one at 62% above it, and the quiet stamp.
 */
export function BeforeAfter({ lang, items, beforeLabel, afterLabel, layout = "rows" }: BeforeAfterProps) {
  if (items.length === 0) return null;

  if (layout === "figures") {
    return (
      <ul className={cn("grid gap-8 md:grid-cols-2", items.length % 3 === 0 && "lg:grid-cols-3")}>
        {items.map((item) => (
          <li key={item.id} className="site-ink site-figure-card site-r-card flex flex-col justify-between gap-32 p-24 lg:p-32">
            {item.label ? (
              <h3 className="text-highlight-medium site-on-dark">
                {item.label} <CheckMark lang={lang} check={item.check} refId={item.ref} />
              </h3>
            ) : null}
            <dl className="flex flex-col gap-16">
              <div className="flex flex-col gap-4">
                <dt className="text-caption-regular site-on-dark-faint">{beforeLabel}</dt>
                <dd className="flex flex-col gap-4">
                  {item.beforeValue ? <span className="text-site-h3 tabular-nums site-on-dark-faint">{item.beforeValue}</span> : null}
                  <span className="text-content-regular site-on-dark-faint">{item.before}</span>
                </dd>
              </div>
              <div className="flex flex-col gap-4">
                <dt className="text-caption-regular site-on-dark-faint">{afterLabel}</dt>
                <dd className="flex flex-col gap-4">
                  {item.afterValue ? <span className="site-card-value site-on-dark">{item.afterValue}</span> : null}
                  <span className="text-content-regular site-on-dark-soft">{item.after}</span>
                </dd>
              </div>
            </dl>
            {item.stamp ? <QuietStamp lang={lang} asAt={item.stamp.asAt} source={item.stamp.source} sourceLong={item.stamp.sourceLong} check={item.stamp.check} /> : null}
          </li>
        ))}
      </ul>
    );
  }

  if (layout === "pair") {
    return (
      <ul className="site-tint-grid site-r-card">
        {items.map((item) => (
          <li key={item.id} className="site-tint-grid md:grid-cols-2">
            <div className="site-tint site-cell flex flex-col gap-24">
              {item.label ? (
                <h3 className="site-title-md text-primary">
                  {item.label} <CheckMark lang={lang} check={item.check} refId={item.ref} />
                </h3>
              ) : null}
              <div className="mt-auto flex flex-col gap-8">
                <p className="text-caption-regular text-secondary">{beforeLabel}</p>
                {item.beforeValue ? <p className="text-site-h3 tabular-nums text-secondary">{item.beforeValue}</p> : null}
                <p className="text-content-regular text-secondary">{item.before}</p>
              </div>
            </div>
            <div className="site-ink site-cell flex flex-col justify-end gap-8">
              <p className="text-caption-regular site-on-dark-faint">{afterLabel}</p>
              {item.afterValue ? <p className={cn("site-card-value site-on-dark", isLongValue(item.afterValue) && "site-card-value-long")}>{item.afterValue}</p> : null}
              <p className={cn(item.afterValue ? "text-content-regular" : "site-title-md", "site-on-dark-soft")}>
                {item.after} {item.label ? null : <CheckMark lang={lang} check={item.check} refId={item.ref} />}
              </p>
              {item.stamp ? <QuietStamp lang={lang} asAt={item.stamp.asAt} source={item.stamp.source} sourceLong={item.stamp.sourceLong} check={item.stamp.check} className="pt-8" /> : null}
            </div>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="site-tint-grid site-r-card">
      {items.map((item) => (
        <li key={item.id} className="site-tint site-cell flex flex-col gap-24">
          {item.label ? (
            <h3 className="site-title-md text-primary">
              {item.label} <CheckMark lang={lang} check={item.check} refId={item.ref} />
            </h3>
          ) : null}
          <div className="grid gap-24 md:grid-cols-2">
            <div className="flex flex-col gap-8">
              <p className="text-caption-regular text-secondary">{beforeLabel}</p>
              {item.beforeValue ? <p className="text-site-h2 tabular-nums text-secondary">{item.beforeValue}</p> : null}
              <p className="text-site-lead text-secondary">{item.before}</p>
            </div>
            <div className="flex flex-col gap-8">
              <p className="text-caption-regular text-secondary">{afterLabel}</p>
              {item.afterValue ? <p className="text-site-h2 tabular-nums text-primary">{item.afterValue}</p> : null}
              <p className="text-site-lead text-primary">
                {item.after} {item.label ? null : <CheckMark lang={lang} check={item.check} refId={item.ref} />}
              </p>
              {item.stamp ? <SourceStamp lang={lang} asAt={item.stamp.asAt} source={item.stamp.source} sourceLong={item.stamp.sourceLong} check={item.stamp.check} /> : null}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
