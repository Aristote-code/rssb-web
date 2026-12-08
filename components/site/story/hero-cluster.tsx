import type * as React from "react";
import { GlowPictogram } from "@/components/site/story/glow-pictogram";
import type { PictogramName } from "@/content/types";

/* Where each object floats from 1024, in a 600 × 440 box (percent of its width and height), and its
   size as a share of the box's width: about 200, 160, 140, 170, 130 and 120 at 1440. */
const SLOTS = [
  { x: 31, y: 0, s: 33.3 },
  { x: 70, y: 9, s: 26.7 },
  { x: 4, y: 30, s: 23.3 },
  { x: 54, y: 46, s: 28.3 },
  { x: 27, y: 62, s: 21.7 },
  { x: 79, y: 70, s: 20 },
];

/**
 * The overview hero's cluster (Framer S65, 8 Dec 2026): the scheme objects floating at the right of the
 * words in a loose cluster of mixed sizes, each with its glow, rising once at load 60ms apart (no
 * loop). Below 1024 they are one row at 64 under the lead. Decorative: the page names the schemes.
 */
export function HeroCluster({ pictograms }: { pictograms: PictogramName[] }) {
  return (
    <ul className="site-cluster" aria-hidden="true">
      {pictograms.slice(0, SLOTS.length).map((name, i) => {
        const slot = SLOTS[i];
        return (
          <li
            key={name}
            className="site-cluster-item"
            style={{ "--x": `${slot.x}%`, "--y": `${slot.y}%`, "--s": `${slot.s}%`, "--i": i } as React.CSSProperties}
          >
            <GlowPictogram name={name} surface="ink" strength={i === 0 ? "strong" : "normal"} sizes="(min-width: 1024px) 200px, 64px" priority className="h-full w-full" />
          </li>
        );
      })}
    </ul>
  );
}
