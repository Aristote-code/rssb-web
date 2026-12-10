import { CardName } from "@/components/site/blocks/arrow";
import { SiteLink } from "@/components/site/site-link";
import { Icon } from "@/components/ui/icon";
import type { Lang } from "@/lib/i18n";
import { isBuilt } from "@/lib/routes";
import { taskIcon } from "@/lib/task-icons";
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
  /**
   * compact: Framer's compact list (S26, section map › "Compact list"): cells about 64 tall, three across
   * from 1024, each a 20px line icon and the task's name at 16 with its arrow; the whole cell the link.
   * The one-line descriptions are left to the task's own page.
   */
  variant?: "rows" | "compact";
  className?: string;
};

/**
 * Tasks (8 Dec 2026): tint cells in one clipped radius-24 object, 2px apart, two columns from 768;
 * each cell one link, the task in the person's words with its arrow and one line under it. A task whose
 * page is still to come keeps its cell, says so, and goes nowhere (docs/UNBUILT.md); with pendingLabel
 * those tasks follow, after the live ones, as one quieter, denser tint block under that one line. An odd
 * last cell spans the row, so two columns never leave a hole.
 */
export function TaskList({ lang, items, comingLabel, pendingLabel, label, columns = 2, className, variant = "rows" }: TaskListProps) {
  if (items.length === 0) return null;
  if (variant === "compact") return <CompactTasks lang={lang} items={items} pendingLabel={pendingLabel} label={label} className={className} />;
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

/* S26: each task a 64-tall tint cell with its line icon; tasks with no page yet follow under one quiet
   line as a plain list on the page (no cells, so they do not read as links), names in the secondary colour. */
function CompactTasks({ lang, items, pendingLabel, label, className }: Pick<TaskListProps, "lang" | "items" | "pendingLabel" | "label" | "className">) {
  const built = items.filter((item) => isBuilt(item.path));
  const pending = items.filter((item) => !isBuilt(item.path));
  const grid = "site-tint-grid site-r-card md:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={cn("flex flex-col gap-40", className)}>
      {built.length > 0 ? (
        <ul aria-label={label} data-rise className={grid}>
          {built.map((item) => {
            const icon = taskIcon(item.path);
            return (
              <li key={item.id} className="flex">
                <SiteLink lang={lang} path={item.path} className="site-tint site-compact-cell site-focus-inset group flex w-full items-center gap-12">
                  {icon ? <Icon name={icon} size={20} className="shrink-0 text-secondary" /> : null}
                  <span className="text-content-accent text-primary">
                    <CardName>{item.title}</CardName>
                  </span>
                </SiteLink>
              </li>
            );
          })}
        </ul>
      ) : null}
      {pending.length > 0 ? (
        <div className="flex flex-col gap-12">
          {pendingLabel ? <p className="text-content-regular text-secondary">{pendingLabel}</p> : null}
          <ul className="grid gap-x-24 md:grid-cols-2 lg:grid-cols-3">
            {pending.map((item) => {
              const icon = taskIcon(item.path);
              return (
                <li key={item.id} className="flex w-full items-center gap-12 px-24 py-12">
                  {icon ? <Icon name={icon} size={20} className="shrink-0 text-secondary" /> : null}
                  <span className="text-content-regular text-secondary">{item.title}</span>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
