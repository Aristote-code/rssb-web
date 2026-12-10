import type * as React from "react";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import { SectionBand } from "@/components/site/sections/section-band";
import { AreaCurve, type CurvePoint } from "@/components/site/story/area-curve";
import { GlowPictogram } from "@/components/site/story/glow-pictogram";
import { GoalPicker } from "@/components/site/story/goal-picker";
import { NameBento } from "@/components/site/story/name-bento";
import { Numeral } from "@/components/site/story/numeral";
import { PhotoCards } from "@/components/site/story/photo-cards";
import { StoryMotion } from "@/components/site/story/story-motion";
import type { EjohezaStoryContent, Figure, Resolved, Stamp } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type EjohezaStoryProps = {
  lang: Lang;
  story: Resolved<EjohezaStoryContent>;
  /** The curve's points (the series' points named by story.growth.pointIds), in order. */
  points: CurvePoint[];
  /** The last point's stamp. */
  pointStamp?: Resolved<Stamp>;
  /** The figures beside the curve (story.growth.figures), in order. */
  figures: Resolved<Figure>[];
  /** The shared template's closing sections, unchanged: how to start, the video, the laws, the answers, the other schemes. */
  closing: React.ReactNode;
};

/** A stamp in the quiet line, on white or on the dark stage. */
function Stamped({ lang, stamp, tone }: { lang: Lang; stamp: Resolved<Stamp>; tone: "light" | "ink" }) {
  return <QuietStamp lang={lang} asAt={stamp.asAt} source={stamp.source} sourceLong={stamp.sourceLong} check={stamp.check} tone={tone} />;
}

/**
 * EjoHeza told as a story (9 Dec 2026): save from your phone, for life at 55. After the hero (the
 * phone dialling *506#, the code typing in) and the dated change: who it is made for, three
 * photographs of people without a payslip (S29); the ways to save as a ruled bento (S24); how it grows,
 * the one dark band, the audited savings as a glowing area curve with the members beside it; then what
 * your savings can do, the goal picker (S31, the page's key device); then the shared closing sections.
 * Every word and fact comes from the content layer (content/seed/schemes.ts › ejoheza).
 */
export function EjohezaStory({ lang, story, points, pointStamp, figures, closing }: EjohezaStoryProps) {
  const { who, ways, growth, goals } = story;
  const labelFor = (id: string) => growth.figures.find((f) => f.figureId === id)?.label;
  return (
    <>
      <StoryMotion />
      <SectionBand id="who" heading={who.heading} lead={who.lead}>
        <PhotoCards
          label={who.heading}
          items={who.cards.map((card) => ({ id: card.id, title: card.title, image: { src: card.image.src, alt: card.image.alt }, position: card.imagePosition }))}
        />
        <div className="flex flex-col gap-8">
          <p className="site-measure text-site-lead text-primary">
            {who.line.text} <CheckMark lang={lang} check={who.line.check} refId={who.line.ref} />
          </p>
          {who.line.stamp ? <Stamped lang={lang} stamp={who.line.stamp} tone="light" /> : null}
        </div>
      </SectionBand>

      <SectionBand id="ways" heading={ways.heading} lead={ways.lead}>
        <NameBento items={ways.items} group="ways" lead={ways.code} label={ways.heading} />
        <Stamped lang={lang} stamp={ways.stamp} tone="light" />
      </SectionBand>

      <SectionBand id="growth" tone="dark" heading={growth.heading} lead={growth.lead}>
        <div className="site-growth">
          <AreaCurve
            id="ejoheza"
            points={points}
            measure={growth.measure}
            label={growth.measure}
            stamp={pointStamp ? <Stamped lang={lang} stamp={pointStamp} tone="ink" /> : undefined}
          />
          <ul className="site-growth-figures" aria-label={growth.heading}>
            {figures.map((figure) => (
              <li key={figure.id} className="site-growth-figure">
                <Numeral value={figure.value} tone="ink" size={72} className="site-numeral-solid" />
                <p className="text-site-lead site-on-dark-soft">{labelFor(figure.id) ?? figure.label}</p>
                <QuietStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} tone="ink" />
              </li>
            ))}
          </ul>
        </div>
      </SectionBand>

      <SectionBand id="goals" heading={goals.heading} lead={goals.lead}>
        <GoalPicker
          id="goal"
          label={goals.heading}
          goals={goals.items.map((goal) => ({
            id: goal.id,
            tab: goal.tab,
            panel: (
              <div className="site-goal">
                <GlowPictogram name={goal.pictogram} sizes="(min-width: 1024px) 200px, 120px" surface="white" className="site-goal-art" />
                <div className="site-goal-words">
                  {goal.value ? <Numeral value={goal.value} tone="white" size={128} /> : null}
                  {goal.heading ? <p className="site-title-lg text-primary">{goal.heading}</p> : null}
                  {goal.text ? (
                    <p className="text-site-lead text-primary">
                      {goal.text} <CheckMark lang={lang} check={goal.check} refId={goal.ref} />
                    </p>
                  ) : null}
                  {goal.conditions ? (
                    <div className="flex flex-col gap-12">
                      <p className="text-content-regular text-secondary">{goal.conditions.intro}</p>
                      <ul className="site-goal-conditions">
                        {goal.conditions.items.map((item) => (
                          <li key={item.id} className="site-goal-condition text-content-regular text-primary">
                            {item.label}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {goal.after ? <p className="text-content-regular text-primary">{goal.after}</p> : null}
                  <Stamped lang={lang} stamp={goals.stamp} tone="light" />
                </div>
              </div>
            ),
          }))}
        />
      </SectionBand>

      {closing}
    </>
  );
}
