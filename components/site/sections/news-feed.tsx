"use client";

import * as React from "react";
import { CardName } from "@/components/site/blocks/arrow";
import { ChipFilter } from "@/components/site/blocks/chip-filter";
import { SiteLink } from "@/components/site/site-link";
import { getDictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";

export type NewsFeedItem = {
  id: string;
  title: string;
  summary: string;
  date: string;
  source: string;
  topicId: string;
  topic: string;
  upcoming?: boolean;
  /** Where the entry leads: its article, or the page that tells the whole story. */
  path?: string;
  /** True when the path is the entry's own article. */
  article?: boolean;
};

export type NewsFeedLabels = {
  filter: string;
  topic: string;
  countOne: string;
  countOther: string;
  clearAll: string;
  empty: string;
  more: string;
  shownOf: string;
  shownAll: string;
  read: string;
  upcoming: string;
  source: string;
};

type NewsFeedProps = {
  lang: Lang;
  items: NewsFeedItem[];
  topics: { value: string; label: string }[];
  labels: NewsFeedLabels;
  /** Entries shown before "Show older updates" (with scripts; without them every entry is listed). */
  pageSize?: number;
  /** The headlines' level by the page outline: 2 straight under the page title, 3 (default) under a section heading. */
  headingLevel?: 2 | 3;
};

/**
 * The news feed (8 Dec 2026): tint rows in one clipped radius-24 object, 2px apart, newest first. Each
 * row is one link (to the article or to the page that tells the whole story): the headline with its
 * arrow, one or two lines, the topic and source on a meta line, and the date on the right. A topic
 * filter as quiet chips and "Show older updates" (one quiet button, centred under the rows, with the count announced) appear once
 * scripts run; without them every entry is listed. Empty-safe.
 */
export function NewsFeed({ lang, items, topics, labels, pageSize = 12, headingLevel = 3 }: NewsFeedProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const [ready, setReady] = React.useState(false);
  const [selected, setSelected] = React.useState<string[]>([]);
  const [limit, setLimit] = React.useState(pageSize);
  React.useEffect(() => setReady(true), []);
  if (items.length === 0) return null;

  const options = topics.filter((t) => items.some((i) => i.topicId === t.value));
  const matching = items.filter((i) => selected.length === 0 || selected.includes(i.topicId));
  const shown = ready ? matching.slice(0, limit) : matching;
  const countText = matching.length === 1 ? labels.countOne : labels.countOther.replace("{count}", String(matching.length));

  // Focus stays on the Button (design-system rule); the new count is announced.
  const loadMore = () => setLimit((l) => l + pageSize);

  return (
    <div className="flex flex-col gap-24">
      {ready && options.length > 1 ? (
        <div className="flex flex-col gap-12">
          <ChipFilter
            label={labels.filter}
            allLabel={getDictionary(lang).filterAll}
            options={options}
            value={selected}
            onValueChange={(v) => {
              setSelected(v);
              setLimit(pageSize);
            }}
          />
          <p aria-live="polite" className="text-caption-regular text-secondary">
            {countText}
          </p>
        </div>
      ) : null}
      {matching.length === 0 ? (
        <p className="text-content-regular text-secondary">{labels.empty}</p>
      ) : (
        <ol className="site-tint-grid site-r-card">
          {shown.map((item) => {
            const inner = (
              <>
                <span className="text-caption-regular tabular-nums text-secondary md:col-span-2 md:pt-4">
                  <time>{item.date}</time>
                </span>
                <span className="flex min-w-0 flex-col gap-8 md:col-span-10">
                  <Heading className="site-title-md text-primary">{item.path ? <CardName>{item.title}</CardName> : item.title}</Heading>
                  <span className="site-reading site-clamp-2 text-content-regular text-secondary">{item.summary}</span>
                  <span className="text-caption-regular text-secondary">
                    {item.upcoming ? `${labels.upcoming} · ` : null}
                    {item.topic} · {labels.source}: {item.source}
                  </span>
                </span>
              </>
            );
            const row = "site-tint site-row-cell grid w-full gap-12 md:grid-cols-12 md:gap-24";
            return (
              <li key={item.id} className="flex">
                {item.path ? (
                  <SiteLink lang={lang} path={item.path} className={`${row} site-focus-inset group`}>
                    {inner}
                  </SiteLink>
                ) : (
                  <div className={row}>{inner}</div>
                )}
              </li>
            );
          })}
        </ol>
      )}
      {ready && matching.length > pageSize ? (
        <div className="flex flex-col items-center gap-12 pt-16">
          <p aria-live="polite" className="text-caption-regular text-secondary">
            {matching.length > limit
              ? labels.shownOf.replace("{shown}", String(shown.length)).replace("{total}", String(matching.length))
              : labels.shownAll.replace("{total}", String(matching.length))}
          </p>
          {matching.length > limit ? (
            <button type="button" onClick={loadMore} className="site-quiet-button text-content-regular focus-visible:focus-ring">
              {labels.more}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
