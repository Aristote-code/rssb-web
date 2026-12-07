import Image from "next/image";
import { Container } from "@/components/site/container";
import { HeroSearch } from "@/components/site/home/hero-search";
import { SiteLink } from "@/components/site/site-link";
import { Icon } from "@/components/ui/icon";
import type { Homepage, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/** Popular tasks under the search: one quiet line of text links, four at most. */
const POPULAR = 4;

/**
 * Hero (dark): the headline, one lead line, the task search and one quiet line of popular tasks; on
 * the right the pension pictogram alone, large, on the solid indigo (aria-hidden). The dated notice
 * sits at the hero's bottom edge as a quiet text link. The copy and art fade and rise once at load.
 */
export function Hero({ lang, home }: { lang: Lang; home: Resolved<Homepage> }) {
  const { hero } = home;
  return (
    <section data-theme="dark" aria-labelledby="home-headline" className="site-hero bg-site-dark text-primary">
      <Container className="site-enter flex flex-col gap-64">
        <div className="flex flex-col gap-48 lg:flex-row lg:items-center lg:justify-between">
          <div className="site-hero-copy flex min-w-0 flex-col">
            <h1 id="home-headline" className="font-serif text-site-display text-primary">
              {home.headline}
            </h1>
            <p className="site-measure mt-16 text-site-lead text-secondary">{hero.lead}</p>
            <div className="mt-32">
              <HeroSearch lang={lang} label={hero.searchLabel} placeholder={hero.searchPlaceholder} submit={hero.searchSubmit} />
            </div>
            <div className="mt-16 flex flex-wrap items-baseline gap-x-16 gap-y-8 text-caption-regular">
              <p id="home-tasks" className="text-muted">
                {hero.tasksLabel}
              </p>
              <ul aria-labelledby="home-tasks" className="flex flex-wrap gap-x-16 gap-y-8">
                {hero.tasks.slice(0, POPULAR).map((task) => (
                  <li key={task.path}>
                    <SiteLink
                      lang={lang}
                      path={task.path}
                      className="text-secondary underline underline-offset-4 transition-colors duration-site-quick ease-site hover:text-primary focus-visible:focus-ring focus-visible:focus-ring-inverse"
                    >
                      {task.title}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div aria-hidden="true" className="site-hero-art relative hidden shrink-0 lg:block">
            <Image
              src="/pictograms/pension.webp"
              alt=""
              width={800}
              height={800}
              priority
              sizes="(min-width: 1024px) 480px, 0px"
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        <SiteLink
          lang={lang}
          path={hero.notice.path}
          className="group flex w-fit flex-wrap items-baseline gap-x-12 gap-y-4 text-caption-regular text-secondary transition-colors duration-site-quick ease-site hover:text-primary focus-visible:focus-ring focus-visible:focus-ring-inverse"
        >
          <span className="text-muted">{hero.notice.date}</span>
          <span>{hero.notice.label}</span>
          <Icon name="arrow-right" size={16} className="self-center" />
        </SiteLink>
      </Container>
    </section>
  );
}
