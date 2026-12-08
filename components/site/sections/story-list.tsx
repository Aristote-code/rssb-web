"use client";

import * as React from "react";
import { CardName } from "@/components/site/blocks/arrow";
import Image from "next/image";
import { ChipFilter } from "@/components/site/blocks/chip-filter";
import { PictureCard } from "@/components/site/blocks/picture-card";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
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
  /** cards: the story's film poster or photo (a picture card). */
  image?: { src: string; position?: string };
  /** cards without a picture: the company's logo and the story's lead figure, on ink. */
  logo?: { src: string; width: number; height: number };
  figure?: { value: string; label: string; asAt: string; source: string; sourceLong?: string; check?: boolean };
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
  /** rows (default, Framer S15) or cards (S29): picture cards where the story has a picture, ink with its number where not. */
  variant?: "rows" | "cards";
};

function StoryCard({ lang, item }: { lang: Lang; item: StoryListItem }) {
  if (item.image) {
    return (
      <PictureCard
        lang={lang}
        path={item.path}
        image={{ src: item.image.src }}
        position={item.image.position ?? "0% 25%"}
        sizes="(min-width: 1248px) 616px, (min-width: 768px) 50vw, 100vw"
        className="site-story-card h-full gap-8"
      >
        <span className="text-caption-regular site-on-dark-faint">
          {item.topic} · {item.date}
        </span>
        <span className="site-measure-narrow site-title-md site-on-dark">
          <CardName>{item.outcome}</CardName>
        </span>
        <span className="text-caption-regular site-on-dark-soft">
          {item.who}
          {item.role ? ` · ${item.role}` : null}
        </span>
      </PictureCard>
    );
  }
  return (
    <SiteLink lang={lang} path={item.path} className="site-ink site-story-card site-r-card group flex h-full flex-col justify-between gap-24 p-24 focus-visible:focus-ring lg:p-32">
      <span className="flex items-center gap-12">
        {item.logo ? (
          <span className="flex h-40 w-40 items-center justify-center overflow-hidden rounded-md bg-surface p-2">
            <Image src={item.logo.src} alt="" width={item.logo.width} height={item.logo.height} className="h-full w-auto object-contain" />
          </span>
        ) : null}
        <span className="text-caption-regular site-on-dark-soft">
          {item.topic} · {item.date}
        </span>
      </span>
      <span className="flex flex-col gap-8">
        {item.figure ? (
          <>
            <span className="site-card-value site-on-dark">{item.figure.value}</span>
            <span className="site-measure-narrow text-content-regular site-on-dark-soft">{item.figure.label}</span>
            <QuietStamp lang={lang} asAt={item.figure.asAt} source={item.figure.source} sourceLong={item.figure.sourceLong} check={item.figure.check} />
          </>
        ) : null}
        <span className="site-measure-narrow pt-8 site-title-md site-on-dark">
          <CardName>{item.outcome}</CardName>
        </span>
        <span className="text-caption-regular site-on-dark-soft">
          {item.who}
          {item.role ? ` · ${item.role}` : null}
        </span>
      </span>
    </SiteLink>
  );
}

/**
 * The story list (8 Dec 2026): tint rows in one clipped radius-24 object, 2px apart, a row per story
 * and each row one link: the outcome as the row's title with its arrow (not the name), who it is about
 * under it, and the scheme and date on the right. A filter by scheme as quiet chips (keyboard-operable
 * toggles) appears once scripts run; without them every story is listed. Empty-safe. The cards
 * variant (rollout C, Framer S29) shows the same stories as picture cards, or ink with the lead figure.
 */
export function StoryList({ lang, items, topics, labels, filter = true, variant = "rows" }: StoryListProps) {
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
      ) : variant === "cards" ? (
        <ul data-rise className="grid gap-8 md:grid-cols-2">
          {shown.map((item) => (
            <li key={item.id}>
              <StoryCard lang={lang} item={item} />
            </li>
          ))}
        </ul>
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
                  <span className="site-title-sm text-primary">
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
