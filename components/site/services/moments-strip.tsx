import { CardName } from "@/components/site/blocks/arrow";
import { SiteLink } from "@/components/site/site-link";
import { Icon, type IconName } from "@/components/ui/icon";
import type { LifeMoment, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type MomentsStripProps = { lang: Lang; moments: Resolved<LifeMoment>[]; /** Names the list: "Moments in life". */ label: string };

/**
 * The six stages of life as tint cells in one clipped object (8 Dec 2026), each one link: each
 * its ringed icon, its name and the schemes that apply. Two across on phones, three on tablets, six
 * from 1024.
 */
export function MomentsStrip({ lang, moments, label }: MomentsStripProps) {
  if (moments.length === 0) return null;
  return (
    <ul aria-label={label} className="site-tint-grid site-r-card grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
      {moments.map((moment) => (
        <li key={moment.id} className="flex">
          <SiteLink
            lang={lang}
            path={`/life/${moment.slug}`}
            className="site-tint site-cell site-focus-inset group flex w-full flex-col gap-16"
          >
            <span aria-hidden="true" className="site-lifeline-node flex items-center justify-center">
              <Icon name={moment.icon as IconName} variant="bulk" size={20} className="text-icon-brand" />
            </span>
            <span className="flex flex-col gap-4">
              <span className="text-content-accent text-primary">
                <CardName>{moment.title}</CardName>
              </span>
              <span className="text-caption-regular text-secondary">{moment.schemes.join(" · ")}</span>
            </span>
          </SiteLink>
        </li>
      ))}
    </ul>
  );
}
