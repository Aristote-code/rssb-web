import type * as React from "react";
import { Icon, type IconName } from "@/components/ui/icon";

/**
 * A row of people as tokens (9 Dec 2026): each a 20px line icon in a tint circle with its check, the
 * last one's check arriving as the row enters (it pops in after the others). Without scripts and under
 * reduced motion every check is shown. Decorative: the words beside it say what it means.
 */
export function MemberTokens({ count, icon, check }: { count: number; icon: IconName; check: IconName }) {
  return (
    <ol data-story-reveal className="site-tokens" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="site-token site-reveal-item" data-last={i === count - 1 ? "" : undefined} style={{ "--i": i } as React.CSSProperties}>
          <Icon name={icon} variant="linear" size={20} />
          <span className="site-token-check">
            <Icon name={check} variant="bold" size={24} />
          </span>
        </li>
      ))}
    </ol>
  );
}
