"use client";

import * as React from "react";
import { TaskList, type TaskListItem } from "@/components/site/sections/task-list";
import { SiteLink } from "@/components/site/site-link";
import { FilterBar, FilterMenu, type FilterOption } from "@/components/ui/filter-bar";
import { Link } from "@/components/ui/link";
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
};

type TaskFilterProps = {
  lang: Lang;
  groups: TaskFilterGroup[];
  schemes: FilterOption[];
  labels: TaskFilterLabels;
};

/**
 * Every task, grouped by audience, with a filter by audience and by scheme (the design-system
 * FilterBar: two filter menus, the filters that are on as removable Tags, Clear all). The groups are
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
  const nameOf = (options: FilterOption[], value: string) => options.find((o) => o.value === value)?.label ?? value;

  return (
    <div className="flex flex-col gap-40">
      {ready ? (
        <div className="flex flex-col gap-12">
          <FilterBar
            label={labels.filter}
            text={{ clearAll: labels.clearAll }}
            onClearAll={() => {
              setAudiences([]);
              setSchemeIds([]);
            }}
            activeFilters={[
              ...audiences.map((v) => ({ key: `audience:${v}`, label: `${labels.audience}: ${nameOf(audienceOptions, v)}`, onRemove: () => setAudiences((a) => a.filter((x) => x !== v)) })),
              ...schemeIds.map((v) => ({ key: `scheme:${v}`, label: `${labels.scheme}: ${nameOf(schemes, v)}`, onRemove: () => setSchemeIds((a) => a.filter((x) => x !== v)) })),
            ]}
          >
            <FilterMenu label={labels.audience} options={audienceOptions} value={audiences} onValueChange={setAudiences} />
            <FilterMenu label={labels.scheme} options={schemes} value={schemeIds} onValueChange={setSchemeIds} />
          </FilterBar>
          <p aria-live="polite" className="font-mono text-site-stamp text-muted">
            {countText}
          </p>
        </div>
      ) : null}
      {shown.length === 0 ? <p className="text-content-regular text-secondary">{labels.empty}</p> : null}
      {shown.map((group) => (
        <section key={group.id} id={group.id} aria-labelledby={`tasks-${group.id}`} className="flex flex-col gap-16 lg:flex-row lg:gap-24">
          <div className="flex flex-col gap-8 lg:w-3/12 lg:pr-24">
            <h3 id={`tasks-${group.id}`} className="font-serif text-site-h3 text-primary">
              {group.heading}
            </h3>
            {group.hub ? (
              <Link asChild variant="standalone" size="sm" arrow="forward">
                <SiteLink lang={lang} path={group.hub.path}>
                  {group.hub.label}
                </SiteLink>
              </Link>
            ) : null}
          </div>
          <TaskList lang={lang} items={group.items} comingLabel={labels.coming} className="min-w-0 flex-1 lg:border-b lg:border-default" />
        </section>
      ))}
    </div>
  );
}
