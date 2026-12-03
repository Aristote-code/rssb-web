import { CheckMark } from "@/components/site/check-mark";
import { Icon } from "@/components/ui/icon";
import type { ChecklistItem, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type ChecklistProps = { lang: Lang; items: Resolved<ChecklistItem>[]; className?: string };

/**
 * What you need before you start (Harvey's "Key highlights"): a ruled list, each line a tick in the
 * brand role, the thing to have in full strength and a note under it. Not interactive: nothing to tick.
 */
export function Checklist({ lang, items, className }: ChecklistProps) {
  if (items.length === 0) return null;
  return (
    <ul className={cn("flex flex-col", className)}>
      {items.map((item) => (
        <li key={item.id} className="flex gap-12 border-t border-default py-16">
          <Icon name="tick-circle" size={20} className="mt-2 shrink-0 text-icon-brand" />
          <span className="flex min-w-0 flex-col gap-4">
            <span className="text-content-regular text-primary">
              {item.text} <CheckMark lang={lang} check={item.check} refId={item.ref} />
            </span>
            {item.note ? <span className="text-caption-regular text-secondary">{item.note}</span> : null}
          </span>
        </li>
      ))}
    </ul>
  );
}
