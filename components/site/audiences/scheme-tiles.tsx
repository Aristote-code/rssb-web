import { Pictogram } from "@/components/site/pictogram";
import { Reveal } from "@/components/site/reveal";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Icon } from "@/components/ui/icon";
import type { Resolved, Scheme } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type SchemeTilesProps = { lang: Lang; schemes: Resolved<Scheme>[] };

/**
 * The schemes that cover one audience: a card each with its pictogram tile, its name, what you get,
 * and what it costs with the stamp. Two across, or four from 1024 when there are four.
 */
export function SchemeTiles({ lang, schemes }: SchemeTilesProps) {
  if (schemes.length === 0) return null;
  return (
    <Reveal as="ul" className={cn("grid gap-24 md:grid-cols-2", schemes.length === 4 && "lg:grid-cols-4", schemes.length === 3 && "lg:grid-cols-3")}>
      {schemes.map((scheme) => (
        <li key={scheme.id} className="grid">
          <SiteLink
            lang={lang}
            path={`/schemes/${scheme.slug}`}
            className="site-card group flex flex-col gap-24 rounded-xl border border-default bg-surface p-24 transition-colors duration-site-quick ease-site hover:border-strong focus-visible:focus-ring"
          >
            <span className="flex items-start justify-between gap-16">
              <Pictogram name={scheme.pictogram} size={64} />
              <Icon name="arrow-right" size={24} className="text-icon-default transition-colors duration-site-quick ease-site group-hover:text-icon-strong" />
            </span>
            <span className="flex flex-col gap-8">
              <span className="font-serif text-site-h3 text-primary">{scheme.name}</span>
              <span className="text-content-regular text-secondary">{scheme.outcome}</span>
            </span>
            <span className="mt-auto flex flex-col gap-4 border-t border-default pt-16">
              <span className="text-caption-medium text-primary">{scheme.contribution.text}</span>
              <SourceStamp lang={lang} asAt={scheme.contribution.asAt} source={scheme.contribution.source} sourceLong={scheme.contribution.sourceLong} check={scheme.contribution.check} />
            </span>
          </SiteLink>
        </li>
      ))}
    </Reveal>
  );
}
