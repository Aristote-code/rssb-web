import Image from "next/image";
import type * as React from "react";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { SectionHeader } from "@/components/site/section-header";
import { RatesTable } from "@/components/site/sections/rates-table";
import { SectionBand } from "@/components/site/sections/section-band";
import { Chapters } from "@/components/site/story/chapters";
import { ReportCards } from "@/components/site/story/field-card";
import { IconCells } from "@/components/site/story/icon-cells";
import { Numeral } from "@/components/site/story/numeral";
import { RateClimb } from "@/components/site/story/rate-climb";
import { StoryMotion } from "@/components/site/story/story-motion";
import { Tiers } from "@/components/site/story/tiers";
import { Icon } from "@/components/ui/icon";
import type { Figure, Resolved, SchemePage } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { REPORT_FIELDS, storyIcon } from "@/lib/story-art";

type PensionStoryProps = {
  lang: Lang;
  page: Resolved<SchemePage>;
  /** The page's figures (by the numbers), in order. */
  figures: Resolved<Figure>[];
  /** The figure shown on its own under the tiers (the minimum pension). */
  minimum?: Resolved<Figure>;
  /** The shared template's closing sections, unchanged: how to apply, the story, the laws, the answers, the other schemes. */
  closing: React.ReactNode;
};

/**
 * A scheme told as a story (the schemes showcase, 8 Dec 2026; only the pension has one), after the
 * hero and the dated change: how it builds up, chapter by chapter beside a sticky stage (S20); how
 * much you get, as tiers that grow, the minimum and what happens once you retire; why the rate is
 * rising, the one dark band (S59 + S58); what you and your employer pay (S38); working on your own
 * (S25); the pension by the numbers as report cards (S57 + N05); then the shared closing sections.
 * Every word and fact comes from the content layer (content/seed/schemes.ts › pension › story).
 */
export function PensionStory({ lang, page, figures, minimum, closing }: PensionStoryProps) {
  const story = page.story;
  if (story?.kind !== "pension") return null;
  const rates = page.contributions.tables[0];
  const { voluntary } = story;
  return (
    <>
      <StoryMotion />
      <SectionBand id="builds" heading={story.chapters.heading} lead={story.chapters.lead}>
        <Chapters lang={lang} chapters={story.chapters.items} label={story.chapters.heading} />
      </SectionBand>

      <SectionBand id="how-much" heading={story.tiers.heading} lead={story.tiers.lead}>
        <Tiers lang={lang} pictogram={story.tiers.pictogram} tiers={story.tiers.items} note={story.tiers.note} label={story.tiers.heading} />
        {minimum ? (
          <div className="site-tint site-r-card site-tier-minimum">
            <Numeral value={minimum.value} tone="white" size={96} />
            <div className="flex flex-col gap-8">
              <p className="text-site-lead text-primary">{minimum.label}</p>
              <QuietStamp lang={lang} asAt={minimum.asAt} source={minimum.source} sourceLong={minimum.sourceLong} check={minimum.check} tone="light" />
            </div>
          </div>
        ) : null}
        <div className="flex flex-col gap-24 pt-40">
          <h3 className="text-site-h3 text-primary">{story.tiers.after.heading}</h3>
          <IconCells lang={lang} group="retired" items={story.tiers.after.items} />
        </div>
      </SectionBand>

      {rates?.timeline ? (
        <SectionBand id="rate" tone="dark" heading={story.climb.heading} lead={story.climb.lead}>
          <RateClimb
            lang={lang}
            statements={story.climb.statements}
            body={story.climb.body}
            stamp={story.climb.stamp}
            bars={rates.timeline.bars}
            barsLabel={rates.timeline.label}
          />
        </SectionBand>
      ) : null}

      {rates ? (
        <SectionBand id="contributions" heading={page.contributions.heading}>
          {/* The table alone: the climb of the rate is drawn in the band above. */}
          <RatesTable lang={lang} table={{ ...rates, timeline: undefined }} variant="comparison" />
          {page.contributions.points && page.contributions.points.length > 0 ? <IconCells lang={lang} group="contributions" items={page.contributions.points} /> : null}
        </SectionBand>
      ) : null}

      <Section id="voluntary" aria-labelledby="voluntary-heading">
        <Container className="site-own">
          <div className="flex flex-col gap-40">
            <SectionHeader id="voluntary-heading" heading={voluntary.heading} lead={voluntary.lead} />
            <ul className="site-own-rows">
              {voluntary.items.map((item) => {
                const icon = storyIcon("voluntary", item.id);
                return (
                  <li key={item.id} className="site-own-row">
                    {icon ? <Icon name={icon} variant="linear" size={20} className="site-cell-icon mt-2" /> : <span />}
                    <div className="flex flex-col gap-4">
                      <p className="text-content-accent text-primary">
                        {item.title} <CheckMark lang={lang} check={item.check} refId={item.ref} />
                      </p>
                      <p className="text-content-regular text-secondary">{item.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="flex">
              <QuietLink lang={lang} path={voluntary.action.path}>
                {voluntary.action.label}
              </QuietLink>
            </div>
          </div>
          <div className="site-own-photo site-r-card bg-muted">
            <Image
              src={voluntary.image.src}
              alt={voluntary.image.alt}
              fill
              sizes="(min-width: 1248px) 540px, (min-width: 1024px) 45vw, 100vw"
              className="object-cover"
              style={voluntary.imagePosition ? { objectPosition: voluntary.imagePosition } : undefined}
            />
          </div>
        </Container>
      </Section>

      {figures.length > 0 ? (
        <SectionBand id="numbers" heading={page.numbers.heading} lead={page.numbers.lead}>
          <ReportCards lang={lang} figures={figures} fields={REPORT_FIELDS} label={page.numbers.heading} />
        </SectionBand>
      ) : null}

      {closing}
    </>
  );
}
