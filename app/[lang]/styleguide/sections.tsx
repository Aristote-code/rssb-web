import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { DocumentList } from "@/components/site/sections/document-list";
import { Faq } from "@/components/site/sections/faq";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { FeatureRows } from "@/components/site/sections/feature-rows";
import { FigureRows } from "@/components/site/sections/figure-rows";
import { NoticeBar } from "@/components/site/sections/notice-bar";
import { PageHero } from "@/components/site/sections/page-hero";
import { RatesTable } from "@/components/site/sections/rates-table";
import { SectionBand } from "@/components/site/sections/section-band";
import { StepsStrip } from "@/components/site/sections/steps-strip";
import { StoryFeature } from "@/components/site/sections/story-feature";
import { TrendBars } from "@/components/site/sections/trend-bars";
import { getFigures, getSchemePageUi, getSchemes, getStories } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";

/*
 * The T3 page sections on sample data from the seed (the scheme pages), each named with its file, on
 * light and on dark. Internal: the labels describe the system.
 */

function Label({ name, file, note }: { name: string; file: string; note?: string }) {
  return (
    <Container className="flex flex-col gap-4 pt-64">
      <p className="text-highlight-medium text-primary">{name}</p>
      <p className="font-mono text-site-stamp text-muted">
        components/site/sections/{file}
        {note ? ` · ${note}` : ""}
      </p>
    </Container>
  );
}

