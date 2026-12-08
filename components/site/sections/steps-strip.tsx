import { CardName } from "@/components/site/blocks/arrow";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import type { Resolved, Step } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type StepsStripProps = { lang: Lang; steps: Resolved<Step>[]; /** "Step", read before each number. */ stepLabel: string };

/* Tint cells in one object: stacked on phones, two by two from 768, one row from 1024. */
const COLUMNS: Record<number, string> = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4", 5: "md:grid-cols-2 lg:grid-cols-5" };

/**
 * Step-by-step instructions (8 Dec 2026): tint cells in one clipped radius-24 object, 2px apart. Each
 * cell its number at 14 in the secondary colour top-left, the title at 18–20 and a line or two; where a
 * step has a page, the whole cell is the link and the title carries the arrow (the link's own words are
 * read after it). An odd last cell on tablets spans the row.
 */
export function StepsStrip({ lang, steps, stepLabel }: StepsStripProps) {
  if (steps.length === 0) return null;
  const list = steps.slice(0, 5);
  const oddOnTablet = list.length > 2 && list.length % 2 === 1;
  return (
    <ol className={cn("site-tint-grid site-r-card", COLUMNS[list.length])}>
      {list.map((step, i) => {
        const inner = (
          <>
            <span className="text-caption-regular text-secondary">
              <span className="sr-only">{stepLabel} </span>
              {i + 1}
            </span>
            <span className="flex flex-1 flex-col gap-8">
              <h3 className="site-title-md text-primary">
                {step.link ? <CardName>{step.title}</CardName> : step.title} <CheckMark lang={lang} check={step.check} refId={step.ref} />
              </h3>
              <span className="text-content-regular text-secondary">{step.body}</span>
            </span>
            {step.link ? <span className="sr-only">{step.link.label}</span> : null}
          </>
        );
        return (
          <li key={step.id} className={cn("flex", oddOnTablet && i === list.length - 1 && "md:col-span-2 lg:col-span-1")}>
            {step.link ? (
              <SiteLink lang={lang} path={step.link.path} className="site-tint site-cell site-cell-tall site-focus-inset group flex w-full flex-col gap-24">
                {inner}
              </SiteLink>
            ) : (
              <div className="site-tint site-cell site-cell-tall flex w-full flex-col gap-24">{inner}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
