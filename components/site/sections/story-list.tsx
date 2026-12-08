"use client";

import * as React from "react";
import { CardName } from "@/components/site/blocks/arrow";
import { ChipFilter } from "@/components/site/blocks/chip-filter";
import { SiteLink } from "@/components/site/site-link";
import type { FilterOption } from "@/components/ui/filter-bar";
import { getDictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";

export type StoryListItem = {
  id: string;
  /** The outcome, in one sentence: the row's text and link. */
  outcome: string;
  who: string;
  role?: string;
  topic: string;
  topicId: string;
  date: string;
  path: string;
};

export type StoryListLabels = {
  filter: string;
  topic: string;
  countOne: string;
  countOther: string;
  clearAll: string;
  empty: string;
  read: string;
};

type StoryListProps = {
  lang: Lang;
  items: StoryListItem[];
  topics: FilterOption[];
  labels: StoryListLabels;
  /** Hide the filter (a short list on another page). */
  filter?: boolean;
};

/**
 * The story list (8 Dec 2026): tint rows in one clipped radius-24 object, 2px apart, a row per story
 * and each row one link: the outcome as the row's title with its arrow (not the name), who it is about
 * under it, and the scheme and date on the right. A filter by scheme as quiet chips (keyboard-operable
 * toggles) appears once scripts run; without them every story is listed. Empty-safe.
 */
export function StoryList({ lang, items, topics, labels, filter = true }: StoryListProps) {
  const [ready, setReady] = React.useState(false);
  const [selected, setSelected] = React.useState<string[]>([]);
  React.useEffect(() => setReady(true), []);
  if (items.length === 0) return null;

  const options = topics.filter((t) => items.some((i) => i.topicId === t.value));
  const shown = items.filter((i) => selected.length === 0 || selected.includes(i.topicId));
  const countText = shown.length === 1 ? labels.countOne : labels.countOther.replace("{count}", String(shown.length));

  return (
    <div className="flex flex-col gap-24">
      {filter && ready && options.length > 1 ? (
        <div className="flex flex-col gap-12">
          <ChipFilter label={labels.filter} allLabel={getDictionary(lang).filterAll} options={options} value={selected} onValueChange={setSelected} />
          <p aria-live="polite" className="text-caption-regular text-secondary">
            {countText}
          </p>
        </div>
      ) : null}
      {shown.length === 0 ? (
        <p className="text-content-regular text-secondary">{labels.empty}</p>
      ) : (
        <ul className="site-tint-grid site-r-card">
          {shown.map((item) => (
            <li key={item.id} className="flex">
              <SiteLink
                lang={lang}
                path={item.path}
                className="site-tint site-row-cell site-focus-inset group grid w-full gap-12 md:grid-cols-12 md:items-center md:gap-24"
              >
                <span className="flex min-w-0 flex-col gap-4 md:col-span-8">
                  <span className="text-content-accent text-primary">
                    <CardName>{item.outcome}</CardName>
                  </span>
                  <span className="text-caption-regular text-secondary">
                    {item.who}
                    {item.role ? ` · ${item.role}` : null}
                  </span>
                </span>
                <span className="flex flex-wrap items-center gap-12 text-caption-regular text-secondary md:col-span-4 md:justify-end">
                  <span>{item.topic}</span>
                  <span className="tabular-nums">{item.date}</span>
                  <span className="sr-only">{labels.read}</span>
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
