import type * as React from "react";
import { CardName } from "@/components/site/blocks/arrow";
import { SiteLink } from "@/components/site/site-link";
import { GlowPictogram } from "@/components/site/story/glow-pictogram";
import type { PictogramName } from "@/content/types";
import type { Lang } from "@/lib/i18n";

export type JourneyStop = { id: string; title: string; line: string; path: string; pictogram: PictogramName };

/* The wave from 1024, in the line's own 1200-wide box: each stop's drop (px) below the highest one. */
const DROP = [0, 40, 80, 40, 0, 40, 80, 40];
const BOX_WIDTH = 1200;
const BOX_HEIGHT = 240;
/* Where the line meets an object: its plinth, 102 down a 120 box. */
const PLINTH = 102;

/** A smooth line through the points (Catmull-Rom as cubic Béziers), in whole pixels. */
function smoothPath(points: [number, number][]) {
  const p = (i: number) => points[Math.max(0, Math.min(points.length - 1, i))];
  const r = (n: number) => Math.round(n * 10) / 10;
  let d = `M${r(points[0][0])} ${r(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0] = p(i - 1);
    const [x1, y1] = p(i);
    const [x2, y2] = p(i + 1);
    const [x3, y3] = p(i + 2);
    d += ` C${r(x1 + (x2 - x0) / 6)} ${r(y1 + (y2 - y0) / 6)} ${r(x2 - (x3 - x1) / 6)} ${r(y2 - (y3 - y1) / 6)} ${r(x2)} ${r(y2)}`;
  }
  return d;
}

/**
 * The life journey (Framer S33 × S65, 8 Dec 2026): the moments of life as stops on one glowing line,
 * each stop's 3D object riding the line with its glow, its name with the arrow and the schemes that
 * help under it; the whole stop is the link to the moment's page. From 1024 the line is a wave
 * across the container that draws once as it enters, the stops rising as it passes; below 1024 it
 * runs down the left behind the objects. The line is decorative; the stops are an ordered list.
 */
export function Journey({ lang, stops, label }: { lang: Lang; stops: JourneyStop[]; label: string }) {
  if (stops.length === 0) return null;
  const step = BOX_WIDTH / stops.length;
  const drops = stops.map((_, i) => DROP[i % DROP.length]);
  const points: [number, number][] = [
    [0, (drops[0] + (drops[1] ?? drops[0])) / 2 + PLINTH - 8],
    ...drops.map((drop, i) => [step * (i + 0.5), drop + PLINTH] as [number, number]),
    [BOX_WIDTH, (drops[drops.length - 1] + DROP[drops.length % DROP.length]) / 2 + PLINTH],
  ];
  const d = smoothPath(points);
  return (
    <div className="site-journey" data-story-reveal>
      <svg className="site-journey-line" viewBox={`0 0 ${BOX_WIDTH} ${BOX_HEIGHT}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="site-journey-gradient" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={BOX_WIDTH} y2="0">
            <stop offset="0" style={{ stopColor: "var(--site-story-indigo)", stopOpacity: 0 }} />
            <stop offset="0.07" style={{ stopColor: "var(--site-story-indigo)" }} />
            <stop offset="0.55" style={{ stopColor: "var(--site-story-violet)" }} />
            <stop offset="0.93" style={{ stopColor: "var(--site-story-cyan)" }} />
            <stop offset="1" style={{ stopColor: "var(--site-story-cyan)", stopOpacity: 0 }} />
          </linearGradient>
          <filter id="site-journey-blur" x="-5%" y="-60%" width="110%" height="220%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        <path className="site-journey-path" d={d} pathLength={1} fill="none" stroke="url(#site-journey-gradient)" strokeWidth={12} strokeLinecap="round" filter="url(#site-journey-blur)" opacity={0.5} />
        <path className="site-journey-path" d={d} pathLength={1} fill="none" stroke="url(#site-journey-gradient)" strokeWidth={2} strokeLinecap="round" />
      </svg>
      <ol className="site-journey-stops" aria-label={label}>
        {stops.map((stop, i) => (
          <li key={stop.id} className="flex">
            <SiteLink
              lang={lang}
              path={stop.path}
              className="site-journey-stop site-reveal-item group w-full focus-visible:focus-ring"
              style={{ "--y": `${drops[i]}px`, "--i": i } as React.CSSProperties}
            >
              <GlowPictogram name={stop.pictogram} surface="white" sizes="(min-width: 1024px) 120px, 72px" className="site-journey-art" />
              <span className="site-journey-text">
                <span className="site-title-sm text-primary">
                  <CardName>{stop.title}</CardName>
                </span>
                <span className="text-caption-regular text-secondary">{stop.line}</span>
              </span>
            </SiteLink>
          </li>
        ))}
      </ol>
    </div>
  );
}
