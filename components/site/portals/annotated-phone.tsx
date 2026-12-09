import type * as React from "react";
import { LoopVideo } from "@/components/site/media/loop-video";
import type { LoopVideo as LoopVideoData, Resolved } from "@/content/types";

/* Where each note points on the saving screen (shares of the screen's width and height, measured on
   public/hero/ejoheza.webp): the amount field, the mobile money number, the Pay button. The first two
   notes sit at the left, the third at the right. */
const SPOTS = [
  { x: 0.07, y: 0.353, side: "left" },
  { x: 0.07, y: 0.49, side: "left" },
  { x: 0.9, y: 0.644, side: "right" },
] as const;

/**
 * The annotated phone (9 Dec 2026, plan-B.md › EjoHeza): the real saving screen, playing, in a phone on
 * a tint stage, its foot running off the stage; three notes beside it, each with a hairline leader
 * ending in a dot on the part of the screen it names. As it enters the phone rises, then each leader
 * draws to its dot in turn and the dot pulses once. Below 1024 the notes become a numbered list under
 * the stage, the dots numbered to match. Without scripts or under reduced motion: the still (it has no
 * top-up card), the leaders and dots drawn.
 */
export function AnnotatedPhone({ video, notes, label }: { video: Resolved<LoopVideoData>; notes: string[]; label: string }) {
  return (
    <div data-story-reveal className="site-annotated" role="group" aria-label={label}>
      <div className="site-annotated-stage site-tint site-r-card">
        <div className="site-annotated-phone">
          <div className="site-phone site-annotated-frame overflow-hidden rounded-xl border border-strong bg-surface p-4">
            <LoopVideo video={video} sizes="(min-width: 1024px) 250px, 220px" className="site-annotated-screen" />
          </div>
          {SPOTS.slice(0, notes.length).map((spot, i) => (
            <span
              key={i}
              className="site-annotated-dot"
              data-side={spot.side}
              style={{ left: `calc(5px + ${spot.x} * (100% - 10px))`, top: `calc(5px + ${spot.y} * (100% - 10px))`, "--i": i } as React.CSSProperties}
              aria-hidden="true"
            >
              <span className="site-annotated-dot-num">{i + 1}</span>
            </span>
          ))}
          {notes.map((note, i) => {
            const spot = SPOTS[i] ?? SPOTS[0];
            return (
              <p
                key={i}
                className="site-annotated-note"
                data-side={spot.side}
                style={{ top: `calc(5px + ${spot.y} * (100% - 10px))`, "--x": spot.x, "--i": i } as React.CSSProperties}
                aria-hidden="true"
              >
                <span className="site-annotated-note-text text-content-regular text-primary">{note}</span>
                <span className="site-annotated-leader" />
              </p>
            );
          })}
        </div>
      </div>
      <ol className="site-annotated-list">
        {notes.map((note, i) => (
          <li key={i} className="text-content-regular text-primary">
            <span className="site-annotated-list-num" aria-hidden="true">
              {i + 1}
            </span>
            {note}
          </li>
        ))}
      </ol>
    </div>
  );
}
