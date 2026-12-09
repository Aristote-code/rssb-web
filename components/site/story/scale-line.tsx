import type * as React from "react";
import { Numeral } from "@/components/site/story/numeral";
import { lineColour } from "@/lib/story-art";

type ScaleStop = { id: string; value: string; qualifier?: string; text: string };

/**
 * A scale from one end to the other on the dark stage (Framer N07's glowing line, 9 Dec 2026): the two
 * ends named over a horizontal glowing line, a dot on it at the start of each stop, and under each dot
 * the stop's figure as a numeral on ink at 72, what it applies to, and what it pays. From 1024 the
 * stops stand side by side, their figures on one baseline; below, the line runs down the left from one
 * end to the other.
 */
export function ScaleLine({ from, to, stops, label }: { from: string; to: string; stops: ScaleStop[]; label: string }) {
  if (stops.length === 0) return null;
  const last = Math.max(stops.length - 1, 1);
  return (
    <figure className="site-scale" aria-label={label}>
      <div className="site-scale-ends">
        <p className="text-caption-medium site-on-dark-soft">{from}</p>
        <p className="text-caption-medium site-on-dark-soft">{to}</p>
      </div>
      <ol data-rise className="site-scale-stops" style={{ "--stops": stops.length } as React.CSSProperties}>
        {stops.map((stop, i) => (
          <li key={stop.id} className="site-scale-stop" style={{ "--dot": lineColour(i / last) } as React.CSSProperties}>
            <span className="site-scale-dot" aria-hidden="true" />
            <Numeral value={stop.value} tone="ink" size={72} className="site-scale-figure" />
            {stop.qualifier ? <p className="text-caption-medium site-on-dark-soft">{stop.qualifier}</p> : <span />}
            <p className="text-content-regular site-on-dark-soft">{stop.text}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
