import { SiteLink } from "@/components/site/site-link";
import { Icon } from "@/components/ui/icon";
import type { Lang } from "@/lib/i18n";

export type CrossLink = { id: string; title: string; line: string; path: string };

type CrossLinksProps = { lang: Lang; links: CrossLink[] };

/**
 * Framer's cross-links ("Keep exploring"): plain columns under one hairline, a title and one line per
 * sibling page (no box, no pictogram). A ruled list on phones and tablets, one row from 1024.
 */
export function CrossLinks({ lang, links }: CrossLinksProps) {
  if (links.length === 0) return null;
  return (
    <ul className="flex flex-col divide-y divide-default border-t border-default lg:flex-row lg:gap-24 lg:divide-y-0">
      {links.map((link) => (
        <li key={link.id} className="flex min-w-0 flex-1">
          <SiteLink
            lang={lang}
            path={link.path}
            className="group flex w-full flex-row items-start gap-16 py-16 focus-visible:focus-ring lg:pt-16"
          >
            <span className="flex min-w-0 flex-1 flex-col gap-4">
              <span className="text-content-accent text-primary transition-colors duration-site-quick ease-site group-hover:text-link">{link.title}</span>
              <span className="text-caption-regular text-secondary">{link.line}</span>
            </span>
            <Icon name="arrow-right" size={20} className="shrink-0 text-icon-default transition-colors duration-site-quick ease-site group-hover:text-icon-strong lg:hidden" />
          </SiteLink>
        </li>
      ))}
    </ul>
  );
}
