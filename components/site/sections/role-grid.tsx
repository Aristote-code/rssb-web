import { CheckMark } from "@/components/site/check-mark";
import { Reveal } from "@/components/site/reveal";
import { Icon, type IconName } from "@/components/ui/icon";
import type { Resolved, Role } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type RoleGridProps = { lang: Lang; roles: Resolved<Role>[] };

/* Columns by count, so no row ends with an empty cell: four across (two on tablets), three across for
   six or nine, five across for five; two on tablets, one on phones. */
function columns(count: number) {
  if (count === 4) return "md:grid-cols-2 lg:grid-cols-4";
  if (count === 5) return "md:grid-cols-2 lg:grid-cols-5";
  if (count === 2) return "md:grid-cols-2";
  return "md:grid-cols-2 lg:grid-cols-3";
}

/**
 * Who uses it (PATTERNS T5 §5): a ruled grid, one column per role, its icon in the brand role, its
 * name in the serif, then what it does in the portal as a short ruled list. An odd last cell spans
 * both columns on tablets.
 */
export function RoleGrid({ lang, roles }: RoleGridProps) {
  if (roles.length === 0) return null;
  const odd = roles.length % 2 === 1;
  return (
    <Reveal as="ul" className={cn("grid gap-x-24 gap-y-48", columns(roles.length))}>
      {roles.map((role, i) => (
        <li
          key={role.id}
          className={cn("flex flex-col gap-24 border-t border-strong pt-24", odd && i === roles.length - 1 && "md:col-span-2 lg:col-span-1")}
        >
          <Icon name={role.icon as IconName} variant="bulk" size={24} className="text-icon-brand" />
          <h3 className="font-serif text-site-h3 text-primary">
            {role.title} <CheckMark lang={lang} check={role.check} refId={role.ref} />
          </h3>
          <ul className="flex flex-col">
            {role.tasks.map((task) => (
              <li key={task} className="border-t border-default py-12 text-content-regular text-secondary">
                {task}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </Reveal>
  );
}
