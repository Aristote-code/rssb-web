import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { BeforeAfter } from "@/components/site/sections/before-after";
import { ChipList } from "@/components/site/sections/chip-list";
import { MilestoneLine } from "@/components/site/sections/milestone-line";
import { PageHero } from "@/components/site/sections/page-hero";
import { RoleGrid } from "@/components/site/sections/role-grid";
import { ScreenShowcase } from "@/components/site/sections/screen-showcase";
import { SectionBand } from "@/components/site/sections/section-band";
import { VideoRow } from "@/components/site/sections/video-row";
import { getPortals, getPortalsOverview } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";

/*
 * The T4 page sections on sample data from the seed (the portal pages), each named with its file, on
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

export async function PortalSectionsDemo({ lang }: { lang: Lang }) {
  const [portals, overview] = await Promise.all([getPortals(lang), getPortalsOverview(lang)]);
  const by = (id: string) => portals.find((p) => p.id === id)!.page!;
  const ishema = by("ishema");
  const kwivuza = by("kwivuza");
  const ejoheza = by("ejoheza");
  const play = getDictionary(lang).play;

  return (
    <>
      <Section tone="light" className="pb-0 md:pb-0">
        <Container>
          <h2 className="font-serif text-site-h2 text-primary">Portal sections (T4)</h2>
          <p className="pt-16 text-content-regular text-secondary">
            Product screens are cropped, never shrunk below three quarters of their size. Sample data: the portal pages.
          </p>
        </Container>
      </Section>

      <Label name="PageHero with a product screen" file="page-hero.tsx, media/screen-crop.tsx" note="the screen rises from the foot of the band" />
      <div className="pt-24">
        <PageHero
          lang={lang}
          id="sg-portal-hero"
          titleAs="h2"
          underNav={false}
          eyebrow={`Ishema · ${ishema.hero.eyebrow}`}
          title={ishema.hero.title}
          lead={ishema.hero.lead}
          actions={[{ label: "Sign in to Ishema", path: "https://ishema.rssb.rw" }, { label: ishema.hero.featuresLabel, path: "#sg-showcase" }]}
          screen={ishema.hero.screen}
        />
      </div>

      <Label name="BeforeAfter" file="before-after.tsx" note="rows; figures" />
      <SectionBand id="sg-before-after" tone="subtle" heading={ishema.beforeAfter.heading}>
        <BeforeAfter lang={lang} items={ishema.beforeAfter.items} beforeLabel={ishema.beforeAfter.beforeLabel} afterLabel={ishema.beforeAfter.afterLabel} />
        <BeforeAfter lang={lang} items={overview.change.items} beforeLabel={overview.change.beforeLabel} afterLabel={overview.change.afterLabel} layout="figures" />
      </SectionBand>

      <Label name="ScreenShowcase" file="screen-showcase.tsx, screen-showcase-list.tsx" note="sticky list from 1024 with three or more; side by side with one or two" />
      <SectionBand id="sg-showcase" heading={ishema.features.heading}>
        <ScreenShowcase lang={lang} items={ishema.features.items.slice(0, 3)} listLabel={ishema.features.listLabel} />
        <ScreenShowcase lang={lang} items={kwivuza.features.items} listLabel={kwivuza.features.listLabel} />
      </SectionBand>

      <Label name="RoleGrid" file="role-grid.tsx" note="four and six roles" />
      <SectionBand id="sg-roles" tone="subtle" heading={ishema.roles.heading}>
        <RoleGrid lang={lang} roles={ishema.roles.items} />
        <RoleGrid lang={lang} roles={kwivuza.roles.items} />
      </SectionBand>

      <Label name="ChipList" file="chip-list.tsx" />
      <SectionBand id="sg-chips" heading={ishema.worksWith.heading} layout="split">
        <ChipList lang={lang} groups={ishema.worksWith.groups} />
      </SectionBand>

      <Label name="On a dark band" file="video-row.tsx, milestone-line.tsx, role-grid.tsx, chip-list.tsx, before-after.tsx" />
      {ishema.videos ? (
        <SectionBand id="sg-dark-videos" tone="dark" heading={ishema.videos.heading}>
          <VideoRow lang={lang} videos={ishema.videos.items} playLabel={play} />
        </SectionBand>
      ) : null}
      {ejoheza.videos ? (
        <SectionBand id="sg-dark-video" tone="dark" heading={ejoheza.videos.heading}>
          <VideoRow lang={lang} videos={ejoheza.videos.items} playLabel={play} />
        </SectionBand>
      ) : null}
      <SectionBand id="sg-dark-milestones" tone="dark" heading={overview.milestones.heading}>
        <MilestoneLine lang={lang} items={overview.milestones.items} regionLabel={overview.milestones.heading} inverse />
      </SectionBand>
      <SectionBand id="sg-dark-roles" tone="dark" heading={kwivuza.roles.heading}>
        <RoleGrid lang={lang} roles={kwivuza.roles.items} />
        <ChipList lang={lang} groups={kwivuza.worksWith.groups} />
        <BeforeAfter lang={lang} items={kwivuza.beforeAfter.items.slice(0, 2)} beforeLabel={kwivuza.beforeAfter.beforeLabel} afterLabel={kwivuza.beforeAfter.afterLabel} />
      </SectionBand>
    </>
  );
}
