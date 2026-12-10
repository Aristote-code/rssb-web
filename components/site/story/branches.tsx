import type * as React from "react";
import { CheckMark } from "@/components/site/check-mark";
import { Icon } from "@/components/ui/icon";
import type { Resolved, StoryCase } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { storyIcon } from "@/lib/story-art";

/**
 * Cases branching off a drawing above them (9 Dec 2026): a title, then one hairline rail with a short
 * line dropping from it to each case, its own line icon (lib/story-art.ts, `group`) and its words,
 * "Title: what follows.", side by side from 1024 (two a row from 640). On phones a plain list, a
 * hairline over each row.
 */
export function Branches({
  lang,
  heading,
  items,
  group,
  footer,
}: {
  lang: Lang;
  heading: string;
  items: Resolved<StoryCase>[];
  group: string;
  /** Under the cases: the stamp. */
  footer?: React.ReactNode;
}) {
  if (items.length === 0) return null;
  return (
    <div className="site-branches">
      <h3 className="site-title-sm text-primary">{heading}</h3>
      <ul className="site-branch-list" style={{ "--branches": items.length } as React.CSSProperties}>
        {items.map((item) => {
          const icon = storyIcon(group, item.id);
          return (
            <li key={item.id} className="site-branch">
              {icon ? <Icon name={icon} variant="linear" size={20} className="site-cell-icon" /> : null}
              <p className="text-content-regular text-secondary">
                <span className="text-content-accent text-primary">{item.title}:</span> {item.body} <CheckMark lang={lang} check={item.check} refId={item.ref} />
              </p>
            </li>
          );
        })}
      </ul>
      {footer}
    </div>
  );
}
