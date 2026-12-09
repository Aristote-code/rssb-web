import type * as React from "react";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import { RatesTable } from "@/components/site/sections/rates-table";
import { SectionBand } from "@/components/site/sections/section-band";
import { Branches } from "@/components/site/story/branches";
import { ChangeBars } from "@/components/site/story/change-bars";
import { ChecklistCard } from "@/components/site/story/checklist-card";
import { Equation } from "@/components/site/story/equation";
import { Numeral } from "@/components/site/story/numeral";
import { StoryMotion } from "@/components/site/story/story-motion";
import { WeekTrack } from "@/components/site/story/week-track";
import type { Figure, MaternityStoryContent, Resolved, SchemePage, Stamp } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type MaternityStoryProps = {
  lang: Lang;
  page: Resolved<SchemePage>;
  story: Resolved<MaternityStoryContent>;
  /** The figures the paid-within-30-days band names (story.paid: its lines' and the members'). */
  figures: Resolved<Figure>[];
  /** The page's steps under their Ishema screen (StepsCanvas), as the template draws them. */
  steps: React.ReactNode;
  /** The shared template's closing sections, unchanged: the laws, the answers, the other schemes. */
  closing: React.ReactNode;
};

function Stamped({ lang, stamp, onDark = false }: { lang: Lang; stamp: Resolved<Stamp>; onDark?: boolean }) {
  return (
    <QuietStamp
      lang={lang}
      asAt={stamp.asAt}
      source={stamp.source}
      sourceLong={stamp.sourceLong}
      check={stamp.check}
      tone={onDark ? "onDark" : "light"}
    />
  );
}

/**
 * Maternity leave told as a story (9 Dec 2026): 14 weeks, week by week. After the hero: 14 weeks on
 * full salary, the week track (the page's key device and signature motion: the cells fill one by one)
 * with the special cases branching off it; how the amount is worked out, an equation set large; paid
 * within 30 days, the one dark band, the wait cut from 63 days to 30 drawn to scale; how your employer
 * claims, the steps under the Ishema screen and the documents to upload; what it costs; then the
 * shared closing sections. Every word and fact comes from the content layer
 * (content/seed/schemes.ts › maternity-leave › story).
 */
export function MaternityStory({ lang, page, story, figures, steps, closing }: MaternityStoryProps) {
  const { weeks, amount, paid, uploads, costs } = story;
  const figure = (id: string) => figures.find((f) => f.id === id);
  const members = figure(paid.members.figureId);
  const table = page.contributions.tables[0];
  // The marker stands at the first week RSSB pays back: the week after the run before it.
  const rssbRun = weeks.runs.findIndex((run) => run.rssb);
  const markerAt = rssbRun > 0 ? weeks.runs[rssbRun - 1].to + 1 : 1;
  return (
    <>
      <StoryMotion />
      <SectionBand id="weeks" heading={weeks.heading} lead={weeks.lead}>
        <div className="flex flex-col gap-24">
          <WeekTrack
            total={weeks.total}
            runs={weeks.runs.map((run) => ({ to: run.to, label: run.label, accent: run.rssb }))}
            line={weeks.line}
            marker={{ at: markerAt, label: weeks.marker }}
            label={weeks.trackLabel}
          />
          <Stamped lang={lang} stamp={weeks.stamp} />
        </div>
        <Branches
          lang={lang}
          heading={weeks.branches.heading}
          items={weeks.branches.items}
          group="birth-cases"
          footer={<Stamped lang={lang} stamp={weeks.branches.stamp} />}
        />
      </SectionBand>

      <SectionBand id="amount" heading={amount.heading} lead={amount.lead}>
        <div className="site-amount">
          <Equation parts={amount.parts} said={amount.said} />
          <div className="flex flex-col gap-8">
            <p className="text-site-lead text-primary">
              {amount.note.text} <CheckMark lang={lang} check={amount.note.check} refId={amount.note.ref} />
            </p>
            {amount.note.stamp ? <Stamped lang={lang} stamp={amount.note.stamp} /> : null}
          </div>
        </div>
      </SectionBand>

      <SectionBand id="paid" tone="dark" heading={paid.heading} lead={paid.lead}>
        <div className="site-paid">
          <div className="flex flex-col gap-40">
            <ChangeBars from={{ value: paid.from.value, units: paid.from.days }} to={{ value: paid.to.value, units: paid.to.days }} />
            {paid.lines.slice(0, 1).map((line) => {
              const source = figure(line.figureId);
              return (
                <div key={line.figureId} className="flex flex-col gap-8">
                  <p className="site-measure text-site-lead site-on-dark-soft">
                    {line.text} <CheckMark lang={lang} check={line.check} refId={line.ref} />
                  </p>
                  {source ? <Stamped lang={lang} stamp={source} onDark /> : null}
                </div>
              );
            })}
          </div>
          <div className="site-paid-side">
            {members ? (
              <div className="flex flex-col gap-12">
                <Numeral value={members.value} tone="ink" size={96} />
                <p className="text-site-lead site-on-dark-soft">{paid.members.label}</p>
                <Stamped lang={lang} stamp={members} onDark />
              </div>
            ) : null}
            {paid.lines.slice(1).map((line) => {
              const source = figure(line.figureId);
              return (
                <div key={line.figureId} className="site-paid-line">
                  <p className="text-site-lead site-on-dark-soft">
                    {line.text} <CheckMark lang={lang} check={line.check} refId={line.ref} />
                  </p>
                  {source ? <Stamped lang={lang} stamp={source} onDark /> : null}
                </div>
              );
            })}
          </div>
        </div>
      </SectionBand>

      {page.howTo.steps.length > 0 ? (
        <SectionBand id="how-to" heading={page.howTo.heading} lead={page.howTo.lead}>
          {steps}
          <ChecklistCard heading={uploads.heading} items={uploads.items} group="uploads" stamp={<Stamped lang={lang} stamp={uploads.stamp} />} />
        </SectionBand>
      ) : null}

      {table ? (
        <SectionBand id="contributions" heading={costs.heading} lead={costs.lead} layout="split">
          <RatesTable lang={lang} table={table} />
        </SectionBand>
      ) : null}

      {closing}
    </>
  );
}
