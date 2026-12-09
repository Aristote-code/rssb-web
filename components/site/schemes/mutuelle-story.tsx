import Image from "next/image";
import type * as React from "react";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { SectionHeader } from "@/components/site/section-header";
import { SectionBand } from "@/components/site/sections/section-band";
import { CompactList } from "@/components/site/story/compact-list";
import { GiantQuote } from "@/components/site/story/giant-quote";
import { LineTimeline } from "@/components/site/story/line-timeline";
import { MemberTokens } from "@/components/site/story/member-tokens";
import { NumberCells } from "@/components/site/story/number-cells";
import { StackedSteps } from "@/components/site/story/stacked-steps";
import { StoryMotion } from "@/components/site/story/story-motion";
import type { Figure, MutuelleStoryContent, Resolved, SchemePage, StoryLine } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { storyIcon } from "@/lib/story-art";

type MutuelleStoryProps = {
  lang: Lang;
  page: Resolved<SchemePage>;
  story: Resolved<MutuelleStoryContent>;
  /** The care figures (story.copay.figureIds), in order. */
  copay: Resolved<Figure>[];
  /** The shared template's closing sections, unchanged: how to join and pay, the story, the laws, the answers, the other schemes. */
  closing: React.ReactNode;
};

/** A quiet line under a visual, with its own stamp. */
function Line({ lang, line }: { lang: Lang; line: Resolved<StoryLine> }) {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-content-regular text-secondary">
        {line.text} <CheckMark lang={lang} check={line.check} refId={line.ref} />
      </p>
      {line.stamp ? (
        <QuietStamp lang={lang} asAt={line.stamp.asAt} source={line.stamp.source} sourceLong={line.stamp.sourceLong} check={line.stamp.check} tone="light" />
      ) : null}
    </div>
  );
}

/**
 * Mutuelle de Santé told as a story (9 Dec 2026): a household, not a person. After the hero (the
 * family planting) and the dated change: cover starts when the whole household has paid, five people
 * and their checks; what each person pays a year, the categories as a staircase (S37 × N07, the
 * page's signature motion); then care from Rwf 200 a visit (S23) under the health post; the services
 * added in 2026 (S26); 25 years from 7% to about 9 in 10, the one dark band, a line drawn through the
 * coverage and the award's words under it (S33 / N06 + S59); then the shared closing sections. Every
 * word and fact comes from the content layer (content/seed/schemes.ts › mutuelle).
 */
export function MutuelleStory({ lang, page, story, copay, closing }: MutuelleStoryProps) {
  const { household, premiums, added, coverage } = story;
  const care = story.copay;
  const table = page.contributions.tables.find((t) => t.id === premiums.tableId);
  const column = (id: string) => table?.columns.find((c) => c.id === id)?.label;
  const steps = table
    ? premiums.shares.flatMap((share) => {
        const row = table.rows.find((r) => r.id === share.rowId);
        if (!row) return [];
        return [
          {
            id: row.id,
            value: row.cells.premium,
            label: [column("category"), row.cells.category].filter(Boolean).join(" "),
            caption: row.cells.income,
            detail: row.cells.who,
            main: share.member,
            pale: share.government,
          },
        ];
      })
    : [];
  const trend = page.trend;
  const points = coverage.points.flatMap((point) => {
    const bar = trend?.bars.find((b) => b.id === point.barId);
    return bar ? [{ id: bar.id, at: point.at, value: bar.value, display: bar.display, label: bar.label, current: bar.current, weight: point.weight }] : [];
  });
  const member = storyIcon("household", "member");
  const check = storyIcon("household", "check");

  return (
    <>
      <StoryMotion />
      <Section id="household" aria-labelledby="household-heading">
        <Container className="site-household">
          <div className="flex flex-col gap-24">
            <SectionHeader id="household-heading" heading={household.heading} lead={household.body} />
            <QuietStamp
              lang={lang}
              asAt={household.stamp.asAt}
              source={household.stamp.source}
              sourceLong={household.stamp.sourceLong}
              check={household.stamp.check}
              tone="light"
            />
          </div>
          <div className="site-household-art">
            {member && check ? <MemberTokens count={household.members} icon={member} check={check} label={household.bracket} /> : null}
            <Line lang={lang} line={household.note} />
          </div>
        </Container>
      </Section>

      <SectionBand id="contributions" heading={premiums.heading} lead={premiums.lead}>
        {table ? (
          <StackedSteps
            steps={steps}
            keys={{ main: premiums.keys.member, pale: premiums.keys.government }}
            valueLabel={column("premium")}
            label={table.caption}
            stamp={
              <QuietStamp
                lang={lang}
                asAt={table.stamp.asAt}
                source={table.stamp.source}
                sourceLong={table.stamp.sourceLong}
                check={table.stamp.check}
                tone="light"
              />
            }
          />
        ) : null}
        <div className="flex flex-col gap-24">
          {premiums.notes.map((note) => (
            <Line key={note.text} lang={lang} line={note} />
          ))}
        </div>
      </SectionBand>

      <SectionBand id="care" heading={care.heading} lead={care.lead}>
        <NumberCells lang={lang} figures={copay} size={128} label={care.heading} />
        <figure className="flex flex-col gap-12">
          <div className="site-wide-photo site-r-card bg-muted">
            <Image
              src={care.image.src}
              alt={care.image.alt}
              fill
              sizes="(min-width: 1248px) 1200px, 100vw"
              className="object-cover"
              style={care.imagePosition ? { objectPosition: care.imagePosition } : undefined}
            />
          </div>
          <figcaption className="text-content-regular text-secondary">{care.caption}</figcaption>
        </figure>
      </SectionBand>

      <SectionBand id="added" heading={added.heading} lead={added.lead}>
        <CompactList items={added.items} label={added.heading} />
        <div className="site-added-foot">
          <QuietStamp
            lang={lang}
            asAt={added.stamp.asAt}
            source={added.stamp.source}
            sourceLong={added.stamp.sourceLong}
            check={added.stamp.check}
            tone="light"
          />
          <Line lang={lang} line={added.note} />
        </div>
      </SectionBand>

      <SectionBand id="coverage" tone="dark" heading={coverage.heading} lead={coverage.lead}>
        {trend && points.length > 1 ? (
          <div className="flex flex-col gap-24">
            <LineTimeline id="coverage" points={points} span={[points[0].at, points[points.length - 1].at]} label={trend.note ?? coverage.heading} />
            <div className="flex flex-col gap-8">
              {trend.note ? <p className="text-content-regular site-on-dark-soft">{trend.note}</p> : null}
              <QuietStamp lang={lang} asAt={trend.stamp.asAt} source={trend.stamp.source} sourceLong={trend.stamp.sourceLong} check={trend.stamp.check} tone="ink" />
            </div>
          </div>
        ) : null}
        <GiantQuote
          lead={coverage.quote.lead}
          text={coverage.quote.text}
          attribution={coverage.quote.attribution}
          stamp={
            <QuietStamp
              lang={lang}
              asAt={coverage.quote.stamp.asAt}
              source={coverage.quote.stamp.source}
              sourceLong={coverage.quote.stamp.sourceLong}
              check={coverage.quote.stamp.check}
              tone="ink"
            />
          }
        />
      </SectionBand>

      {closing}
    </>
  );
}
