import * as React from "react";
import { SiteLink } from "@/components/site/site-link";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export type MediaCardItem = {
  id: string;
  /** The still (16:9): an image or a video poster. Leave it out for a list row. */
  media?: React.ReactNode;
  /** Muted line: topic · date. */
  meta?: React.ReactNode;
  title: string;
  /** Where the title links. */
  path?: string;
  /** One line under the title. */
  line?: string;
  /** Anything stamped that belongs to the item (a figure with its source stamp, who it is). */
  extra?: React.ReactNode;
};

type MediaCardGridProps = {
  lang: Lang;
  items: MediaCardItem[];
  /** cards: two columns of stills from 768 (one on phones). rows: hairline rows, the meta in a column on the left. */
  layout?: "cards" | "rows";
  /** The small section label on the left (replaces an H2 on resource pages) and its "All … →" on the right. */
  label?: string;
  labelId?: string;
  action?: React.ReactNode;
  className?: string;
};

function Title({ lang, item }: { lang: Lang; item: MediaCardItem }) {
  return (
    <h3 id={`card-${item.id}`} className="text-highlight-medium text-primary">
      {item.path ? (
        <SiteLink
          lang={lang}
          path={item.path}
          className="rounded-sm underline-offset-4 transition-colors duration-site-quick ease-site hover:text-link hover:underline focus-visible:focus-ring"
        >
          {item.title}
        </SiteLink>
      ) : (
        item.title
      )}
    </h3>
  );
}

/**
 * K10 media card grid (FRAMER-STUDY §4): a still with the card radius on the image only, then a muted
 * meta line and the title, in two columns; or, for items with no still (news), hairline rows with the
 * date and topic on the left. An optional small label and its "All …" link head it on one line.
 */
export function MediaCardGrid({ lang, items, layout = "cards", label, labelId, action, className }: MediaCardGridProps) {
  return (
    <div className={cn("flex flex-col gap-24", className)}>
      {label ? (
        <div className="flex flex-wrap items-baseline justify-between gap-16">
          <h3 id={labelId} className="text-highlight-medium text-primary">
            {label}
          </h3>
          {action}
        </div>
      ) : null}
      {layout === "cards" ? (
        <ul aria-labelledby={labelId} className="grid gap-x-24 gap-y-40 md:grid-cols-2">
          {items.map((item) => (
            <li key={item.id}>
              <article aria-labelledby={`card-${item.id}`} className="flex flex-col gap-16">
                {item.media ? <div className="relative aspect-video overflow-hidden rounded-xl">{item.media}</div> : null}
                <div className="flex flex-col gap-8">
                  {item.meta ? <div className="text-caption-regular text-muted">{item.meta}</div> : null}
                  <Title lang={lang} item={item} />
                  {item.line ? <p className="text-content-regular text-secondary">{item.line}</p> : null}
                  {item.extra}
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <ul aria-labelledby={labelId} className="flex flex-col border-b border-default">
          {items.map((item) => (
            <li key={item.id} className="flex flex-col gap-8 border-t border-default py-24 md:flex-row md:gap-24">
              {item.meta ? <div className="site-row-meta shrink-0 text-caption-regular text-muted">{item.meta}</div> : null}
              <div className="flex min-w-0 flex-1 flex-col gap-8">
                <Title lang={lang} item={item} />
                {item.line ? <p className="site-measure text-content-regular text-secondary">{item.line}</p> : null}
                {item.extra}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
