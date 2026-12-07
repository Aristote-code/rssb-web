import { SiteLink } from "@/components/site/site-link";
import type { LinkRef, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/**
 * "Popular": one quiet line of plain text links under a search field, as in the homepage hero (no
 * pills; four at most; the inverse focus ring on the indigo).
 */
export function PopularLinks({ lang, label, links }: { lang: Lang; label: string; links: Resolved<LinkRef>[] }) {
  if (links.length === 0) return null;
  return (
    <div className="flex flex-wrap items-baseline gap-x-16 gap-y-8 text-caption-regular">
      <p id="popular-label" className="text-muted">
        {label}
      </p>
      <ul aria-labelledby="popular-label" className="flex flex-wrap gap-x-16 gap-y-8">
        {links.slice(0, 4).map((link) => (
          <li key={link.path}>
            <SiteLink
              lang={lang}
              path={link.path}
              className="text-secondary underline underline-offset-4 transition-colors duration-site-quick ease-site hover:text-primary focus-visible:focus-ring focus-visible:focus-ring-inverse"
            >
              {link.label}
            </SiteLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
