import type * as React from "react";
import { HeroCrumbs } from "@/components/site/blocks/hero-crumbs";
import { ScreenWell } from "@/components/site/blocks/screen-well";
import { Container } from "@/components/site/container";
import type { LinkRef, ProductScreen, Resolved } from "@/content/types";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

type ServiceHeroProps = {
  lang: Lang;
  breadcrumbs: Resolved<LinkRef>[];
  /** Who the task is for: "For individuals" (already the trail's last step, so not repeated). */
  audience: string;
  title: string;
  outcome: string;
  /** The primary action, then the quieter second way in. */
  actions: React.ReactNode;
  /** The At a glance panel. */
  glance: React.ReactNode;
  /** Where the task happens in a portal: that portal's screen, a vignette in a lit well across the hero's foot. */
  screen?: Resolved<ProductScreen>;
};

/**
 * A service page's hero on the stage (8 Dec 2026): the trail, the task as the H1 in the person's
 * words, the result in one line under it and the place to do it; the facts panel on the right from
 * 1024 (soft cells on the stage), under the action on phones and tablets. Where the task happens in a
 * portal, that portal's screen hangs off the hero's foot into the white page (rollout B, 8 Dec 2026).
 */
export function ServiceHero({ lang, breadcrumbs, title, outcome, actions, glance, screen }: ServiceHeroProps) {
  return (
    <section data-theme="dark" aria-labelledby="page-title" className={cn("site-hero site-page-hero text-primary", screen && "pb-0 md:pb-0")}>
      <Container className="site-enter flex flex-col gap-40 lg:flex-row lg:items-start lg:justify-between lg:gap-64">
        <div className="flex min-w-0 flex-col gap-24 lg:w-7/12">
          <HeroCrumbs lang={lang} trail={breadcrumbs} />
          <div className="flex flex-col gap-16 md:gap-24">
            <h1 id="page-title" className="site-measure text-site-h1 site-on-dark">
              {title}
            </h1>
            <p className="site-measure text-site-lead site-on-dark-soft">{outcome}</p>
          </div>
          <div className="pt-8">{actions}</div>
        </div>
        <div className="min-w-0 lg:w-5/12">{glance}</div>
      </Container>
      {screen ? (
        <div className="site-hero-foot pt-48 md:pt-64">
          <Container>
            <ScreenWell screen={screen} card priority className="site-hero-well" sizes="(min-width: 1248px) 1400px, 150vw" phoneSizes="(min-width: 768px) 320px, 60vw" />
          </Container>
        </div>
      ) : null}
    </section>
  );
}
