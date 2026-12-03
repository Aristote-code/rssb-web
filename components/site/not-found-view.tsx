import { Container } from "@/components/site/container";
import { PopularLinks } from "@/components/site/popular-links";
import { SiteLink } from "@/components/site/site-link";
import { SiteSearch } from "@/components/site/site-search";
import { Link } from "@/components/ui/link";
import { getNotFoundPage } from "@/lib/content";
import type { Lang } from "@/lib/i18n";

/**
 * The page for an address that does not exist: one sentence on the indigo, the task search, what people
 * look for most, and the way home. Shared by the language's not-found page and the site-wide one.
 */
export async function NotFoundView({ lang }: { lang: Lang }) {
  const page = await getNotFoundPage(lang);
  return (
    <main id="main" tabIndex={-1} className="site-main">
      <section data-theme="dark" aria-labelledby="page-title" className="site-hero bg-page bg-gradient-guide text-primary">
        <Container className="flex flex-col gap-40">
          <div className="site-measure flex flex-col gap-24">
            <h1 id="page-title" className="font-serif text-site-h1 text-primary">
              {page.title}
            </h1>
            <p className="text-site-lead text-secondary">{page.lead}</p>
          </div>
          <div className="site-measure-wide flex flex-col gap-32">
            <SiteSearch lang={lang} id="not-found-search" label={page.searchLabel} placeholder={page.placeholder} submit={page.submit} />
            <PopularLinks lang={lang} label={page.popularLabel} links={page.popular} />
            <Link asChild variant="standalone" size="md" arrow="forward">
              <SiteLink lang={lang} path={page.home.path}>
                {page.home.label}
              </SiteLink>
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
