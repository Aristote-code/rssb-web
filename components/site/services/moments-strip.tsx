import { Reveal } from "@/components/site/reveal";
import { SiteLink } from "@/components/site/site-link";
import { Icon, type IconName } from "@/components/ui/icon";
import type { LifeMoment, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type MomentsStripProps = { lang: Lang; moments: Resolved<LifeMoment>[]; /** Names the list: "Moments in life". */ label: string };

/**
 * The six stages of life as one ruled strip of links (the homepage lifeline, folded into a row): each
 * its ringed icon, its name and the schemes that apply. Two across on phones, three on tablets, six
 * from 1024.
 */
export function MomentsStrip({ lang, moments, label }: MomentsStripProps) {
  if (moments.length === 0) return null;
  return (
    <Reveal as="ul" aria-label={label} className="grid grid-cols-2 overflow-hidden rounded-xl border border-default md:grid-cols-3 lg:grid-cols-6">
      {moments.map((moment) => (
        <li key={moment.id} className="site-moments-cell grid">
          <SiteLink
            lang={lang}
            path={`/life/${moment.slug}`}
            className="site-row group flex flex-col gap-16 p-24 transition-colors duration-site-quick ease-site hover:bg-subtle focus-visible:focus-ring"
          >
            <span aria-hidden="true" className="site-lifeline-node flex items-center justify-center">
              <Icon name={moment.icon as IconName} variant="bulk" size={20} className="text-icon-brand" />
            </span>
            <span className="flex flex-col gap-4">
              <span className="text-content-accent text-primary">{moment.title}</span>
              <span className="text-caption-regular text-secondary">{moment.schemes.join(" · ")}</span>
            </span>
          </SiteLink>
        </li>
      ))}
    </Reveal>
  );
}
