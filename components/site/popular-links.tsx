import { SiteLink } from "@/components/site/site-link";
import type { LinkRef, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/**
 * "Popular" under a search field on the stage (8 Dec 2026): the label at 62% white, then the tasks as
 * quiet chips (white at 10%, radius 8, no underline), as in the homepage's closing band; four at most (one line),
 * the inverse focus ring on the navy.
 */
export function PopularLinks({ lang, label, links, id = "popular-label" }: { lang: Lang; label: string; links: Resolved<LinkRef>[]; id?: string }) {
  if (links.length === 0) return null;
  return (
    <div className="flex flex-col gap-12 text-caption-regular sm:flex-row sm:items-center sm:gap-16">
      <p id={id} className="site-on-dark-faint shrink-0">
        {label}
      </p>
      <ul aria-labelledby={id} className="flex flex-wrap gap-8">
        {links.slice(0, 4).map((link) => (
          <li key={link.path}>
            <SiteLink lang={lang} path={link.path} className="site-chip focus-visible:focus-ring focus-visible:focus-ring-inverse">
              {link.label}
            </SiteLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
