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
 * The six schemes on the schemes overview (8 Dec 2026): one clipped radius-24 object of tint cells, 2px
 * apart, three by two from 1024 (two across on tablets, one on phones), in the order of need. Each cell
 * is one link: the pictogram bare at its top left (as on the homepage), the name "Name →", then who it
 * covers, what you get and what it costs as label and value pairs, the cost's stamp under it.
 */
export function SchemeCards({ lang, schemes, groups, labels }: SchemeCardsProps) {
  const order = [...groups.flatMap((g) => schemes.filter((s) => s.group === g.id)), ...schemes.filter((s) => !groups.some((g) => g.id === s.group))];
  if (order.length === 0) return null;
  return (
    <ul className="site-tint-grid site-r-card md:grid-cols-2 lg:grid-cols-3">
      {order.map((scheme) => {
        const art = pictograms[scheme.pictogram];
        return (
          <li key={scheme.id} className="flex">
            <SiteLink
              lang={lang}
              path={`/schemes/${scheme.slug}`}
              className="site-tint site-cell site-scheme-cell site-focus-inset group flex w-full flex-col gap-24"
            >
              {art.kind === "image" ? (
                <Image src={art.src} alt="" width={art.width} height={art.height} sizes="88px" quality={90} className="site-scheme-art -ml-4 -mt-4 object-contain" />
              ) : null}
              <span className="site-title-md text-primary">
                {/* "About" has no Kinyarwanda yet: on /rw the name alone, so no sentence mixes languages. */}
                {lang === "en" ? <span className="sr-only">{labels.linkLabel} </span> : null}
                <CardName>{scheme.name}</CardName>
              </span>
              <dl className="flex flex-1 flex-col gap-16">
                <div className="flex flex-col gap-4">
                  <dt className="text-caption-regular text-secondary">{labels.coversLabel}</dt>
                  <dd className="text-content-regular text-primary">{scheme.covers}</dd>
                </div>
                <div className="flex flex-col gap-4">
                  <dt className="text-caption-regular text-secondary">{labels.getLabel}</dt>
                  <dd className="text-content-regular text-primary">{scheme.outcome}</dd>
                </div>
                <div className="mt-auto flex flex-col gap-4">
                  <dt className="text-caption-regular text-secondary">{labels.payLabel}</dt>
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
        );
      })}
    </ul>
  );
}
