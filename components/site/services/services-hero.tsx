import { Container } from "@/components/site/container";
import { HeroSearch } from "@/components/site/home/hero-search";
import { Pictogram } from "@/components/site/pictogram";
import { SiteLink } from "@/components/site/site-link";
import { BreadcrumbItem, Breadcrumbs } from "@/components/ui/breadcrumbs";
import type { LinkRef, PictogramName, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type ServicesHeroProps = {
  lang: Lang;
  breadcrumbs: Resolved<LinkRef>[];
  title: string;
  lead: string;
  search: { label: string; placeholder: string; submit: string };
  pictograms: PictogramName[];
};

/**
 * The services overview hero (dark, SITEMAP T16): the question as the H1, one line, and the homepage's
 * task search as the page's one action; the three audiences' pictograms on the right.
 */
export function ServicesHero({ lang, breadcrumbs, title, lead, search, pictograms }: ServicesHeroProps) {
  return (
    <section data-theme="dark" aria-labelledby="page-title" className="site-hero bg-page bg-gradient-guide text-primary">
      <Container className="flex flex-col gap-40 lg:flex-row lg:items-end lg:justify-between lg:gap-64">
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
          <h1 id="page-title" className="font-serif text-site-h1 text-primary">
            {title}
          </h1>
          <p className="site-measure text-site-lead text-secondary">{lead}</p>
          <div className="pt-8">
            <HeroSearch lang={lang} label={search.label} placeholder={search.placeholder} submit={search.submit} />
          </div>
        </div>
        <ul className="hidden gap-12 md:flex lg:pb-8" aria-hidden="true">
          {pictograms.map((name) => (
            <li key={name}>
              <Pictogram name={name} size={96} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
