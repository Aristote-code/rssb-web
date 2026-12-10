import Image from "next/image";
import { CardName } from "@/components/site/blocks/arrow";
import { ScreenWell } from "@/components/site/blocks/screen-well";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Resolved, ServiceChannel, ServiceStep, StepVisual } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type StepListProps = {
  lang: Lang;
  channels: Resolved<ServiceChannel>[];
  /** "Step", read before each number. */
  stepLabel: string;
  /** Names the channel tabs for screen readers: "Ways to do it". */
  channelsLabel: string;
  /** The steps' heading level: 3 under a section's H2 (default). */
  headingLevel?: 3 | 4;
};

/**
 * One numbered step as a tint cell: the number at 14 in the secondary colour top-left, the action at
 * 18–20, a line or two. Where the step has a page, the whole cell is the link and the title carries the
 * arrow (the link's own words are read after it).
 */
function StepCell({ lang, step, index, stepLabel, headingLevel }: { lang: Lang; step: Resolved<ServiceStep>; index: number; stepLabel: string; headingLevel: 3 | 4 }) {
  const Heading = headingLevel === 3 ? "h3" : "h4";
  const inner = (
    <>
      <span className="text-caption-regular text-secondary">
        <span className="sr-only">{stepLabel} </span>
        {index + 1}
      </span>
      <Heading className="site-title-md text-primary">
        {step.link ? <CardName>{step.title}</CardName> : step.title} <CheckMark lang={lang} check={step.check} refId={step.ref} />
      </Heading>
      {step.body ? <p className="text-content-regular text-secondary">{step.body}</p> : null}
      {step.link ? <span className="sr-only">{step.link.label}</span> : null}
    </>
  );
  return (
    <li className="flex">
      {step.link ? (
        <SiteLink lang={lang} path={step.link.path} className="site-tint site-row-cell site-focus-inset group flex w-full flex-col gap-8">
          {inner}
        </SiteLink>
      ) : (
        <div className="site-tint site-row-cell flex w-full flex-col gap-8">{inner}</div>
      )}
    </li>
  );
}

/** The visual beside the steps: a product screen in a lit well on an ink card, or a photo at radius 24. */
function Visual({ visual }: { visual: Resolved<StepVisual> }) {
  if (visual.kind === "screen") {
    return (
      <div className="site-ink site-r-card p-8">
        <ScreenWell screen={visual.screen} sizes="(min-width: 1024px) 960px, 150vw" />
      </div>
    );
  }
  return (
    <div className="site-media-row site-r-card relative overflow-hidden bg-muted">
      <Image src={visual.image.src} alt={visual.image.alt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
    </div>
  );
}

/** One channel's steps, with its screen beside them from 1024 when it has one. */
function Channel({ lang, channel, stepLabel, headingLevel }: { lang: Lang; channel: Resolved<ServiceChannel>; stepLabel: string; headingLevel: 3 | 4 }) {
  const list = (
    <div className="flex min-w-0 flex-col gap-16">
      <ol className="site-tint-grid site-r-card">
        {channel.steps.map((step, i) => (
          <StepCell key={step.id} lang={lang} step={step} index={i} stepLabel={stepLabel} headingLevel={headingLevel} />
        ))}
      </ol>
      {channel.note ? (
        <p className="text-content-regular text-secondary">
          {channel.note.text} <CheckMark lang={lang} check={channel.note.check} refId={channel.note.ref} />
        </p>
      ) : null}
    </div>
  );
  if (!channel.visual) return list;
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-24">
      <div className="min-w-0 lg:w-1/2">{list}</div>
      <div className="site-sticky-head min-w-0 lg:w-1/2">
        <Visual visual={channel.visual} />
      </div>
    </div>
  );
}

/**
 * A task's steps (8 Dec 2026): numbered tint cells in one clipped object, one action each. When the
 * library gives more than one way to do it (Online, By phone, At a branch) each way is a tab (the
 * design-system Tabs: arrow keys move between them). A product screen sits beside the steps that have
 * one, in a lit well on ink. Renders nothing without steps.
 */
export function StepList({ lang, channels, stepLabel, channelsLabel, headingLevel = 3 }: StepListProps) {
  const ways = channels.filter((c) => c.steps.length > 0);
  if (ways.length === 0) return null;
  if (ways.length === 1) return <Channel lang={lang} channel={ways[0]} stepLabel={stepLabel} headingLevel={headingLevel} />;
  return (
    <Tabs defaultValue={ways[0].id}>
      <TabsList aria-label={channelsLabel}>
        {ways.map((c) => (
          <TabsTrigger key={c.id} value={c.id}>
            {c.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {ways.map((c) => (
        <TabsContent key={c.id} value={c.id} className="pt-24">
          <Channel lang={lang} channel={c} stepLabel={stepLabel} headingLevel={headingLevel} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
