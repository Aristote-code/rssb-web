import { CardName } from "@/components/site/blocks/arrow";
import { SiteLink } from "@/components/site/site-link";
import type { Lang } from "@/lib/i18n";
import { isBuilt } from "@/lib/routes";
import { cn } from "@/lib/cn";

export type TaskListItem = { id: string; title: string; description: string; path: string };

type TaskListProps = {
  lang: Lang;
  items: TaskListItem[];
  /** Shown on a task whose page is not built yet ("Page coming"); its link is aria-disabled. */
  comingLabel?: string;
  /**
   * When set, tasks with a built page come first and the rest follow as a quiet list of names under
   * this one line, instead of repeating comingLabel on every row (the audience hubs).
   */
  pendingLabel?: string;
  /** Names the list for screen readers when no heading does. */
  label?: string;
  /** Two columns from 768 (default), or one. */
  columns?: 1 | 2;
  className?: string;
};

/**
 * Tasks (8 Dec 2026): tint cells in one clipped radius-24 object, 2px apart, two columns from 768;
 * each cell one link, the task in the person's words with its arrow and one line under it. A task whose
 * page is still to come keeps its cell, says so, and goes nowhere (docs/UNBUILT.md); with pendingLabel
 * those tasks follow, after the live ones, as one quieter, denser tint block under that one line. An odd
 * last cell spans the row, so two columns never leave a hole.
 */
export function TaskList({ lang, items, comingLabel, pendingLabel, label, columns = 2, className }: TaskListProps) {
  if (items.length === 0) return null;
  if (pendingLabel) {
    const built = items.filter((item) => isBuilt(item.path));
    const pending = items.filter((item) => !isBuilt(item.path));
    if (pending.length > 0) {
      return (
        <div className="flex flex-col gap-40">
          {built.length > 0 ? <TaskList lang={lang} items={built} label={label} columns={columns} className={className} /> : null}
          <div className="flex flex-col gap-12">
            <p className="text-caption-regular text-secondary">{pendingLabel}</p>
            <ul className="site-tint site-r-card site-cell grid gap-x-24 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
              {pending.map((item) => (
                <li key={item.id} className="flex flex-col gap-4">
                  <span className="text-content-regular text-primary">{item.title}</span>
                  <span className="text-caption-regular text-secondary">{item.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      );
    }
  }
  return (
    <ul aria-label={label} className={cn("site-tint-grid site-r-card", columns === 2 && "site-fill-row md:grid-cols-2", className)}>
      {items.map((item) => {
        const built = isBuilt(item.path);
        return (
          <li key={item.id} className="flex">
            <SiteLink
              lang={lang}
              path={item.path}
              className={cn("site-tint site-row-cell site-focus-inset group flex w-full items-start justify-between gap-16", !built && "cursor-default")}
            >
              <span className="flex min-w-0 flex-col gap-4">
                <span className={cn("text-content-accent", built ? "text-primary" : "text-secondary")}>{built ? <CardName>{item.title}</CardName> : item.title}</span>
                <span className="text-content-regular text-secondary">{item.description}</span>
              </span>
              {!built && comingLabel ? <span className="shrink-0 pt-4 text-caption-regular text-secondary">{comingLabel}</span> : null}
            </SiteLink>
          </li>
        );
      })}
    </ul>
  );
}
