import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import { ChapterEvidence } from "@/components/site/story/chapter-evidence";
import { GlowPictogram } from "@/components/site/story/glow-pictogram";
import { Numeral } from "@/components/site/story/numeral";
import type { Resolved, StoryChapter } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/* The stage's field: one quiet indigo bloom from the top left. */
const STAGE = "site-field site-field-indigo site-field-from-top-left site-field-subtle site-r-card";

/**
 * Chapters beside a sticky stage (Framer S20, 8 Dec 2026). From 1024 the stage (5/12, ink, 560 tall)
 * stays in view under the bar and shows the chapter at the centre of the viewport: its 3D object at
 * 240 with a strong glow, its number at 128 and what it counts, and "1 / 6". The chapters (7/12) each
 * take about half the viewport, words at the top and a small evidence picture under them, so the next
 * one shows below; the active one is at full strength, the others at 35%
 * (components/site/story/story-motion.tsx). The stage and the pictures are decorative: each chapter
 * says its number in words for screen readers. Phones: no stage; each chapter carries its own ink
 * panel, and its picture under its words.
 */
export function Chapters({ lang, chapters, label }: { lang: Lang; chapters: Resolved<StoryChapter>[]; label: string }) {
  if (chapters.length === 0) return null;
  return (
    <div className="site-chapters" data-chapters>
      <div className={`site-chapters-stage ${STAGE}`} aria-hidden="true">
        {chapters.map((chapter, i) => (
          <div key={chapter.id} className="site-scene" data-scene data-active={i === 0 ? "" : undefined}>
            <GlowPictogram name={chapter.pictogram} surface="ink" strength="strong" sizes="240px" className="site-scene-art" />
            <Numeral value={chapter.numeral.value} tone="ink" size={128} />
            <p className="text-site-lead site-on-dark-soft">{chapter.numeral.label}</p>
          </div>
        ))}
        <p className="site-scene-progress site-on-dark-soft" data-chapter-counter>
          {`1 / ${chapters.length}`}
        </p>
      </div>
      <ol className="flex flex-col gap-48 lg:gap-0" aria-label={label}>
        {chapters.map((chapter, i) => (
          <li key={chapter.id} className="site-chapter" data-chapter data-active={i === 0 ? "" : undefined}>
            <div className={`site-chapter-panel ${STAGE.replace(" site-field-subtle", "")}`} aria-hidden="true">
              <GlowPictogram name={chapter.pictogram} surface="ink" sizes="120px" className="site-chapter-panel-art" />
              <div className="flex min-w-0 flex-col gap-8">
                <Numeral value={chapter.numeral.value} tone="ink" size={96} />
                <p className="text-content-regular site-on-dark-soft">{chapter.numeral.label}</p>
              </div>
            </div>
            <h3 className="site-title-lg text-primary">
              {chapter.title} <CheckMark lang={lang} check={chapter.check} refId={chapter.ref} />
            </h3>
            <p className="sr-only">
              {chapter.numeral.value} {chapter.numeral.label}
            </p>
            <p className="site-measure text-site-lead text-secondary">{chapter.body}</p>
            <QuietStamp lang={lang} asAt={chapter.stamp.asAt} source={chapter.stamp.source} sourceLong={chapter.stamp.sourceLong} check={chapter.stamp.check} tone="light" />
            {chapter.evidence ? <ChapterEvidence evidence={chapter.evidence} /> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
