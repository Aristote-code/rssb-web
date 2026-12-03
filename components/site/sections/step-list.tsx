import Image from "next/image";
import { CheckMark } from "@/components/site/check-mark";
import { ScreenTile } from "@/components/site/media/screen-crop";
import { SiteLink } from "@/components/site/site-link";
import { Link } from "@/components/ui/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Resolved, ServiceChannel, ServiceStep, StepVisual } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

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

/** One numbered step: a ringed number, one action, a line or two, and the page that does it. */
function StepRow({ lang, step, index, stepLabel, headingLevel }: { lang: Lang; step: Resolved<ServiceStep>; index: number; stepLabel: string; headingLevel: 3 | 4 }) {
  const Heading = headingLevel === 3 ? "h3" : "h4";
  return (
    <li className="flex gap-16 border-t border-default py-24 first:border-t-0 first:pt-0 md:gap-24">
      <span className="site-step-number flex shrink-0 items-center justify-center rounded-full text-content-accent text-primary">
        <span className="sr-only">{stepLabel} </span>
        {index + 1}
      </span>
      <div className="flex min-w-0 flex-col gap-8 pt-4">
        <Heading className="text-highlight-medium text-primary">
          {step.title} <CheckMark lang={lang} check={step.check} refId={step.ref} />
        </Heading>
        {step.body ? <p className="text-content-regular text-secondary">{step.body}</p> : null}
        {step.link ? (
          <Link asChild variant="standalone" size="sm" arrow="forward" className="mt-4">
            <SiteLink lang={lang} path={step.link.path}>
              {step.link.label}
            </SiteLink>
          </Link>
        ) : null}
      </div>
    </li>
  );
}

/** The visual beside the steps: a product screen on its tile, or a photo or graphic. */
function Visual({ visual }: { visual: Resolved<StepVisual> }) {
  if (visual.kind === "screen") {
    return <ScreenTile screen={visual.screen} className="site-shot-step rounded-xl" sizes="(min-width: 1024px) 1080px, 1080px" />;
  }
  return (
    <div className="site-media-row relative overflow-hidden rounded-xl bg-muted">
      <Image src={visual.image.src} alt={visual.image.alt} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
    </div>
  );
}

/** One channel's steps, with its screen beside them from 1024 when it has one. */
function Channel({ lang, channel, stepLabel, headingLevel }: { lang: Lang; channel: Resolved<ServiceChannel>; stepLabel: string; headingLevel: 3 | 4 }) {
  const list = (
    <div className="flex min-w-0 flex-col gap-24">
      <ol className="flex flex-col">
        {channel.steps.map((step, i) => (
          <StepRow key={step.id} lang={lang} step={step} index={i} stepLabel={stepLabel} headingLevel={headingLevel} />
        ))}
      </ol>
      {channel.note ? (
        <p className="border-t border-default pt-16 text-caption-regular text-secondary">
          {channel.note.text} <CheckMark lang={lang} check={channel.note.check} refId={channel.note.ref} />
        </p>
      ) : null}
    </div>
  );
  if (!channel.visual) return list;
  return (
    <div className="flex flex-col gap-40 lg:flex-row lg:items-start lg:gap-64">
      <div className="min-w-0 lg:w-1/2">{list}</div>
      <div className="site-sticky-head min-w-0 lg:w-1/2">
        <Visual visual={channel.visual} />
      </div>
    </div>
  );
}

/**
 * A task's steps (PATTERNS T3): numbered rows, one action each. When the library gives more than one
 * way to do it (Online, By phone, At a branch) each way is a tab (the design-system Tabs: arrow keys
 * move between them). A product screen sits beside the steps that have one. Renders nothing without
 * steps.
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
        <TabsContent key={c.id} value={c.id} className={cn("pt-24")}>
          <Channel lang={lang} channel={c} stepLabel={stepLabel} headingLevel={headingLevel} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
