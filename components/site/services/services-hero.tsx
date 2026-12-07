import { Container } from "@/components/site/container";
import { HeroSearch } from "@/components/site/home/hero-search";
import { SiteLink } from "@/components/site/site-link";
import { BreadcrumbItem, Breadcrumbs } from "@/components/ui/breadcrumbs";
import type { LinkRef, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type ServicesHeroProps = {
  lang: Lang;
  breadcrumbs: Resolved<LinkRef>[];
  title: string;
  lead: string;
  search: { label: string; placeholder: string; submit: string };
};

/**
 * The services overview hero (dark, SITEMAP T16): the question as the H1, one line, and the homepage's
 * task search as the page's one action.
 */
export function ServicesHero({ lang, breadcrumbs, title, lead, search }: ServicesHeroProps) {
  return (
    <section data-theme="dark" aria-labelledby="page-title" className="site-hero bg-site-dark text-primary">
      <Container className="site-enter flex flex-col gap-40">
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
      </Container>
    </section>
  );
}
