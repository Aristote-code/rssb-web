"use client";

import * as React from "react";
import { TopicFilter } from "@/components/site/sections/topic-filter";
import { SiteLink } from "@/components/site/site-link";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { PaginationLoadMore } from "@/components/ui/pagination";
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
 * The news feed (Framer Updates, PATTERNS T10): one row per entry, newest first, no boxes: the date in the
 * stamp's mono and the topic on the left; the headline, one or two lines and the source on the right; the
 * headline links to the article or to the page that tells the whole story. A topic filter (TopicFilter)
 * and "Show older updates" (the design-system PaginationLoadMore) appear once scripts run; without them
 * every entry is listed. Empty-safe.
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
    <div className="flex flex-col gap-32">
      {ready ? (
        <TopicFilter
          label={labels.filter}
          clearAll={labels.clearAll}
          count={countText}
          menus={[
            {
              id: "topic",
              label: labels.topic,
              options,
              value: selected,
              onValueChange: (v) => {
                setSelected(v);
                setLimit(pageSize);
              },
            },
          ]}
        />
      ) : null}
      {matching.length === 0 ? (
        <p className="text-content-regular text-secondary">{labels.empty}</p>
      ) : (
        <ol className="flex flex-col border-b border-default">
          {shown.map((item) => (
            <li key={item.id} className="grid gap-12 border-t border-default py-32 md:grid-cols-12 md:gap-24">
              <div className="flex flex-wrap items-center gap-12 md:col-span-4 md:flex-col md:items-start md:gap-8 lg:col-span-3">
                <p className="font-mono text-site-stamp tabular-nums text-secondary">
                  <time>{item.date}</time>
                </p>
                <span className="flex flex-wrap gap-8">
                  {item.upcoming ? (
                    <Badge variant="primary" size="sm">
                      {labels.upcoming}
                    </Badge>
                  ) : null}
                  <Badge variant="neutral" size="sm">
                    {item.topic}
                  </Badge>
                </span>
              </div>
              <div className="flex min-w-0 flex-col gap-8 md:col-span-8 lg:col-span-9 lg:pr-64">
                <Heading className="text-highlight-medium text-primary">
                  {item.path ? (
                    <SiteLink
                      lang={lang}
                      path={item.path}
                      className="group rounded-sm underline-offset-4 transition-colors duration-site-quick ease-site hover:text-link hover:underline focus-visible:focus-ring"
                    >
                      {item.title}
                      <Icon name="arrow-right" size={16} className="ml-8 inline-block align-middle text-icon-default transition-colors duration-site-quick ease-site group-hover:text-icon-brand" />
                    </SiteLink>
                  ) : (
                    item.title
                  )}
                </Heading>
                <p className="site-reading text-content-regular text-secondary">{item.summary}</p>
                <p className="font-mono text-site-stamp text-muted">
                  {labels.source}: {item.source}
                </p>
              </div>
            </li>
          ))}
        </ol>
      )}
      {ready && matching.length > limit ? (
        <PaginationLoadMore
          shown={shown.length}
          total={matching.length}
          onLoadMore={loadMore}
          text={{
            loadMore: labels.more,
            shownOf: (s, t) => labels.shownOf.replace("{shown}", s).replace("{total}", t),
            shownAll: (t) => labels.shownAll.replace("{total}", t),
          }}
        />
      ) : null}
    </div>
  );
}
