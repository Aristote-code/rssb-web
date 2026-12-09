import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { Untangle } from "@/components/site/portals/untangle";
import { SectionBand } from "@/components/site/sections/section-band";
import { StoryFeature } from "@/components/site/sections/story-feature";
import { ReportCards } from "@/components/site/story/field-card";
import { NumberedSteps } from "@/components/site/story/numbered-steps";
import { ScreenCells } from "@/components/site/story/screen-cells";
import { VideoRows } from "@/components/site/story/video-rows";
import type { Figure, IshemaPortalStory, PortalPage, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type IshemaStoryProps = {
  lang: Lang;
  story: Resolved<IshemaPortalStory>;
  page: Resolved<PortalPage>;
  figures: Resolved<Figure>[];
  playLabel: string;
  newTabLabel: string;
};

/**
 * Ishema told as a story (9 Dec 2026, plan-B.md): an employer's monthly filing used to take 23 manual
 * steps; now the payroll goes up once, Ishema works out every scheme and PAYE, and you pay. After the
 * hero (the payroll upload, wide): the untangle, the old knotted path over the straight one (the key
 * device); Ishema in figures, three plain ink report cards (S57; the page's gradients are spent on the
 * untangle); what you do there, a ruled bento of six where the two screens each take a whole row and the
 * words-only cells share rows with each other, so no cell is taller than its content (S22; the empty
 * employee list is left out: in a vignette only its blank top-left shows); the launch film with the three Kinyarwanda
 * guides as rows (S13, S54); how to start (S70). The route closes with the questions and the other
 * portals.
 */
export function IshemaStory({ lang, story, page, figures, playLabel, newTabLabel }: IshemaStoryProps) {
  const { untangle, bento, watch } = story;
  return (
    <>
      <SectionBand id="untangle" heading={untangle.heading} lead={untangle.lead}>
        <Untangle before={untangle.before} after={untangle.after} label={untangle.heading} />
        <div className="site-untangle-result">
          <p className="text-content-accent text-primary">{untangle.result.text}</p>
          <QuietStamp lang={lang} asAt={untangle.result.stamp.asAt} source={untangle.result.stamp.source} sourceLong={untangle.result.stamp.sourceLong} check={untangle.result.stamp.check} tone="light" />
        </div>
      </SectionBand>

      <SectionBand id="figures" heading={story.figures.heading} lead={story.figures.lead}>
        <ReportCards lang={lang} figures={figures} label={story.figures.heading} />
      </SectionBand>

      <SectionBand id="features" heading={bento.heading} lead={bento.lead}>
        <ScreenCells lang={lang} cells={bento.cells} full={["compliance", "register", "works-with"]} label={bento.heading} />
      </SectionBand>

      <SectionBand id="watch" heading={watch.heading} lead={watch.lead}>
        <div className="site-watch">
          <StoryFeature
            lang={lang}
            playLabel={playLabel}
            story={{
              id: `film-${watch.feature.id}`,
              topic: watch.topic,
              title: watch.feature.about,
              date: watch.feature.date,
              source: watch.source,
              check: false,
              videoId: watch.feature.id,
              videoTitle: watch.feature.title,
              poster: watch.feature.poster,
            }}
          />
          {watch.rows && watch.rows.length > 0 ? <VideoRows videos={watch.rows} label={watch.rowsLabel ?? watch.heading} newTabLabel={newTabLabel} /> : null}
        </div>
      </SectionBand>

      {page.start.steps.length > 0 ? (
        <SectionBand id="get-started" heading={page.start.heading} lead={page.start.lead}>
          <NumberedSteps lang={lang} steps={page.start.steps} label={page.start.heading} />
        </SectionBand>
      ) : null}
    </>
  );
}
