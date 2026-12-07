import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import { Link } from "@/components/ui/link";
import type { Resolved, Step } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type StepsStripProps = { lang: Lang; steps: Resolved<Step>[]; /** "Step", read before each number. */ stepLabel: string };

/* Plain columns under a hairline: stacked on phones, two by two from 768, one row from 1024. */
const COLUMNS: Record<number, string> = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" };

/**
 * Real step-by-step instructions as plain columns under a hairline (no box): each step its number,
 * title, a line or two and, where one exists, the link to the service page that does it.
 */
export function StepsStrip({ lang, steps, stepLabel }: StepsStripProps) {
  if (steps.length === 0) return null;
  const list = steps.slice(0, 5);
  return (
    <ol className={cn("grid gap-x-24 md:grid-cols-2", COLUMNS[list.length])}>
      {list.map((step, i) => (
        <li key={step.id} className="flex flex-col gap-16 border-t border-strong py-24">
          <p className="text-caption-regular text-muted">
            <span className="sr-only">{stepLabel} </span>
            {i + 1}
          </p>
          <div className="flex flex-1 flex-col gap-8">
            <h3 className="text-highlight-medium text-primary">
              {step.title} <CheckMark lang={lang} check={step.check} refId={step.ref} />
            </h3>
            <p className="text-content-regular text-secondary">{step.body}</p>
          </div>
          {step.link ? (
            <Link asChild variant="standalone" size="sm" arrow="forward">
              <SiteLink lang={lang} path={step.link.path}>
                {step.link.label}
              </SiteLink>
            </Link>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
