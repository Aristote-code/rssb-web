import Image from "next/image";
import type * as React from "react";
import { Container } from "@/components/site/container";
import { SiteLink } from "@/components/site/site-link";
import { BreadcrumbItem, Breadcrumbs } from "@/components/ui/breadcrumbs";
import type { ImageRef, LinkRef, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type LifeHeroProps = {
  lang: Lang;
  breadcrumbs: Resolved<LinkRef>[];
  /** The stage's name, over the headline: "Retiring". */
  eyebrow: string;
  title: string;
  lead: string;
  image: Resolved<ImageRef>;
  /** The lifeline (MomentNav, variant line). */
  line: React.ReactNode;
};

/**
 * A life-moment hero (dark, SITEMAP T6): the homepage lifeline carried on, with this stage's node
 * filled and the stages either side linked; then a plain headline about the moment on the left and a
 * real photograph on the right half. The nav runs over it, transparent, until the page scrolls.
 */
export function LifeHero({ lang, breadcrumbs, eyebrow, title, lead, image, line }: LifeHeroProps) {
  return (
    <section data-theme="dark" aria-labelledby="page-title" className="site-hero bg-page bg-gradient-guide text-primary">
      <Container className="flex flex-col gap-48">
        <div className="flex flex-col gap-24">
          <Breadcrumbs parentsOnly>
            {breadcrumbs.map((crumb) => (
              <BreadcrumbItem key={crumb.path} asChild>
                <SiteLink lang={lang} path={crumb.path}>
                  {crumb.label}
                </SiteLink>
              </BreadcrumbItem>
            ))}
          </Breadcrumbs>
          {line}
        </div>
        <div className="flex flex-col gap-40 lg:flex-row lg:items-center lg:gap-64">
          <div className="flex min-w-0 flex-col gap-16 lg:w-1/2">
            <p className="text-highlight-medium text-secondary">{eyebrow}</p>
            <h1 id="page-title" className="font-serif text-site-h1 text-primary">
              {title}
            </h1>
            <p className="site-measure text-site-lead text-secondary">{lead}</p>
          </div>
          <figure className="flex min-w-0 flex-col gap-8 lg:w-1/2">
            <div className="site-media-row relative overflow-hidden rounded-xl">
              <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
            </div>
            {image.credit ? <figcaption className="font-mono text-site-stamp text-muted">{image.credit}</figcaption> : null}
          </figure>
        </div>
      </Container>
    </section>
  );
}
