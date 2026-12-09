import { Numeral } from "@/components/site/story/numeral";
import type { EquationPart, Resolved } from "@/content/types";

/**
 * An equation set large on white (Framer N02 / N05 numbers, 9 Dec 2026), built in the page: each term
 * in a squared tint chip (radius 8: words, not a button) with its caption under it, each operator and
 * number a numeral on white at 96 between them. It wraps on narrow screens. Read as one sentence
 * (`said`), so a screen reader hears words, not symbols.
 */
export function Equation({ parts, said }: { parts: Resolved<EquationPart>[]; said: string }) {
  if (parts.length === 0) return null;
  return (
    <p className="site-equation" role="img" aria-label={said}>
      {parts.map((part) =>
        part.kind === "term" ? (
          <span key={part.id} className="site-eq-term">
            <span className="site-eq-chip site-tint text-primary">{part.text}</span>
            {part.caption ? <span className="site-eq-caption text-caption-regular text-secondary">{part.caption}</span> : null}
          </span>
        ) : (
          <Numeral key={part.id} as="span" value={part.text} tone="white" size={96} className="site-eq-op" />
        ),
      )}
    </p>
  );
}
