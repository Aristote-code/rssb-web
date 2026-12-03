import { CheckMark } from "@/components/site/check-mark";
import { Reveal } from "@/components/site/reveal";
import { SiteLink } from "@/components/site/site-link";
import { Link } from "@/components/ui/link";
import type { Resolved, Step } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type StepsStripProps = { lang: Lang; steps: Resolved<Step>[]; /** "Step", read before each number. */ stepLabel: string };

/* Hairlines between the cells: stacked on phones, two by two from 768, one row from 1024. */
const COLUMNS: Record<number, string> = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" };

/**
 * Framer's 3-up ruled strip: one rounded box, a cell per step with its number, title, a line or two
 * and, where one exists, the link to the service page that does it.
 */
export function StepsStrip({ lang, steps, stepLabel }: StepsStripProps) {
  if (steps.length === 0) return null;
  const list = steps.slice(0, 5);
  return (
    <Reveal as="ol" className={cn("grid overflow-hidden rounded-xl border border-default md:grid-cols-2", COLUMNS[list.length])}>
      {list.map((step, i) => (
        <li
          key={step.id}
          className={cn(
            "flex flex-col gap-16 border-default p-24 md:p-32",
            i > 0 && "border-t",
            i % 2 === 1 && "md:border-l",
            i === 1 && "md:border-t-0",
            "lg:border-t-0",
            i > 0 && "lg:border-l",
          )}
        >
          <p className="font-mono text-site-stamp text-muted">
            <span className="sr-only">{stepLabel} </span>
            {String(i + 1).padStart(2, "0")}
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
    </Reveal>
  );
}
