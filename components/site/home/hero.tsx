import Image from "next/image";
import { Container } from "@/components/site/container";
import { HeroSearch } from "@/components/site/home/hero-search";
import { SiteLink } from "@/components/site/site-link";
import { Icon, type IconName } from "@/components/ui/icon";
import type { Homepage, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/** Six nodes on the hero's hairline: the six stages of life the lifeline section names. */
const NODES = [0, 1, 2, 3, 4, 5];

/**
 * Hero (dark): the notice link, the headline, one lead line, the task search and five popular
 * tasks; on the right the pension pictogram inside quiet hairline geometry (aria-hidden).
 */
export function Hero({ lang, home }: { lang: Lang; home: Resolved<Homepage> }) {
  const { hero } = home;
  return (
    <section data-theme="dark" aria-labelledby="home-headline" className="site-hero bg-page bg-gradient-guide text-primary">
      <Container className="flex flex-col gap-48 lg:flex-row lg:items-center lg:justify-between">
        <div className="site-hero-copy flex min-w-0 flex-col">
          <SiteLink
            lang={lang}
            path={hero.notice.path}
            className="inline-flex w-fit items-center gap-8 rounded-xl border border-default px-12 py-4 md:rounded-full text-caption-medium text-secondary transition-colors duration-site-quick ease-site hover:text-primary focus-visible:focus-ring focus-visible:focus-ring-inverse"
          >
            <span className="whitespace-nowrap font-mono text-site-stamp text-muted">{hero.notice.date}</span>
            <span>{hero.notice.label}</span>
            <Icon name="arrow-right" size={16} />
          </SiteLink>
          <h1 id="home-headline" className="mt-24 font-serif text-site-display text-primary">
            {home.headline}
          </h1>
          <p className="site-measure mt-16 text-site-lead text-secondary">{hero.lead}</p>
          <div className="mt-32">
            <HeroSearch lang={lang} label={hero.searchLabel} placeholder={hero.searchPlaceholder} submit={hero.searchSubmit} />
          </div>
          <div className="mt-16 flex flex-col gap-8">
            <p id="home-tasks" className="sr-only">
              {hero.tasksLabel}
            </p>
            <ul aria-labelledby="home-tasks" className="flex flex-wrap gap-8">
              {hero.tasks.map((task) => (
                <li key={task.path}>
                  {/* Quiet chips, like the notice above: hairline, no fill, the icon in the muted role. */}
                  <SiteLink
                    lang={lang}
                    path={task.path}
                    className="inline-flex min-h-control-md-height items-center gap-8 rounded-full border border-default px-16 text-caption-medium text-secondary transition-colors duration-site-quick ease-site hover:bg-on-brand-hover hover:text-primary focus-visible:focus-ring focus-visible:focus-ring-inverse"
                  >
                    <Icon name={task.icon as IconName} size={16} className="text-icon-default" />
                    {task.title}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div aria-hidden="true" className="site-hero-art relative hidden shrink-0 lg:block">
          <span className="site-orbit absolute inset-0" />
          <span className="site-orbit absolute inset-64" />
          <span className="absolute inset-x-0 top-1/2 border-t border-default" />
          <span className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between">
            {NODES.map((n) => (
              <span key={n} className="site-dot h-8 w-8 rounded-full" />
            ))}
          </span>
          <Image
            src="/pictograms/pension.webp"
            alt=""
            width={800}
            height={800}
            priority
            sizes="(min-width: 1024px) 336px, 0px"
            className="absolute inset-64 h-auto w-auto object-contain"
          />
        </div>
      </Container>
    </section>
  );
}
