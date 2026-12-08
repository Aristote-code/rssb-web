import { HeroCrumbs } from "@/components/site/blocks/hero-crumbs";
import { Container } from "@/components/site/container";
import { SiteSearch } from "@/components/site/site-search";
import { Pictogram } from "@/components/site/pictogram";
import type { LinkRef, PictogramName, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type ServicesHeroProps = {
  lang: Lang;
  breadcrumbs: Resolved<LinkRef>[];
  title: string;
  lead: string;
  search: { label: string; placeholder: string; submit: string };
  /** The audiences' pictograms, bare in a row under the search (an overview's hero art). */
  pictograms?: PictogramName[];
};

/**
 * The services overview hero on the stage (8 Dec 2026): the trail, the question as the H1, the lead
 * under it, the task search as the page's one action (its submit the one white button), and the three
 * audiences' pictograms standing bare in a row under it.
 */
export function ServicesHero({ lang, breadcrumbs, title, lead, search, pictograms }: ServicesHeroProps) {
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
          <SiteSearch lang={lang} id="hero-search" label={search.label} placeholder={search.placeholder} submit={search.submit} solidSubmit />
        </div>
        {pictograms && pictograms.length > 0 ? (
          <ul className="-ml-8 flex flex-wrap gap-4 pt-16 md:gap-16 md:pt-24" aria-hidden="true">
            {pictograms.map((name) => (
              <li key={name}>
                <Pictogram name={name} size="fill" className="site-hero-art" />
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </section>
  );
}