export async function SectionsDemo({ lang }: { lang: Lang }) {
  const [schemes, ui, stories] = await Promise.all([getSchemes(lang), getSchemePageUi(lang), getStories(lang)]);
  const by = (id: string) => schemes.find((s) => s.id === id)!;
  const pension = by("pension");
  const maternity = by("maternity-leave");
  const medical = by("medical");
  const mutuelle = by("mutuelle");
  const ejoheza = by("ejoheza");
  const figures = await getFigures(lang, pension.page.numbers.figureIds);
  const story = stories.find((s) => s.id === "S-11");
  const play = getDictionary(lang).play;
  const links = schemes.filter((s) => s.id !== "pension").map((s) => ({ id: s.id, title: s.name, line: s.outcome, path: `/schemes/${s.slug}`, pictogram: s.pictogram }));

  return (
    <>
      <Section tone="light" className="pb-0 md:pb-0">
        <Container>
          <h2 className="font-serif text-site-h2 text-primary">Page sections (T3)</h2>
          <p className="pt-16 text-content-regular text-secondary">
            Each section takes typed data, renders nothing when its data is empty, and reads its tone from the band it sits in. Sample data: the scheme pages.
          </p>
        </Container>
      </Section>

      <Label name="PageHero, dark" file="page-hero.tsx" note="breadcrumbs, pictogram and name, H1, lead, two actions, photo" />
      <div className="pt-24">
        <PageHero
          lang={lang}
          id="sg-hero"
          titleAs="h2"
          underNav={false}
          breadcrumbs={[
            { label: ui.breadcrumbHome, path: "/" },
            { label: ui.breadcrumbSchemes, path: "/schemes" },
          ]}
          pictogram={pension.pictogram}
          eyebrow={pension.name}
          title={pension.page.hero.title}
          lead={pension.page.hero.lead}
          actions={pension.page.hero.actions}
          image={pension.page.hero.image}
        />
      </div>
      <Label name="PageHero, light" file="page-hero.tsx" note="tone light, no photo" />
      <PageHero lang={lang} id="sg-hero-light" titleAs="h2" tone="light" title={maternity.page.hero.title} lead={maternity.page.hero.lead} actions={maternity.page.hero.actions} pictogram={maternity.pictogram} eyebrow={maternity.name} />

      <Label name="NoticeBar" file="notice-bar.tsx" />
      <NoticeBar lang={lang} notice={pension.page.notice} label={ui.noticeLabel} />

      <Label name="FigureRows in a split SectionBand" file="figure-rows.tsx, section-band.tsx" />
      <SectionBand id="sg-numbers" heading={pension.page.numbers.heading} layout="split">
        <FigureRows lang={lang} figures={figures} />
      </SectionBand>

      <Label name="FeatureGrid" file="feature-grid.tsx" note="three or four across" />
      <SectionBand id="sg-who" tone="subtle" heading={medical.page.audience.heading}>
        <FeatureGrid lang={lang} items={medical.page.audience.items} />
      </SectionBand>

      <Label name="FeatureRows" file="feature-rows.tsx, diagram.tsx" note="photo, weeks diagram, split diagram, no visual" />
      <SectionBand id="sg-rows" heading={maternity.page.benefits.heading}>
        <FeatureRows lang={lang} rows={[pension.page.benefits.rows[0], maternity.page.benefits.rows[0], medical.page.benefits.rows[0], pension.page.benefits.rows[2]]} />
      </SectionBand>

      <Label name="RatesTable" file="rates-table.tsx, bars.tsx" note="with a timeline; a text table" />
      <SectionBand id="sg-rates" tone="subtle" heading={pension.page.contributions.heading}>
        <RatesTable lang={lang} table={pension.page.contributions.tables[0]} />
        <RatesTable lang={lang} table={mutuelle.page.contributions.tables[0]} />
      </SectionBand>

      <Label name="StepsStrip" file="steps-strip.tsx" />
      <SectionBand id="sg-steps" heading={pension.page.howTo.heading}>
        <StepsStrip lang={lang} steps={pension.page.howTo.steps} stepLabel={ui.stepLabel} />
      </SectionBand>

      <Label name="StoryFeature" file="story-feature.tsx" note="shared with the homepage" />
      {story ? (
        <SectionBand id="sg-story" tone="subtle" heading={pension.page.proof?.heading ?? ""}>
          <StoryFeature
            lang={lang}
            playLabel={play}
            story={{ id: "sg", topic: story.topic, title: story.summary, body: story.body, who: story.who, role: story.role, date: story.date, source: story.source, check: story.check, videoId: story.videoId, videoTitle: story.videoTitle, poster: story.poster }}
          />
        </SectionBand>
      ) : null}

      <Label name="TrendBars" file="trend-bars.tsx" />
      {mutuelle.page.trend ? (
        <SectionBand id="sg-trend" heading={mutuelle.page.trend.heading} lead={mutuelle.page.trend.lead} layout="split">
          <TrendBars lang={lang} bars={mutuelle.page.trend.bars} stamp={mutuelle.page.trend.stamp} note={mutuelle.page.trend.note} />
        </SectionBand>
      ) : null}

      <Label name="DocumentList" file="document-list.tsx" />
      <SectionBand id="sg-docs" tone="subtle" heading={pension.page.documents.heading}>
        <DocumentList lang={lang} items={pension.page.documents.items} />
      </SectionBand>

      <Label name="FAQ" file="faq.tsx" note="Accordion, 648 reading column" />
      <SectionBand id="sg-faq" heading={ejoheza.page.faq.heading} layout="split">
        <Faq lang={lang} items={ejoheza.page.faq.items} />
      </SectionBand>

      <Label name="CrossLinks" file="cross-links.tsx" />
      <SectionBand id="sg-links" tone="subtle" heading={pension.page.related.heading}>
        <CrossLinks lang={lang} links={links} />
      </SectionBand>

      <Label name="On a dark band" file="section-band.tsx" note="tone dark: figures, grid, steps, documents, questions, bars, story card" />
      <SectionBand id="sg-dark-numbers" tone="dark" heading={pension.page.numbers.heading} layout="split">
        <FigureRows lang={lang} figures={figures.slice(0, 2)} />
      </SectionBand>
      <SectionBand id="sg-dark-grid" tone="dark" heading={pension.page.audience.heading}>
        <FeatureGrid lang={lang} items={pension.page.audience.items} />
        <StepsStrip lang={lang} steps={pension.page.howTo.steps} stepLabel={ui.stepLabel} />
        <DocumentList lang={lang} items={pension.page.documents.items.slice(0, 2)} />
      </SectionBand>
      <SectionBand id="sg-dark-faq" tone="dark" heading={pension.page.faq.heading} layout="split">
        <Faq lang={lang} items={pension.page.faq.items.slice(0, 4)} />
      </SectionBand>
      {mutuelle.page.trend ? (
        <SectionBand id="sg-dark-trend" tone="dark" heading={mutuelle.page.trend.heading} layout="split">
          <TrendBars lang={lang} bars={mutuelle.page.trend.bars} stamp={mutuelle.page.trend.stamp} note={mutuelle.page.trend.note} />
        </SectionBand>
      ) : null}
      {story ? (
        <SectionBand id="sg-dark-story" tone="dark" heading={pension.page.proof?.heading ?? ""}>
          <StoryFeature
            lang={lang}
            playLabel={play}
            story={{ id: "sg-dark", topic: story.topic, title: story.summary, body: story.body, who: story.who, role: story.role, date: story.date, source: story.source, check: story.check, videoId: story.videoId, videoTitle: story.videoTitle, poster: story.poster }}
          />
        </SectionBand>
      ) : null}
      <Section tone="light">
        <Container>
          <p className="text-content-regular text-secondary">
            HelpBand: the footer opens with the help band on every page (components/site/shell/site-footer.tsx), so pages do not repeat it.
          </p>
        </Container>
      </Section>
    </>
  );
}
