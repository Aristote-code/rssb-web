import { CheckMark } from "@/components/site/check-mark";
import { Reveal } from "@/components/site/reveal";
import { SiteLink } from "@/components/site/site-link";
import { Link } from "@/components/ui/link";
import type { FeatureItem, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type FeatureGridProps = { lang: Lang; items: Resolved<FeatureItem>[]; className?: string };

/* Three across, or four when there are four (or more) items, or two when there are two; two on tablets; one on phones. */
const COLUMNS = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" } as const;

/**
 * Framer's "What marketers launch": ruled cells, a title and a few words each, no boxes. For who a
 * scheme is for, the ways to pay, the places to start.
 */
export function FeatureGrid({ lang, items, className }: FeatureGridProps) {
  if (items.length === 0) return null;
  const columns = items.length === 2 ? COLUMNS[2] : items.length % 4 === 0 ? COLUMNS[4] : COLUMNS[3];
  return (
    <Reveal as="ul" className={cn("grid gap-x-24 gap-y-40", columns, className)}>
      {items.map((item) => (
        <li key={item.id} className="flex flex-col gap-8 border-t border-strong pt-24">
          <h3 className="text-highlight-medium text-primary">
            {item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
          </h3>
          <p className="text-content-regular text-secondary">{item.body}</p>
          {item.link ? (
            <Link asChild variant="standalone" size="sm" arrow="forward" className="mt-8">
              <SiteLink lang={lang} path={item.link.path}>
                {item.link.label}
              </SiteLink>
            </Link>
          ) : null}
        </li>
      ))}
    </Reveal>
  );
}
