import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Icon } from "@/components/ui/icon";
import type { Resolved, Scheme } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type SchemeTilesProps = { lang: Lang; schemes: Resolved<Scheme>[] };

/**
 * The schemes that cover one audience: a ruled row each, its name, what you get, and what it costs
 * with the stamp (no tile, no card: the scheme's own page carries its pictogram).
 */
export function SchemeTiles({ lang, schemes }: SchemeTilesProps) {
  if (schemes.length === 0) return null;
  return (
    <ul className="flex flex-col border-b border-default">
      {schemes.map((scheme) => (
        <li key={scheme.id} className="border-t border-default">
          <SiteLink
            lang={lang}
            path={`/schemes/${scheme.slug}`}
            className="group grid gap-8 rounded-sm py-24 focus-visible:focus-ring lg:grid-cols-12 lg:gap-24"
          >
            <span className="font-serif text-site-h3 text-primary transition-colors duration-site-quick ease-site group-hover:text-link lg:col-span-4">{scheme.name}</span>
            <span className="text-content-regular text-secondary lg:col-span-4">{scheme.outcome}</span>
            <span className="flex items-start justify-between gap-16 lg:col-span-4">
              <span className="flex flex-col gap-4">
                <span className="text-content-regular text-primary">{scheme.contribution.text}</span>
                <SourceStamp lang={lang} asAt={scheme.contribution.asAt} source={scheme.contribution.source} sourceLong={scheme.contribution.sourceLong} check={scheme.contribution.check} />
              </span>
              <Icon name="arrow-right" size={20} className="shrink-0 text-icon-default transition-colors duration-site-quick ease-site group-hover:text-icon-strong" />
            </span>
          </SiteLink>
        </li>
      ))}
    </ul>
  );
}
