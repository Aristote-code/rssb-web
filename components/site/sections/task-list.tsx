import { SiteLink } from "@/components/site/site-link";
import { Icon } from "@/components/ui/icon";
import type { Lang } from "@/lib/i18n";
import { isBuilt } from "@/lib/routes";
import { cn } from "@/lib/cn";

export type TaskListItem = { id: string; title: string; description: string; path: string };

type TaskListProps = {
  lang: Lang;
  items: TaskListItem[];
  /** Shown on a task whose page is not built yet ("Page coming"); its link is aria-disabled. */
  comingLabel?: string;
  /** Names the list for screen readers when no heading does. */
  label?: string;
  /** Two columns from 768 (default), or one. */
  columns?: 1 | 2;
  className?: string;
};

/**
 * Tasks as a ruled list (Framer's role box, AustralianSuper's quick links): two columns from 768, each
 * row the task in the person's words, one line under it, and an arrow. A task whose page is still to
 * come keeps its row, says so, and goes nowhere (docs/UNBUILT.md).
 */
export function TaskList({ lang, items, comingLabel, label, columns = 2, className }: TaskListProps) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className={cn("grid gap-x-24", columns === 2 && "md:grid-cols-2", className)}>
      {items.map((item) => {
        const built = isBuilt(item.path);
        return (
          <li key={item.id} className="grid border-t border-default">
            <SiteLink
              lang={lang}
              path={item.path}
              className={cn(
                "site-row group flex items-start justify-between gap-16 rounded-sm py-16 transition-colors duration-site-quick ease-site focus-visible:focus-ring",
                !built && "cursor-default",
              )}
            >
              <span className="flex min-w-0 flex-col gap-4">
                <span className={cn("text-content-accent", built ? "text-primary underline-offset-4 group-hover:text-link group-hover:underline" : "text-secondary")}>{item.title}</span>
                <span className="text-caption-regular text-secondary">{item.description}</span>
              </span>
              {built ? (
                <Icon name="arrow-right" size={20} className="mt-2 shrink-0 text-icon-default transition-colors duration-site-quick ease-site group-hover:text-icon-strong" />
              ) : comingLabel ? (
                <span className="shrink-0 pt-4 font-mono text-site-stamp text-muted">{comingLabel}</span>
              ) : null}
            </SiteLink>
          </li>
        );
      })}
    </ul>
  );
}
