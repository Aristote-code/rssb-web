import { Container } from "@/components/site/container";
import { Pictogram } from "@/components/site/pictogram";
import { Section } from "@/components/site/section";
import { SectionHeader } from "@/components/site/section-header";
import { SiteLink } from "@/components/site/site-link";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import type { Homepage, Resolved, Scheme, SchemeGroupInfo } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type SchemesProps = { lang: Lang; home: Resolved<Homepage>; schemes: Resolved<Scheme>[]; groups: Resolved<SchemeGroupInfo>[] };

/**
 * Schemes: three columns, one per group (Retirement and savings, Health, Family and work), each a ruled
 * list of its schemes: the pictogram on its flat indigo tile, the name and what you get (no cards).
 */
export function Schemes({ lang, home, schemes, groups }: SchemesProps) {
  const copy = home.schemes;
  return (
    <Section tone="subtle" aria-labelledby="home-schemes">
      <Container className="flex flex-col gap-40">
        <SectionHeader
          id="home-schemes"
          heading={copy.heading}
          lead={copy.lead}
          action={
            <Link asChild variant="standalone" size="md" arrow="forward">
              <SiteLink lang={lang} path={copy.link.path}>
                {copy.link.label}
              </SiteLink>
            </Link>
          }
        />
        <div className="grid gap-40 lg:grid-cols-3 lg:gap-24">
          {groups.map((group) => (
            <section key={group.id} aria-labelledby={`group-${group.id}`} className="flex flex-col gap-12">
              <h3 id={`group-${group.id}`} className="border-t border-strong pt-16 text-caption-medium text-secondary">
                {group.name}
              </h3>
              <ul className="grid md:grid-cols-2 md:gap-x-24 lg:grid-cols-1">
                {schemes
                  .filter((s) => s.group === group.id)
                  .map((scheme) => (
                    <li key={scheme.id} className="grid border-t border-default first:border-t-0">
                      <SiteLink
                        lang={lang}
                        path={`/schemes/${scheme.slug}`}
                        className="group flex items-start gap-16 rounded-sm py-24 focus-visible:focus-ring"
                      >
                        <Pictogram name={scheme.pictogram} size={96} />
                        <span className="flex min-w-0 flex-1 flex-col gap-8">
                          <span className="font-serif text-site-h3 text-primary transition-colors duration-site-quick ease-site group-hover:text-link">{scheme.name}</span>
                          <span className="text-content-regular text-secondary">{scheme.outcome}</span>
                        </span>
                        <Icon name="arrow-right" size={20} className="mt-4 shrink-0 text-icon-default transition-colors duration-site-quick ease-site group-hover:text-icon-strong" />
                      </SiteLink>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>
    </Section>
  );
}
