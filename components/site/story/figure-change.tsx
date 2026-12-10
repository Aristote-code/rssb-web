import { Numeral, type NumeralSize } from "@/components/site/story/numeral";
import { ChangeArrow } from "@/components/site/story/rate-climb";
import { cn } from "@/lib/cn";

type Side = { value: string; caption: string };

/**
 * A figure then and now (Framer S59 / N06, 9 Dec 2026): two numerals with an arrow between them, each
 * with its caption (a year) beside it in small type. `row` sets them side by side, `stack` one above
 * the other (N06's stacked years) with the arrow pointing down. Drawn only: the caller gives the
 * accessible sentence elsewhere (a field's label, or a line of text).
 */
export function FigureChange({
  from,
  to,
  tone,
  size,
  layout = "row",
}: {
  from: Side;
  to: Side;
  tone: "ink" | "white";
  size: NumeralSize;
  layout?: "row" | "stack";
}) {
  const caption = cn("text-site-lead", tone === "ink" ? "site-on-dark-soft" : "text-secondary");
  return (
    <div className={cn("site-change", layout === "stack" && "site-change-stack")} aria-hidden="true">
      <div className="site-change-side">
        <Numeral as="span" value={from.value} tone={tone} size={size} />
        <span className={caption}>{from.caption}</span>
      </div>
      <ChangeArrow />
      <div className="site-change-side">
        <Numeral as="span" value={to.value} tone={tone} size={size} />
        <span className={caption}>{to.caption}</span>
      </div>
    </div>
  );
}
