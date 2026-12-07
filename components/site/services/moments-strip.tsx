import { SiteLink } from "@/components/site/site-link";
import { Icon, type IconName } from "@/components/ui/icon";
import type { LifeMoment, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type MomentsStripProps = { lang: Lang; moments: Resolved<LifeMoment>[]; /** Names the list: "Moments in life". */ label: string };

/**
 * The six stages of life as plain columns of links under a hairline (the homepage lifeline, folded into a row): each
 * its ringed icon, its name and the schemes that apply. Two across on phones, three on tablets, six
 * from 1024.
 */
export function MomentsStrip({ lang, moments, label }: MomentsStripProps) {
  if (moments.length === 0) return null;
  return (
    <ul aria-label={label} className="grid grid-cols-2 gap-x-24 md:grid-cols-3 lg:grid-cols-6">
      {moments.map((moment) => (
        <li key={moment.id} className="grid border-t border-strong">
          <SiteLink
            lang={lang}
            path={`/life/${moment.slug}`}
            className="group flex flex-col gap-16 py-24 focus-visible:focus-ring"
          >
            <span aria-hidden="true" className="site-lifeline-node flex items-center justify-center">
              <Icon name={moment.icon as IconName} variant="bulk" size={20} className="text-icon-brand" />
            </span>
            <span className="flex flex-col gap-4">
              <span className="text-content-accent text-primary transition-colors duration-site-quick ease-site group-hover:text-link">{moment.title}</span>
              <span className="text-caption-regular text-secondary">{moment.schemes.join(" · ")}</span>
            </span>
          </SiteLink>
        </li>
      ))}
    </ul>
  );
}
