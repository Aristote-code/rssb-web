import { CardName } from "@/components/site/blocks/arrow";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import type { Resolved, Scheme } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type SchemeTilesProps = { lang: Lang; schemes: Resolved<Scheme>[] };

/**
 * The schemes that cover one audience (S15 rows): a tint row each in one clipped object (8 Dec 2026), the whole row the link, its name, who it covers (what it gives is in the outcome cells under the hub's hero), and what it costs
 * with the stamp (no tile, no card: the scheme's own page carries its pictogram).
 */
export function SchemeTiles({ lang, schemes }: SchemeTilesProps) {
  if (schemes.length === 0) return null;
  return (
    <ul className="site-tint-grid site-r-card">
      {schemes.map((scheme) => (
        <li key={scheme.id} className="flex">
          <SiteLink
            lang={lang}
            path={`/schemes/${scheme.slug}`}
            className="site-tint site-row-cell site-focus-inset group grid w-full gap-8 lg:grid-cols-12 lg:gap-24"
          >
            <span className="site-title-md text-primary lg:col-span-4">
              <CardName>{scheme.name}</CardName>
            </span>
            <span className="text-content-regular text-secondary lg:col-span-4">{scheme.covers}</span>
            <span className="flex flex-col gap-4 lg:col-span-4">
              <span className="text-content-regular text-primary">{scheme.contribution.text}</span>
              <SourceStamp lang={lang} asAt={scheme.contribution.asAt} source={scheme.contribution.source} sourceLong={scheme.contribution.sourceLong} check={scheme.contribution.check} />
            </span>
          </SiteLink>
        </li>
      ))}
    </ul>
  );
}
