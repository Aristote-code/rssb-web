import type * as React from "react";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { Numeral } from "@/components/site/story/numeral";
import type { Resolved, Stamp, StoryStatement } from "@/content/types";
import type { BarDatum } from "@/components/site/sections/bars";
import type { Lang } from "@/lib/i18n";

/** The arrow between "then" and "now": one solid pale-violet stroke (the bars carry this band's gradient). */
export function ChangeArrow() {
  return (
    <svg className="site-climb-arrow" viewBox="0 0 96 32" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M3 16h88M78 4l13 12-13 12"
        style={{ stroke: "var(--site-story-violet)" }}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Why the rate is rising (Framer S59 + S58/N07, 8 Dec 2026), on the dark stage: the statement as giant
 * figures at the left, each under its words, with what it means and its stamp under them; at the right
 * the rate climbing year by year as bars filled with the glowing line, the rate in force capped in
 * gold, each value on top in solid white. The bars grow from nothing once as they enter (600ms, 60ms apart).
 */
export function RateClimb({
  lang,
  statements,
  body,
  stamp,
  bars,
  barsLabel,
}: {
  lang: Lang;
  statements: Resolved<StoryStatement>[];
  body: string;
  stamp: Resolved<Stamp>;
  bars: BarDatum[];
  barsLabel: string;
}) {
  const top = Math.max(...bars.map((b) => b.value), 1);
  return (
    <div className="site-climb">
      <div className="flex flex-col gap-40">
        <div className="site-climb-lines">
          {statements.map((s) => (
            <p key={s.id} className="site-climb-line">
              <span className="site-title-lg site-on-dark-soft">{s.label}</span>
              {s.change ? (
                <>
                  <span className="sr-only">{s.value}</span>
                  <span className="site-climb-change" aria-hidden="true">
                    <Numeral as="span" value={s.change.from} tone="ink" size={160} />
                    <ChangeArrow />
                    <span className="site-numeral-160 flex items-baseline gap-12">
                      {s.change.toLead ? <span className="site-numeral site-numeral-on-ink"><span className="site-numeral-word">{s.change.toLead}</span></span> : null}
                      <Numeral as="span" value={s.change.to} tone="ink" size={160} />
                    </span>
                  </span>
                </>
              ) : (
                <Numeral as="span" value={s.value} tone="ink" size={160} />
              )}
            </p>
          ))}
        </div>
        <div className="flex flex-col gap-16">
          <p className="site-measure text-site-lead site-on-dark-soft">{body}</p>
          <QuietStamp lang={lang} asAt={stamp.asAt} source={stamp.source} sourceLong={stamp.sourceLong} check={stamp.check} tone="ink" />
        </div>
      </div>
      <figure data-story-reveal>
        <figcaption className="sr-only">{barsLabel}</figcaption>
        <ol className="site-climb-bars">
          {bars.map((bar, i) => (
            <li key={bar.id} className="site-climb-bar" style={{ "--i": i } as React.CSSProperties}>
              <span className="site-climb-track" aria-hidden="true">
                <Numeral as="span" value={bar.display} tone="ink" size={40} className="site-climb-value site-numeral-solid justify-center" />
                <span className="site-climb-fill" style={{ "--v": bar.value / top } as React.CSSProperties}>
                  {bar.current ? <span className="site-climb-now" /> : null}
                </span>
              </span>
              <span className="text-caption-regular site-on-dark-soft">
                <span className="sr-only">{bar.display}, </span>
                {bar.label}
              </span>
            </li>
          ))}
        </ol>
      </figure>
    </div>
  );
}
