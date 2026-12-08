import { HeroCrumbs } from "@/components/site/blocks/hero-crumbs";
import { Container } from "@/components/site/container";
import { HeroSearch } from "@/components/site/home/hero-search";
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
 * The services overview hero on the stage (8 Dec 2026): the trail, the question as the H1, the lead
 * under it, and the homepage's task search as the page's one action.
 */
export function ServicesHero({ lang, breadcrumbs, title, lead, search }: ServicesHeroProps) {
  return (
    <section data-theme="dark" aria-labelledby="page-title" className="site-hero site-page-hero text-primary">
      <Container className="site-enter flex flex-col gap-24">
        <HeroCrumbs lang={lang} trail={breadcrumbs} />
        <div className="flex flex-col gap-16 md:gap-24">
          <h1 id="page-title" className="site-measure-hero text-site-h1 site-on-dark">
            {title}
          </h1>
          <p className="site-measure text-site-lead site-on-dark-soft">{lead}</p>
        </div>
        <div className="site-hero-search pt-8">
          <HeroSearch lang={lang} label={search.label} placeholder={search.placeholder} submit={search.submit} />
        </div>
      </Container>
    </section>
  );
}
