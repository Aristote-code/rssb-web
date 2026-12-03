import { Pictogram } from "@/components/site/pictogram";
import { SiteLink } from "@/components/site/site-link";
import { Icon } from "@/components/ui/icon";
import type { PictogramName } from "@/content/types";
import type { Lang } from "@/lib/i18n";

export type CrossLink = { id: string; title: string; line: string; path: string; pictogram?: PictogramName };

type CrossLinksProps = { lang: Lang; links: CrossLink[] };

/**
 * Framer's cross-link grid ("Keep exploring"): one ruled box, a cell per sibling page with its
 * pictogram, title and one line. A ruled list on phones and tablets, one row from 1024.
 */
export function CrossLinks({ lang, links }: CrossLinksProps) {
  if (links.length === 0) return null;
  return (
    <ul className="flex flex-col divide-y divide-default overflow-hidden rounded-xl border border-default lg:flex-row lg:divide-x lg:divide-y-0">
      {links.map((link) => (
        <li key={link.id} className="flex min-w-0 flex-1">
          <SiteLink
            lang={lang}
            path={link.path}
            className="site-row group flex w-full flex-row items-start gap-16 p-24 transition-colors duration-site-quick ease-site hover:bg-subtle focus-visible:focus-ring lg:flex-col lg:gap-24"
          >
            {link.pictogram ? <Pictogram name={link.pictogram} size={48} /> : null}
            <span className="flex min-w-0 flex-1 flex-col gap-4">
              <span className="text-content-accent text-primary">{link.title}</span>
              <span className="text-caption-regular text-secondary">{link.line}</span>
            </span>
            <Icon name="arrow-right" size={20} className="shrink-0 text-icon-default transition-colors duration-site-quick ease-site group-hover:text-icon-strong lg:hidden" />
          </SiteLink>
        </li>
      ))}
    </ul>
  );
}
