import Image from "next/image";
import { CardName } from "@/components/site/blocks/arrow";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import type { Resolved, Scheme, SchemeGroupInfo, SchemesOverview } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { pictograms } from "@/lib/pictograms";

type SchemeCardsProps = {
  lang: Lang;
  schemes: Resolved<Scheme>[];
  /** The order the schemes are listed in (by need); no group label is shown. */
  groups: Resolved<SchemeGroupInfo>[];
  labels: Resolved<SchemesOverview>["cards"];
};

/**
 * The six schemes on the schemes overview (rollout E, 8 Dec 2026; Framer's S21 feature cards, section
 * map): one clipped radius-24 object of tint cells, 2px apart, three by two from 1024 (two across on
 * tablets, one on phones), in the order of need. Each cell is one link: a white well with the scheme's
 * pictogram large in it as the cell's visual, then the caption under the well: the name "Name →" at 18,
 * what you get at 18 in the secondary colour, and what it costs with its stamp. Who each scheme covers
 * is the first column of the table that follows.
 */
export function SchemeCards({ lang, schemes, groups, labels }: SchemeCardsProps) {
  const order = [...groups.flatMap((g) => schemes.filter((s) => s.group === g.id)), ...schemes.filter((s) => !groups.some((g) => g.id === s.group))];
  if (order.length === 0) return null;
  return (
    <ul data-rise className="site-tint-grid site-r-card md:grid-cols-2 lg:grid-cols-3">
      {order.map((scheme) => {
        const art = pictograms[scheme.pictogram];
        return (
          <li key={scheme.id} className="flex">
            <SiteLink lang={lang} path={`/schemes/${scheme.slug}`} className="site-tint site-scheme-card site-focus-inset group flex w-full flex-col p-8">
              <span aria-hidden="true" className="site-scheme-well site-r-media flex items-center justify-center bg-surface">
                {art.kind === "image" ? (
                  <Image src={art.src} alt="" width={art.width} height={art.height} sizes="(min-width: 768px) 176px, 144px" quality={90} className="site-scheme-visual object-contain" />
                ) : null}
              </span>
              <span className="flex flex-1 flex-col gap-8 px-16 pb-16 pt-24 md:px-24 md:pb-24">
                <span className="site-title-sm text-primary">
                  {/* "About" has no Kinyarwanda yet: on /rw the name alone, so no sentence mixes languages. */}
                  {lang === "en" ? <span className="sr-only">{labels.linkLabel} </span> : null}
                  <CardName>{scheme.name}</CardName>
                </span>
                <span className="text-site-lead text-secondary">{scheme.outcome}</span>
                <span className="mt-auto flex flex-col gap-4 pt-16">
                  <span className="text-content-regular text-primary">
                    <span className="sr-only">{labels.payLabel}: </span>
                    {scheme.contribution.text}
                  </span>
                  <SourceStamp
                    lang={lang}
                    asAt={scheme.contribution.asAt}
                    source={scheme.contribution.source}
                    sourceLong={scheme.contribution.sourceLong}
                    check={scheme.contribution.check}
                  />
                </span>
              </span>
            </SiteLink>
          </li>
        );
      })}
    </ul>
  );
}
