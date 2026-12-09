import type * as React from "react";
import { Numeral, type NumeralSize } from "@/components/site/story/numeral";
import { ChangeArrow } from "@/components/site/story/rate-climb";

type Side = { value: string; units: number };

/**
 * A wait cut short (Framer N07 bars on their side, 9 Dec 2026), on the dark stage: the figure then and
 * now as numerals on ink with the arrow between them, and under them two bars to scale on one hairline
 * baseline at their left: then in white at 35%, now in the glowing line. As it enters, the "now" bar
 * starts as long as "then" and shrinks to its own length (900ms). Without scripts and under reduced
 * motion it is drawn short. Decorative: the caller says it in words beside it.
 */
export function ChangeBars({ from, to, size = 160 }: { from: Side; to: Side; size?: NumeralSize }) {
  const top = Math.max(from.units, to.units, 1);
  return (
    <div
      data-story-reveal
      className="site-change-bars"
      aria-hidden="true"
      style={{ "--then": from.units / top, "--now": to.units / top } as React.CSSProperties}
    >
      <div className="site-change">
        <Numeral as="span" value={from.value} tone="ink" size={size} />
        <ChangeArrow />
        <Numeral as="span" value={to.value} tone="ink" size={size} />
      </div>
      <div className="site-change-plot">
        <span className="site-change-bar" data-then="" />
        <span className="site-change-bar" data-now="" />
      </div>
    </div>
  );
}
