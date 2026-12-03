import { SiteLink } from "@/components/site/site-link";
import type { LinkRef, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/**
 * "People often look for": quiet hairline chips under a search field on the indigo, as in the homepage
 * hero (no fill; the on-brand hover step; the inverse focus ring).
 */
export function PopularLinks({ lang, label, links }: { lang: Lang; label: string; links: Resolved<LinkRef>[] }) {
  if (links.length === 0) return null;
  return (
    <div className="flex flex-col gap-12">
      <p id="popular-label" className="text-caption-medium text-secondary">
        {label}
      </p>
      <ul aria-labelledby="popular-label" className="flex flex-wrap gap-8">
        {links.map((link) => (
          <li key={link.path}>
            <SiteLink
              lang={lang}
              path={link.path}
              className="inline-flex min-h-control-md-height items-center rounded-full border border-default px-16 text-caption-medium text-secondary transition-colors duration-site-quick ease-site hover:bg-on-brand-hover hover:text-primary focus-visible:focus-ring focus-visible:focus-ring-inverse"
            >
              {link.label}
            </SiteLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
