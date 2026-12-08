import { CheckMark } from "@/components/site/check-mark";
import { CardName } from "@/components/site/blocks/arrow";
import { SiteLink } from "@/components/site/site-link";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import type { MomentCover, PictogramName, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type CoverRowsProps = { lang: Lang; items: (Resolved<MomentCover> & { pictogram?: PictogramName })[] };

/**
 * What RSSB does for you at a stage of life (rollout E, 8 Dec 2026; Framer's S21 feature cards, section
 * map): one card per scheme, two or three across from 1024, each one link. The card's visual is an ink
 * well with the one figure or rule that matters, large and white, what it measures and its quiet stamp;
 * under the well, the scheme's name "Name →" at 18 and what you get at 18 in the secondary colour.
 */
export function CoverRows({ lang, items }: CoverRowsProps) {
  if (items.length === 0) return null;
  return (
    <ul data-rise className={cn("grid gap-8", items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3")}>
      {items.map((item, i) => (
        <li key={item.id} className={cn("flex", items.length === 3 && i === 2 && "md:col-span-2 lg:col-span-1")}>
          <article className="site-tint site-r-card group relative flex w-full flex-col p-8">
            <div className="site-ink site-cover-well site-r-media flex flex-col justify-end gap-8 p-24 md:p-32">
              <p className={item.value.length > 10 ? "site-card-value site-card-value-long site-on-dark" : "site-card-value site-on-dark"}>{item.value}</p>
              <p className="site-measure-narrow text-content-regular site-on-dark-soft">{item.valueLabel}</p>
              <QuietStamp lang={lang} asAt={item.stamp.asAt} source={item.stamp.source} sourceLong={item.stamp.sourceLong} check={item.stamp.check} />
            </div>
            <div className="flex flex-col gap-8 px-16 pb-16 pt-24 md:px-24 md:pb-24">
              <h3 className="site-title-sm text-primary">
                <SiteLink lang={lang} path={item.link.path} className="site-stretch rounded-sm">
                  <CardName>{item.title}</CardName>
                  <span className="sr-only"> · {item.link.label}</span>
                </SiteLink>{" "}
                <CheckMark lang={lang} check={item.check} refId={item.ref} />
              </h3>
              <p className="text-site-lead text-secondary">{item.body}</p>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
