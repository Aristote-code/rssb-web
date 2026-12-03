import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { BigNumber } from "@/components/site/sections/big-number";
import { CompanyGrid } from "@/components/site/sections/company-grid";
import { DoorCards } from "@/components/site/sections/door-cards";
import { NumberStrip } from "@/components/site/sections/number-strip";
import { RankedList } from "@/components/site/sections/ranked-list";
import { SectionBand } from "@/components/site/sections/section-band";
import { SectorFilter } from "@/components/site/sections/sector-filter";
import { SeriesChart } from "@/components/site/sections/series-chart";
import { StackedBar } from "@/components/site/sections/stacked-bar";
import { StoryList } from "@/components/site/sections/story-list";
import { getFigures, getImpactOverview, getImpactPageUi, getInvestment, getPortfolioPage, getStories, getStoriesHub } from "@/lib/content";
import type { Lang } from "@/lib/i18n";

/*
 * The T6 page sections on sample data from the seed (the Impact pages), each named with its file, on
 * light and on dark where they are used on dark. Internal: the labels describe the system.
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

export async function ImpactSectionsDemo({ lang }: { lang: Lang }) {
  const [overview, investment, ui, figures, stories, hub, portfolio] = await Promise.all([
    getImpactOverview(lang),
    getInvestment(lang),
    getImpactPageUi(lang),
    getFigures(lang),
    getStories(lang),
    getStoriesHub(lang),
    getPortfolioPage(lang),
  ]);
  const big = figures.find((f) => f.id === "F-01");
  const three = ["F-01", "F-02", "F-09"].map((id) => figures.find((f) => f.id === id)!).filter(Boolean);
  const series = (id: string) => investment.series.find((s) => s.id === id);
  const list = portfolio.list;
  const labels = {
    filter: list.filterLabel,
    sector: list.sectorLabel,
    countOne: list.countOne,
    countOther: list.countOther,
    clearAll: list.clearLabel,
    empty: list.emptyLabel,
    position: list.positionLabel,
    since: list.sinceLabel,
  };
  const storyItems = stories.map((s) => ({ id: s.id, outcome: s.summary, who: s.who, role: s.role, topic: s.topic, topicId: s.topicId, date: s.date, path: `/impact/stories/${s.slug}` }));
  const storyLabels = {
    filter: hub.list.filterLabel,
    topic: hub.list.topicLabel,
    countOne: hub.list.countOne,
    countOther: hub.list.countOther,
    clearAll: hub.list.clearLabel,
    empty: hub.list.emptyLabel,
    read: hub.list.readLabel,
  };

  return (
    <>
      <Section tone="light" className="pb-0 md:pb-0">
        <Container>
          <h2 className="font-serif text-site-h2 text-primary">Impact sections (T6)</h2>
          <p className="pt-16 text-content-regular text-secondary">
            Typed, and empty-safe: each renders nothing without data. Sample data: the Impact overview, the investment collection and the stories.
          </p>
        </Container>
      </Section>

      <Label name="BigNumber" file="big-number.tsx" note="dark (the Impact hero) and light" />
      <SectionBand id="sg-big-dark" tone="dark" heading={overview.hero.title}>
        <BigNumber lang={lang} figure={big} line={overview.hero.bigNumber.line} link={overview.hero.bigNumber.link} />
      </SectionBand>
      <SectionBand id="sg-big" heading={overview.hero.title}>
        <BigNumber lang={lang} figure={big} />
      </SectionBand>

      <Label name="DoorCards" file="door-cards.tsx" />
      <SectionBand id="sg-doors" heading={overview.doors.heading}>
        <DoorCards lang={lang} items={overview.doors.items} figures={figures} />
      </SectionBand>

      <Label name="NumberStrip" file="number-strip.tsx" note="figures, sentences; light and dark" />
      <SectionBand id="sg-strip" tone="subtle" heading={overview.outcomes.heading}>
        <NumberStrip lang={lang} kind="figures" figures={three} />
        <NumberStrip lang={lang} kind="sentences" cells={overview.outcomes.cells} />
      </SectionBand>
      <SectionBand id="sg-strip-dark" tone="dark" heading={overview.outcomes.heading}>
        <NumberStrip lang={lang} kind="sentences" cells={overview.outcomes.cells} />
      </SectionBand>

      <Label name="SeriesChart and SeriesTable" file="series-chart.tsx" note="the design-system Chart + a stamped table" />
      <SectionBand id="sg-series" heading={ui.breadcrumbInvestment}>
        <SeriesChart lang={lang} series={series("total-assets")} labels={{ source: ui.sourceColumn }} />
      </SectionBand>

      <Label name="RankedList" file="ranked-list.tsx" />
      <SectionBand id="sg-ranked" tone="subtle" heading={series("returns")?.title ?? ""} layout="split">
        <RankedList lang={lang} series={series("returns")} />
      </SectionBand>

      <Label name="StackedBar" file="stacked-bar.tsx" note="light and dark" />
      <SectionBand id="sg-stacked" heading={ui.allocationLabel}>
        <StackedBar lang={lang} allocation={investment.allocation} label={ui.allocationLabel} />
      </SectionBand>
      <SectionBand id="sg-stacked-dark" tone="dark" heading={ui.allocationLabel}>
        <StackedBar lang={lang} allocation={investment.allocation} label={ui.allocationLabel} />
      </SectionBand>

      <Label name="CompanyGrid and SectorFilter" file="company-grid.tsx, sector-filter.tsx" note="compact preview, then the filter" />
      <SectionBand id="sg-companies" heading={list.heading}>
        <CompanyGrid lang={lang} companies={investment.companies.slice(0, 6)} variant="compact" />
        <SectorFilter lang={lang} sectors={investment.sectors.slice(0, 2)} companies={investment.companies} labels={labels} />
      </SectionBand>

      <Label name="StoryList" file="story-list.tsx" note="light and dark" />
      <SectionBand id="sg-stories" tone="subtle" heading={hub.list.heading}>
        <StoryList lang={lang} items={storyItems} topics={hub.topics.map((t) => ({ value: t.id, label: t.name }))} labels={storyLabels} />
      </SectionBand>
      <SectionBand id="sg-stories-dark" tone="dark" heading={hub.list.heading}>
        <StoryList lang={lang} filter={false} items={storyItems.slice(0, 3)} topics={[]} labels={storyLabels} />
      </SectionBand>
    </>
  );
}
