import { QuietLink } from "@/components/site/blocks/quiet-button";
import { RecordGrid } from "@/components/site/portals/record-grid";
import { SectionBand } from "@/components/site/sections/section-band";
import { CompactList } from "@/components/site/story/compact-list";
import { NumberCells } from "@/components/site/story/number-cells";
import { NumberedSteps } from "@/components/site/story/numbered-steps";
import { PullQuote } from "@/components/site/story/pull-quote";
import { ScreenCell } from "@/components/site/story/screen-cells";
import type { Figure, ImisanzuPortalStory, PortalPage, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type ImisanzuStoryProps = {
  lang: Lang;
  story: Resolved<ImisanzuPortalStory>;
  page: Resolved<PortalPage>;
  figures: Resolved<Figure>[];
};

/**
 * Imisanzu told as a story (9 Dec 2026, plan-B.md): your pension record, every employer and every month,
 * in your hands. After the hero (the real statement on a phone): the contribution record, one person's
 * months coloured by who paid them, the gap flagged (the key device); what else you do there, a screen
 * cell beside a compact list (S25 / S26); how to start (S70); the launch in the chief executive's words
 * and the pilot's figures (S44, S23). The route closes with the questions and the other portals.
 */
export function ImisanzuStory({ lang, story, page, figures }: ImisanzuStoryProps) {
  const { record, more, pilot } = story;
  return (
    <>
      <SectionBand
        id="record"
        heading={record.heading}
        lead={record.lead}
        layout="split"
        action={
          <QuietLink lang={lang} path={record.action.path}>
            {record.action.label}
          </QuietLink>
        }
      >
        <RecordGrid
          months={record.months}
          firstRow={record.firstRow}
          lastRow={record.lastRow}
          legend={record.key}
          gapTag={record.gapTag}
          window={record.window}
          nowLabel={record.nowLabel}
          label={record.heading}
        />
      </SectionBand>

      <SectionBand id="more" heading={more.heading} lead={more.lead}>
        <div className="site-more">
          <ScreenCell
            lang={lang}
            cell={{ id: "cell", title: more.cell.title, body: more.cell.body, screen: more.cell.screen, link: more.cell.link }}
            sizes="(min-width: 1248px) 1000px, (min-width: 1024px) 80vw, 150vw"
            className="site-r-card"
          />
          <CompactList items={more.items} label={more.listLabel} />
        </div>
      </SectionBand>

      {page.start.steps.length > 0 ? (
        <SectionBand id="get-started" heading={page.start.heading} lead={page.start.lead}>
          <NumberedSteps lang={lang} steps={page.start.steps} label={page.start.heading} />
        </SectionBand>
      ) : null}

      <SectionBand id="pilot" heading={pilot.heading} lead={pilot.lead} className="site-pilot">
        <PullQuote lang={lang} text={pilot.quote.text} who={pilot.quote.who} stamp={pilot.quote.stamp} />
        <NumberCells lang={lang} figures={figures} size={72} label={pilot.heading} />
      </SectionBand>
    </>
  );
}
