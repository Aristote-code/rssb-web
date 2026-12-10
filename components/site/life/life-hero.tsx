import Image from "next/image";
import type * as React from "react";
import { HeroCrumbs } from "@/components/site/blocks/hero-crumbs";
import { Container } from "@/components/site/container";
import type { ImageRef, LinkRef, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type LifeHeroProps = {
  lang: Lang;
  breadcrumbs: Resolved<LinkRef>[];
  /** The stage's name: "Retiring". Closes the breadcrumb as the current page. */
  eyebrow: string;
  title: string;
  lead: string;
  image: Resolved<ImageRef>;
  /** The photo's CSS object-position, where its subject is off-centre (the centre by default). */
  position?: string;
  /** The lifeline (MomentNav, variant line). */
  line: React.ReactNode;
};

/**
 * A life-moment hero on the stage (8 Dec 2026): the trail ending at the stage's name, the homepage
 * lifeline carried on with this stage's node filled, the H1 and the lead under it, then the moment's
 * photograph as a radius-24 picture across the stage's foot.
 */
export function LifeHero({ lang, breadcrumbs, eyebrow, title, lead, image, position, line }: LifeHeroProps) {
  return (
    <section data-theme="dark" aria-labelledby="page-title" className="site-hero site-page-hero pb-0 text-primary md:pb-0">
      <Container className="site-enter flex flex-col gap-24">
        <HeroCrumbs lang={lang} trail={breadcrumbs} current={eyebrow} />
        <div className="pb-8">{line}</div>
        <div className="flex flex-col gap-16 md:gap-24">
          <h1 id="page-title" className="site-measure-hero text-site-h1 site-on-dark">
            {title}
          </h1>
          <p className="site-measure text-site-lead site-on-dark-soft">{lead}</p>
        </div>
      </Container>
      <div className="site-hero-foot pt-48 md:pt-64">
        <Container>
          <div className="site-hero-photo site-r-card relative overflow-hidden bg-muted">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 1248px) 1200px, 100vw"
              className="object-cover"
              style={position ? { objectPosition: position } : undefined}
            />
          </div>
        </Container>
      </div>
    </section>
  );
}
