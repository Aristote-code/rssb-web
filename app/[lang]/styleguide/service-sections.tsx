import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { AtAGlance } from "@/components/site/sections/at-a-glance";
import { Checklist } from "@/components/site/sections/checklist";
import { MomentNav } from "@/components/site/sections/moment-nav";
import { SectionBand } from "@/components/site/sections/section-band";
import { StepList } from "@/components/site/sections/step-list";
import { TaskFilter } from "@/components/site/sections/task-filter";
import { TaskList } from "@/components/site/sections/task-list";
import { getAudiencePageUi, getAudiences, getLifeMoments, getSchemes, getServicePageUi, getServices, getServicesOverview } from "@/lib/content";
import type { Lang } from "@/lib/i18n";

/*
 * The T5 page sections on sample data from the seed (the service pages, the hubs and the life
 * moments), each named with its file, on light and on dark. Internal: the labels describe the system.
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

export async function ServiceSectionsDemo({ lang }: { lang: Lang }) {
  const [services, ui, audiences, moments, schemes, overview, audienceUi] = await Promise.all([
    getServices(lang),
    getServicePageUi(lang),
    getAudiences(lang),
    getLifeMoments(lang),
    getSchemes(lang),
    getServicesOverview(lang),
    getAudiencePageUi(lang),
  ]);
  const page = (id: string) => services.find((s) => s.id === id)!.page!;
  const pension = page("apply-old-age-pension");
  const mutuelle = page("join-and-pay-mutuelle");
  const contributions = page("check-contributions");
  const individuals = audiences.find((a) => a.id === "individuals")!.hub!;
  const tasks = individuals.tasks.items.map((t) => ({ id: t.path, title: t.title, description: t.description, path: t.path }));
  const navItems = moments.map((m) => ({ id: m.id, slug: m.slug, title: m.title, icon: m.icon }));
  const navLabels = { moments: audienceUi.momentsLabel, previous: audienceUi.previousLabel, next: audienceUi.nextLabel, current: audienceUi.currentLabel };
  const groups = (["individuals", "employers"] as const).map((id) => ({
    id: `sg-${id}`,
    heading: audiences.find((a) => a.id === id)!.hub!.hero.eyebrow,
    items: services
      .filter((s) => s.audience === id)
      .slice(0, 4)
      .map((s) => ({ id: s.id, title: s.title, description: s.summary, path: `/services/${s.audience}/${s.slug}`, schemeIds: s.schemeIds })),
  }));
  const list = overview.list;

  return (
    <>
      <Section tone="light" className="pb-0 md:pb-0">
        <Container>
          <h2 className="font-serif text-site-h2 text-primary">Service sections (T5)</h2>
          <p className="pt-16 text-content-regular text-secondary">
            Typed, and empty-safe: each renders nothing without data. Sample data: the service pages, the individuals hub and the life moments.
          </p>
        </Container>
      </Section>

      <Label name="AtAGlance and Checklist" file="at-a-glance.tsx, checklist.tsx" />
      <SectionBand id="sg-glance" heading={ui.beforeHeading} layout="split">
        <div className="flex flex-col gap-40">
          <AtAGlance lang={lang} id="sg-glance-panel" headingLevel={3} heading={ui.glanceHeading} items={pension.glance} />
          <Checklist lang={lang} items={pension.before?.items ?? []} />
        </div>
      </SectionBand>

      <Label name="StepList" file="step-list.tsx" note="one way with a screen; several ways as Tabs (arrow keys move between them)" />
      <SectionBand id="sg-steps" heading={ui.stepsHeading}>
        <StepList lang={lang} channels={contributions.steps?.channels ?? []} stepLabel={ui.stepLabel} channelsLabel={ui.channelsLabel} />
        <StepList lang={lang} channels={mutuelle.steps?.channels ?? []} stepLabel={ui.stepLabel} channelsLabel={ui.channelsLabel} />
      </SectionBand>

      <Label name="TaskList" file="task-list.tsx" note="ruled, two columns; a task without a page says so and goes nowhere" />
      <SectionBand id="sg-tasks" tone="subtle" heading={individuals.tasks.heading}>
        <TaskList lang={lang} items={tasks} comingLabel={ui.comingLabel} className="border-b border-default" />
      </SectionBand>

      <Label name="TaskFilter" file="task-filter.tsx" note="FilterBar by audience and scheme; a plain grouped list without scripts" />
      <SectionBand id="sg-filter" heading={list.heading}>
        <TaskFilter
          lang={lang}
          groups={groups}
          schemes={schemes.map((s) => ({ value: s.id, label: s.name }))}
          labels={{ filter: list.filterLabel, audience: list.audienceLabel, scheme: list.schemeLabel, countOne: list.countOne, countOther: list.countOther, clearAll: list.clearLabel, empty: list.emptyLabel, coming: list.comingLabel }}
        />
      </SectionBand>

      <Label name="MomentNav" file="moment-nav.tsx" note="line (on indigo, in a life-moment hero) and cards" />
      <SectionBand id="sg-moments-dark" tone="dark" heading={audienceUi.momentsLabel}>
        <MomentNav lang={lang} moments={navItems} currentId="saving-on-your-own" labels={navLabels} inverse />
        <AtAGlance lang={lang} id="sg-glance-dark" headingLevel={3} heading={ui.glanceHeading} items={mutuelle.glance} />
        <Checklist lang={lang} items={mutuelle.before?.items ?? []} />
        <TaskList lang={lang} items={tasks.slice(0, 4)} comingLabel={ui.comingLabel} />
      </SectionBand>
      <SectionBand id="sg-moments" heading={audienceUi.momentsLabel}>
        <MomentNav lang={lang} moments={navItems} currentId="saving-on-your-own" labels={navLabels} variant="cards" />
        <MomentNav lang={lang} moments={navItems} currentId="starting-work" labels={navLabels} variant="cards" />
      </SectionBand>
    </>
  );
}
