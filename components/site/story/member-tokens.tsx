import type * as React from "react";
import { Icon, type IconName } from "@/components/ui/icon";

/**
 * The people of one household as tokens (9 Dec 2026): each a line icon in a tint circle with its check,
 * spread across the row, over a bracket that joins them with its label at its end ("Cover starts").
 * As the row enters the tokens rise in turn, the last one's check arrives after the others, then the
 * bracket and its label turn indigo. Without scripts and under reduced motion all of it is shown.
 * Decorative: the words beside it say what it means.
 */
export function MemberTokens({ count, icon, check, label }: { count: number; icon: IconName; check: IconName; label?: string }) {
  return (
    <div data-story-reveal className="site-tokens" aria-hidden="true">
      <ol className="site-tokens-row">
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className="site-token site-reveal-item" data-last={i === count - 1 ? "" : undefined} style={{ "--i": i } as React.CSSProperties}>
            <Icon name={icon} variant="linear" size={24} />
            <span className="site-token-check">
              <Icon name={check} variant="bold" size={24} />
            </span>
          </li>
        ))}
      </ol>
      <div className="site-tokens-bracket">{label ? <span className="site-tokens-label site-title-sm">{label}</span> : null}</div>
    </div>
  );
}
