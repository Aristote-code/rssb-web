import { CheckMark } from "@/components/site/check-mark";
import type { Resolved, Role } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type RoleGridProps = { lang: Lang; roles: Resolved<Role>[] };

/* Columns by count, so no row ends with an empty cell. */
function columns(count: number) {
  if (count === 4) return "md:grid-cols-2 lg:grid-cols-4";
  if (count === 5) return "md:grid-cols-2 lg:grid-cols-5";
  if (count === 2) return "md:grid-cols-2";
  return "md:grid-cols-2 lg:grid-cols-3";
}

/**
 * Who uses it (8 Dec 2026): tint cells in one clipped object, one per role: its name at 20, then what it
 * does in the portal as short lines at 16 in the secondary colour, spaced, no rules. An odd last cell
 * spans the row on tablets.
 */
export function RoleGrid({ lang, roles }: RoleGridProps) {
  if (roles.length === 0) return null;
  const odd = roles.length % 2 === 1;
  return (
    <ul className={cn("site-tint-grid site-r-card", columns(roles.length))}>
      {roles.map((role, i) => (
        <li key={role.id} className={cn("site-tint site-cell flex flex-col gap-16", odd && i === roles.length - 1 && "md:col-span-2 lg:col-span-1")}>
          <h3 className="site-title-md text-primary">
            {role.title} <CheckMark lang={lang} check={role.check} refId={role.ref} />
          </h3>
          <ul className="flex flex-col gap-8">
            {role.tasks.map((task) => (
              <li key={task} className="text-content-regular text-secondary">
                {task}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
