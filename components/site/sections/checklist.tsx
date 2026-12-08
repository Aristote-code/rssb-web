import { CheckMark } from "@/components/site/check-mark";
import type { ChecklistItem, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type ChecklistProps = { lang: Lang; items: Resolved<ChecklistItem>[]; className?: string };

/**
 * What you need before you start (8 Dec 2026): tint cells in one clipped object, one per thing to have,
 * at 16 in full strength with its note under it in the secondary colour. No ticks, no rules; nothing
 * to tick.
 */
export function Checklist({ lang, items, className }: ChecklistProps) {
  if (items.length === 0) return null;
  return (
    <ul className={cn("site-tint-grid site-r-card", className)}>
      {items.map((item) => (
        <li key={item.id} className="site-tint site-row-cell flex flex-col gap-4">
          <span className="text-content-accent text-primary">
            {item.text} <CheckMark lang={lang} check={item.check} refId={item.ref} />
          </span>
          {item.note ? <span className="text-content-regular text-secondary">{item.note}</span> : null}
        </li>
      ))}
    </ul>
  );
}
