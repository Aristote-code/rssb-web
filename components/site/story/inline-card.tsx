import { QuietLink } from "@/components/site/blocks/quiet-button";
import type { Lang } from "@/lib/i18n";

/**
 * An inline card (Framer S46, 9 Dec 2026): one tint card, radius 24, a sentence at 24 with its key
 * phrase in full strength and the rest in the secondary colour, and one quiet button at the right
 * from 768 (under the words on phones).
 */
export function InlineCard({ lang, id, keyText, rest, action }: { lang: Lang; id?: string; keyText: string; rest: string; action: { label: string; path: string } }) {
  return (
    <div id={id} className="site-inline-card site-tint site-r-card">
      <p className="site-measure text-feature-standard">
        <span className="text-primary">{keyText}</span> <span className="text-secondary">{rest}</span>
      </p>
      <QuietLink lang={lang} path={action.path} className="shrink-0">
        {action.label}
      </QuietLink>
    </div>
  );
}
