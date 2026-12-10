import { SiteLink } from "@/components/site/site-link";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type HeroCrumbsProps = {
  lang: Lang;
  /** The parents of this page, from Home down. */
  trail: { label: string; path: string }[];
  /** The page's own short name, closing the trail (aria-current): "Pension". */
  current?: string;
  label?: string;
  /** light: on a white hero (the muted and secondary roles). */
  tone?: "dark" | "light";
  className?: string;
};

/**
 * A hero's breadcrumb (8 Dec 2026): small, at 62% white on the stage, a slash between steps, the page's
 * own name last at 76% when it has a short one (a scheme's name), so no eyebrow is needed over the H1.
 */
export function HeroCrumbs({ lang, trail, current, label = "Breadcrumb", tone = "dark", className }: HeroCrumbsProps) {
  if (trail.length === 0 && !current) return null;
  const dark = tone === "dark";
  return (
    <nav aria-label={label} className={className}>
      <ol className={cn("site-crumbs flex flex-wrap items-center text-caption-regular", dark ? "site-on-dark-faint" : "text-secondary")}>
        {trail.map((crumb) => (
          <li key={crumb.path} className="flex items-center">
            <SiteLink lang={lang} path={crumb.path} className={cn("focus-visible:focus-ring", dark && "focus-visible:focus-ring-inverse", !dark && "hover:text-primary")}>
              {crumb.label}
            </SiteLink>
          </li>
        ))}
        {current ? (
          <li className="flex items-center">
            <span aria-current="page" className={dark ? "site-on-dark-soft" : "text-primary"}>
              {current}
            </span>
          </li>
        ) : null}
      </ol>
    </nav>
  );
}
