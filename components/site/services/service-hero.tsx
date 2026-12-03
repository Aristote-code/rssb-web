import type * as React from "react";
import { Container } from "@/components/site/container";
import { SiteLink } from "@/components/site/site-link";
import { BreadcrumbItem, Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import type { LinkRef, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type ServiceHeroProps = {
  lang: Lang;
  breadcrumbs: Resolved<LinkRef>[];
  /** Who the task is for: "For individuals". */
  audience: string;
  title: string;
  outcome: string;
  /** The primary action, then the quieter second way in. */
  actions: React.ReactNode;
  /** The At a glance panel. */
  glance: React.ReactNode;
};

/**
 * A service page's hero (PATTERNS T3), light and calm: the trail, who it is for, the task as the H1
 * in the person's words, the result in one line and the place to do it; the facts panel on the right
 * from 1024, under the action on phones and tablets. The nav stays solid over it.
 */
export function ServiceHero({ lang, breadcrumbs, audience, title, outcome, actions, glance }: ServiceHeroProps) {
  return (
    <section data-theme="light" aria-labelledby="page-title" className="site-section site-service-hero bg-page text-primary">
      <Container className="flex flex-col gap-40 lg:flex-row lg:items-start lg:justify-between lg:gap-64">
        <div className="flex min-w-0 flex-col gap-24 lg:w-7/12">
          <Breadcrumbs parentsOnly>
            {breadcrumbs.map((crumb) => (
              <BreadcrumbItem key={crumb.path} asChild>
                <SiteLink lang={lang} path={crumb.path}>
                  {crumb.label}
                </SiteLink>
              </BreadcrumbItem>
            ))}
          </Breadcrumbs>
          <div className="flex flex-col gap-16">
            <p className="flex">
              <Badge variant="neutral" size="md">
                {audience}
              </Badge>
            </p>
            <h1 id="page-title" className="site-measure font-serif text-site-h1 text-primary">
              {title}
            </h1>
            <p className="site-measure text-site-lead text-secondary">{outcome}</p>
          </div>
          {actions}
        </div>
        <div className="min-w-0 lg:w-5/12">{glance}</div>
      </Container>
    </section>
  );
}
