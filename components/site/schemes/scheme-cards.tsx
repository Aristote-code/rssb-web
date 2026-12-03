import { Pictogram } from "@/components/site/pictogram";
import { Reveal } from "@/components/site/reveal";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Icon } from "@/components/ui/icon";
import type { Resolved, Scheme, SchemeGroupInfo, SchemesOverview } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type SchemeCardsProps = {
  lang: Lang;
  schemes: Resolved<Scheme>[];
  groups: Resolved<SchemeGroupInfo>[];
  labels: Resolved<SchemesOverview>["cards"];
};

/**
 * The six schemes on the schemes overview, larger than the homepage cards: grouped by need, each
 * card the pictogram, the name, who it covers, what you get and what it costs, with the stamp under
 * the cost. A group's label sits in the left column with a rule; its two cards share the rest.
 */
export function SchemeCards({ lang, schemes, groups, labels }: SchemeCardsProps) {
  return (
    <div className="flex flex-col gap-64">
      {groups.map((group) => {
        const items = schemes.filter((s) => s.group === group.id);
        if (items.length === 0) return null;
        return (
          <section key={group.id} aria-labelledby={`group-${group.id}`} className="flex flex-col gap-24 border-t border-strong pt-24 lg:flex-row">
            <h2 id={`group-${group.id}`} className="font-serif text-site-h3 text-primary lg:w-3/12 lg:pr-24">
              {group.name}
            </h2>
            <Reveal as="ul" className="grid flex-1 gap-24 md:grid-cols-2">
              {items.map((scheme) => (
                <li key={scheme.id} className="grid">
                  <SiteLink
                    lang={lang}
                    path={`/schemes/${scheme.slug}`}
                    className="group flex flex-col gap-32 rounded-xl border border-default bg-surface p-24 transition-colors duration-site-quick ease-site hover:border-strong focus-visible:focus-ring md:p-32"
                  >
                    <span className="flex items-start justify-between gap-16">
                      <Pictogram name={scheme.pictogram} size={96} />
                      <span className="text-icon-default transition-colors duration-site-quick ease-site group-hover:text-icon-strong">
                        <Icon name="arrow-right" size={24} />
                      </span>
                    </span>
                    <span className="font-serif text-site-h3 text-primary">
                      {/* "About" has no Kinyarwanda yet: on /rw the name alone, so no sentence mixes languages. */}
                      {lang === "en" ? <span className="sr-only">{labels.linkLabel} </span> : null}
                      {scheme.name}
                    </span>
                    <dl className="flex flex-col">
                      <div className="flex flex-col gap-4 border-t border-default py-12">
                        <dt className="text-caption-medium text-secondary">{labels.coversLabel}</dt>
                        <dd className="text-content-regular text-primary">{scheme.covers}</dd>
                      </div>
                      <div className="flex flex-col gap-4 border-t border-default py-12">
                        <dt className="text-caption-medium text-secondary">{labels.getLabel}</dt>
                        <dd className="text-content-regular text-primary">{scheme.outcome}</dd>
                      </div>
                      <div className="flex flex-col gap-4 border-t border-default pt-12">
                        <dt className="text-caption-medium text-secondary">{labels.payLabel}</dt>
                        <dd className="flex flex-col gap-4">
                          <span className="text-content-regular text-primary">{scheme.contribution.text}</span>
                          <SourceStamp
                            lang={lang}
                            asAt={scheme.contribution.asAt}
                            source={scheme.contribution.source}
                            sourceLong={scheme.contribution.sourceLong}
                            check={scheme.contribution.check}
                          />
                        </dd>
                      </div>
                    </dl>
                  </SiteLink>
                </li>
              ))}
            </Reveal>
          </section>
        );
      })}
    </div>
  );
}
