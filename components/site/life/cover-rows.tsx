import { CheckMark } from "@/components/site/check-mark";
import { CardName } from "@/components/site/blocks/arrow";
import { SiteLink } from "@/components/site/site-link";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import type { MomentCover, PictogramName, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type CoverRowsProps = { lang: Lang; items: (Resolved<MomentCover> & { pictogram?: PictogramName })[] };

/**
 * What RSSB does for you at a stage of life (8 Dec 2026): one object per scheme, a tint panel with what
 * you get (the whole object is the link to read more: no button inside it), and beside it from 1024 an ink card with the one figure or rule that
 * matters, large and white, with its quiet stamp.
 */
export function CoverRows({ lang, items }: CoverRowsProps) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-col gap-8">
      {items.map((item) => (
        <li key={item.id} className="site-r-card group relative grid overflow-hidden lg:grid-cols-2">
          <div className="site-tint flex gap-16 p-24 md:p-40">
            <div className="flex min-w-0 flex-col gap-8">
              <h3 className="text-site-h3 text-primary">
                <SiteLink lang={lang} path={item.link.path} className="site-stretch rounded-sm">
                  <CardName>{item.title}</CardName>
                  <span className="sr-only"> · {item.link.label}</span>
                </SiteLink>{" "}
                <CheckMark lang={lang} check={item.check} refId={item.ref} />
              </h3>
              <p className="text-content-regular text-secondary">{item.body}</p>
            </div>
          </div>
          <div className="site-ink flex flex-col justify-end gap-8 p-24 md:p-40">
            <p className={item.value.length > 10 ? "site-card-value site-card-value-long site-on-dark" : "site-card-value site-on-dark"}>{item.value}</p>
            <p className="site-measure-narrow text-content-regular site-on-dark-soft">{item.valueLabel}</p>
            <QuietStamp lang={lang} asAt={item.stamp.asAt} source={item.stamp.source} sourceLong={item.stamp.sourceLong} check={item.stamp.check} />
          </div>
        </li>
      ))}
    </ul>
  );
}
