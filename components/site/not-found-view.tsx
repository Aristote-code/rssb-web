import { CardName } from "@/components/site/blocks/arrow";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { Container } from "@/components/site/container";
import { SiteLink } from "@/components/site/site-link";
import { SiteSearch } from "@/components/site/site-search";
import { getNotFoundPage } from "@/lib/content";
import type { Lang } from "@/lib/i18n";

/**
 * The page for an address that does not exist (S50, 8 Dec 2026): the stage at the full height of the
 * first screen holding one sentence, the task search (its button the one white button), and four of the
 * tasks people look for most as soft doors, with the way home as the quiet button at the right of their
 * heading row. The footer's help band is left out here (app/globals.css), so two dark bands never meet.
 * Shared by the language's not-found page and the site-wide one.
 */
export async function NotFoundView({ lang }: { lang: Lang }) {
  const page = await getNotFoundPage(lang);
  const doors = page.popular.slice(0, 4);
  return (
    <main id="main" tabIndex={-1} className="site-main" data-page="not-found">
      <section data-theme="dark" aria-labelledby="page-title" className="site-hero site-page-hero site-not-found text-primary">
        <Container className="flex flex-col gap-48">
          <div className="site-measure flex flex-col gap-24">
            <h1 id="page-title" className="text-site-h1 site-on-dark">
              {page.title}
            </h1>
            <p className="text-site-lead site-on-dark-soft">{page.lead}</p>
          </div>
          <div className="site-measure-wide">
            <SiteSearch lang={lang} id="not-found-search" label={page.searchLabel} hideLabel placeholder={page.placeholder} submit={page.submit} solidSubmit />
          </div>
          <div className="flex flex-col gap-16" data-rise>
            <div className="flex flex-wrap items-center justify-between gap-16">
              <h2 className="text-caption-medium site-on-dark-faint">{page.popularLabel}</h2>
              <SiteLink lang={lang} path={page.home.path} className="site-quiet-button text-content-regular focus-visible:focus-ring focus-visible:focus-ring-inverse">
                {page.home.label}
              </SiteLink>
            </div>
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {doors.map((door) => (
                <li key={door.path} className="flex">
                  <SiteLink
                    lang={lang}
                    path={door.path}
                    className="site-soft site-r-card site-soft-door group flex w-full items-end p-24 focus-visible:focus-ring focus-visible:focus-ring-inverse"
                  >
                    <span className="site-title-sm site-on-dark">
                      <CardName>{door.label}</CardName>
                    </span>
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
      <RiseIn />
    </main>
  );
}
