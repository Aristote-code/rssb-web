import type * as React from "react";
import { CheckMark } from "@/components/site/check-mark";
import { GlowPictogram } from "@/components/site/story/glow-pictogram";
import { Numeral } from "@/components/site/story/numeral";
import type { PictogramName, Resolved, StoryTier } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/* The object grows across the tiers: from 42% of the cell's width to 78% (96 to 180 at 1440), and
   its glow from soft to strong. */
const GROW = { from: 42, to: 78 };
const GLOW = { from: 0.6, to: 1.45 };
const step = (range: { from: number; to: number }, i: number, n: number) => range.from + ((range.to - range.from) * i) / Math.max(1, n - 1);

/**
 * A scale that grows (Framer's stack-score tiers, 8 Dec 2026): ink cells in one clipped radius-24
 * object, each with its step above ("15 years"), the same 3D object a size larger and its glow a
 * little stronger, and what it gives as a 96 numeral at the foot. The objects rise 80ms apart as the
 * row enters, their glows after. One quiet line under the row says how the steps are worked out.
 */
export function Tiers({
  lang,
  pictogram,
  tiers,
  note,
  label,
}: {
  lang: Lang;
  pictogram: PictogramName;
  tiers: Resolved<StoryTier>[];
  note?: { text: string; check: boolean };
  label: string;
}) {
  if (tiers.length === 0) return null;
  return (
    <div className="flex flex-col gap-16" data-story-reveal>
      <ol className="site-tiers site-r-card" aria-label={label}>
        {tiers.map((tier, i) => (
          <li key={tier.id} className="site-tier">
            <p className="text-content-regular site-on-dark-soft">{tier.label}</p>
            <div className="site-tier-stage">
              <GlowPictogram
                name={pictogram}
                surface="ink"
                sizes="(min-width: 1024px) 180px, 100px"
                className="site-tier-art site-reveal-item"
                style={{ "--tier-size": `${step(GROW, i, tiers.length)}%`, "--site-glow": step(GLOW, i, tiers.length), "--i": i } as React.CSSProperties}
              />
            </div>
            <Numeral value={tier.value} tone="ink" size={96} />
          </li>
        ))}
      </ol>
      {note ? (
        <p className="text-caption-regular text-secondary">
          {note.text} <CheckMark lang={lang} check={note.check} />
        </p>
      ) : null}
    </div>
  );
}
