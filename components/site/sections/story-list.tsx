"use client";

import * as React from "react";
import { SiteLink } from "@/components/site/site-link";
import { Badge } from "@/components/ui/badge";
import { FilterBar, FilterMenu, type FilterOption } from "@/components/ui/filter-bar";
import { Icon } from "@/components/ui/icon";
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
 * Framer's ruled story list ("How teams win", PATTERNS §5.2): one rounded box, a row per story with the
 * outcome as the row's text (not the name), who it is about, the scheme as a tag, the date in the mono
 * and "Read story". The whole row is the link. A filter by scheme (FilterBar, keyboard-operable) appears
 * once scripts run; without them every story is listed. Empty-safe.
 */
export function StoryList({ lang, items, topics, labels, filter = true }: StoryListProps) {
  const [ready, setReady] = React.useState(false);
  const [selected, setSelected] = React.useState<string[]>([]);
  React.useEffect(() => setReady(true), []);
  if (items.length === 0) return null;

  const options = topics.filter((t) => items.some((i) => i.topicId === t.value));
  const shown = items.filter((i) => selected.length === 0 || selected.includes(i.topicId));
  const countText = shown.length === 1 ? labels.countOne : labels.countOther.replace("{count}", String(shown.length));
  const nameOf = (value: string) => options.find((o) => o.value === value)?.label ?? value;

  return (
    <div className="flex flex-col gap-24">
      {filter && ready ? (
        <div className="flex flex-col gap-12">
          <FilterBar
            label={labels.filter}
            text={{ clearAll: labels.clearAll }}
            onClearAll={() => setSelected([])}
            activeFilters={selected.map((v) => ({ key: v, label: `${labels.topic}: ${nameOf(v)}`, onRemove: () => setSelected((a) => a.filter((x) => x !== v)) }))}
          >
            <FilterMenu label={labels.topic} options={options} value={selected} onValueChange={setSelected} />
          </FilterBar>
          <p aria-live="polite" className="font-mono text-site-stamp text-muted">
            {countText}
          </p>
        </div>
      ) : null}
      {shown.length === 0 ? (
        <p className="text-content-regular text-secondary">{labels.empty}</p>
      ) : (
        <ul className="site-card flex flex-col divide-y divide-default overflow-hidden rounded-xl border border-default bg-surface">
          {shown.map((item) => (
            <li key={item.id}>
              <SiteLink
                lang={lang}
                path={item.path}
                className="site-row group grid gap-16 p-24 transition-colors duration-site-quick ease-site hover:bg-subtle focus-visible:focus-ring md:grid-cols-12 md:items-center md:gap-24 md:px-32"
              >
                <span className="text-content-accent text-primary md:col-span-5">{item.outcome}</span>
                <span className="flex flex-col md:col-span-3">
                  <span className="text-caption-medium text-primary">{item.who}</span>
                  {item.role ? <span className="text-caption-regular text-secondary">{item.role}</span> : null}
                </span>
                <span className="flex flex-wrap items-center gap-12 md:col-span-4 md:justify-end">
                  <Badge variant="neutral" size="sm">
                    {item.topic}
                  </Badge>
                  <span className="font-mono text-site-stamp tabular-nums text-muted">{item.date}</span>
                  <span className="inline-flex items-center gap-4 text-caption-medium text-link">
                    {labels.read}
                    <Icon name="arrow-right" size={16} className="transition-colors duration-site-quick ease-site" />
                  </span>
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
