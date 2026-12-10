import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { TurnMotion } from "@/components/site/story/turn-motion";
import type { Resolved, Stamp } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { fieldClasses } from "@/lib/story-art";

type Face = { title: string; rows: { id: string; label: string; text: string }[]; stamp?: Resolved<Stamp> };

/**
 * The turn-over card (9 Dec 2026, plan-A.md › Retiring, with the coordinator's change): one card with
 * two faces, "While you work" on the light tint and "When you retire" on its colour field, the same
 * three rows on each: the turn runs from an ordinary working life to the pension's colour. From 768
 * with motion allowed it is one centred card that turns over as you scroll past its middle, and back as
 * you scroll up (turn-motion.tsx). Under reduced motion, without scripts and on
 * phones the two faces sit side by side, or stacked. Both faces are always in the page, read as one
 * list of two: nothing is reached only by the turn.
 */
export function TurnCard({ lang, front, back, label }: { lang: Lang; front: Face; back: Face; label: string }) {
  const face = (f: Face, side: "front" | "back") => {
    const light = side === "front";
    return (
      <li className={cn("site-turn-face site-r-card", light ? "site-tint" : fieldClasses({ hue: "indigo", from: "top-right" }))} data-face={side}>
        <h3 className={cn("site-title-lg", light ? "text-primary" : "site-on-dark")}>{f.title}</h3>
        <dl className="site-turn-rows">
          {f.rows.map((row) => (
            <div key={row.id} className="site-turn-row">
              <dt className={cn("text-content-regular", light ? "text-secondary" : "site-on-dark-soft")}>{row.label}</dt>
              <dd className={cn("text-site-lead", light ? "text-primary" : "site-on-dark")}>{row.text}</dd>
            </div>
          ))}
        </dl>
        {f.stamp ? (
          <QuietStamp lang={lang} asAt={f.stamp.asAt} source={f.stamp.source} sourceLong={f.stamp.sourceLong} check={f.stamp.check} tone={light ? "light" : "ink"} className="mt-auto" />
        ) : null}
      </li>
    );
  };
  return (
    <TurnMotion className="site-turn-wrap">
      <ul aria-label={label} className="site-turn">
        {face(front, "front")}
        {face(back, "back")}
      </ul>
    </TurnMotion>
  );
}
