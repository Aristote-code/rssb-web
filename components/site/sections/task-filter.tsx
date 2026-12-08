"use client";

import * as React from "react";
import { TaskList, type TaskListItem } from "@/components/site/sections/task-list";
import { ChipFilter } from "@/components/site/blocks/chip-filter";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import type { FilterOption } from "@/components/ui/filter-bar";
import { getDictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";

export type TaskFilterItem = TaskListItem & { schemeIds: string[] };

export type TaskFilterGroup = {
  /** The audience id, used as the group's anchor and the audience filter's value. */
  id: string;
  heading: string;
  /** The audience's hub. */
  hub?: { label: string; path: string };
  items: TaskFilterItem[];
};

export type TaskFilterLabels = {
  filter: string;
  audience: string;
  scheme: string;
  /** "1 task". */
  countOne: string;
  /** "{count} tasks". */
  countOther: string;
  clearAll: string;
  empty: string;
  coming: string;
  /** Over the tasks with no page yet: "Not yet online here". */
  pending?: string;
};

type TaskFilterProps = {
  lang: Lang;
  groups: TaskFilterGroup[];
  schemes: FilterOption[];
  labels: TaskFilterLabels;
};

/**
 * Every task, grouped by audience, with a filter by audience and by scheme (8 Dec 2026: two rows of
 * quiet chips, each with "All", selected in ink). The groups are
 * rendered on the server as a plain list, so without scripts every task is there; the filters appear
 * once the page can run them, and the number of tasks shown is announced as it changes.
 */
export function TaskFilter({ lang, groups, schemes, labels }: TaskFilterProps) {
  const [ready, setReady] = React.useState(false);
  const [audiences, setAudiences] = React.useState<string[]>([]);
  const [schemeIds, setSchemeIds] = React.useState<string[]>([]);
  React.useEffect(() => setReady(true), []);

  const audienceOptions: FilterOption[] = groups.map((g) => ({ value: g.id, label: g.heading }));
  const shown = groups
    .filter((g) => audiences.length === 0 || audiences.includes(g.id))
    .map((g) => ({ ...g, items: g.items.filter((t) => schemeIds.length === 0 || t.schemeIds.some((s) => schemeIds.includes(s))) }))
    .filter((g) => g.items.length > 0);
  const count = shown.reduce((n, g) => n + g.items.length, 0);
  const countText = count === 1 ? labels.countOne : labels.countOther.replace("{count}", String(count));

  return (
    <div className="flex flex-col gap-64">
      {ready ? (
        <div className="flex flex-col gap-12">
          <ChipFilter label={`${labels.filter}: ${labels.audience}`} allLabel={getDictionary(lang).filterAll} options={audienceOptions} value={audiences} onValueChange={setAudiences} />
          <ChipFilter label={`${labels.filter}: ${labels.scheme}`} allLabel={getDictionary(lang).filterAll} options={schemes} value={schemeIds} onValueChange={setSchemeIds} />
          <p aria-live="polite" className="text-caption-regular text-secondary">
            {countText}
          </p>
        </div>
      ) : null}
      {shown.length === 0 ? <p className="text-content-regular text-secondary">{labels.empty}</p> : null}
      {shown.map((group) => (
        <section key={group.id} id={group.id} aria-labelledby={`tasks-${group.id}`} className="flex flex-col gap-24">
          <div className="flex flex-col gap-16 md:flex-row md:items-center md:justify-between md:gap-24">
            <h3 id={`tasks-${group.id}`} className="text-site-h3 text-primary">
              {group.heading}
            </h3>
            {group.hub ? (
              <div className="flex shrink-0">
                <QuietLink lang={lang} path={group.hub.path}>
                  {group.hub.label}
                </QuietLink>
              </div>
            ) : null}
          </div>
          <TaskList lang={lang} items={group.items} comingLabel={labels.coming} pendingLabel={labels.pending} variant="compact" />
        </section>
      ))}
    </div>
  );
}
