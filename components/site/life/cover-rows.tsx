import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Link } from "@/components/ui/link";
import type { MomentCover, PictogramName, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type CoverRowsProps = { lang: Lang; items: (Resolved<MomentCover> & { pictogram?: PictogramName })[] };

/**
 * What RSSB does for you at a stage of life: a ruled row per scheme (Harvey's figure rows, turned
 * human): what you get and where to read more on the left; the one figure or rule
 * that matters large in the serif, from the midpoint, with its stamp.
 */
export function CoverRows({ lang, items }: CoverRowsProps) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-col">
      {items.map((item) => (
        <li key={item.id} className="flex flex-col gap-24 border-t border-strong py-32 last:pb-0 lg:flex-row lg:gap-24">
          <div className="flex gap-16 lg:w-1/2 lg:pr-48">
            <div className="flex min-w-0 flex-col gap-8">
              <h3 className="font-serif text-site-h3 text-primary">
                {item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
              </h3>
              <p className="text-content-regular text-secondary">{item.body}</p>
              <Link asChild variant="standalone" size="md" arrow="forward" className="mt-8">
                <SiteLink lang={lang} path={item.link.path}>
                  {item.link.label}
                </SiteLink>
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-8 lg:w-1/2">
            <p className="font-serif text-site-h1 tabular-nums text-primary md:text-site-figure">{item.value}</p>
            <p className="site-measure-narrow text-content-regular text-secondary">{item.valueLabel}</p>
            <SourceStamp lang={lang} asAt={item.stamp.asAt} source={item.stamp.source} sourceLong={item.stamp.sourceLong} check={item.stamp.check} />
          </div>
        </li>
      ))}
    </ul>
  );
}
