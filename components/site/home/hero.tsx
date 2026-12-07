import { Container } from "@/components/site/container";
import { HeroCarousel, type CarouselTile } from "@/components/site/home/hero-carousel";
import { SiteLink } from "@/components/site/site-link";
import { SiteSearch } from "@/components/site/site-search";
import { Icon } from "@/components/ui/icon";
import type { Figure, Homepage, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/** Popular tasks under the search: one quiet line of text links, four at most. */
const POPULAR = 4;

/**
 * Hero, the owner's design (docs/HERO.md): one fade from near-black indigo to white behind it all
 * (the site's one gradient surface). Centred words: the headline, one lead line, the task search,
 * the Popular line and the dated notice as a quiet link. Then the carousel: two full-bleed rows of
 * tiles drifting in opposite directions (one swipeable row on phones), the second row crossing into
 * the white, and the photo credits the licences ask for on the white under it.
 */
export function Hero({ lang, home, figures }: { lang: Lang; home: Resolved<Homepage>; figures: Resolved<Figure>[] }) {
  const { hero, heroTiles } = home;
  const tiles: CarouselTile[] = heroTiles.tiles.map((tile) => ({
    ...tile,
    figureValue: tile.figureId ? figures.find((f) => f.id === tile.figureId)?.value : undefined,
  }));
  const credits = heroTiles.tiles.flatMap((t) => (t.credit ? [t.credit] : []));

  return (
    <section data-theme="dark" aria-labelledby="home-headline" className="site-home-hero text-primary">
      <Container className="site-enter flex flex-col items-center text-center">
        <h1 id="home-headline" className="site-measure-wide font-serif text-site-display text-primary">
          {home.headline}
        </h1>
        <p className="site-home-lead site-gap-20 text-site-lead text-secondary">{hero.lead}</p>
        <SiteSearch
          lang={lang}
          id="hero-search"
          label={hero.searchLabel}
          placeholder={hero.searchPlaceholder}
          submit={hero.searchSubmit}
          className="site-home-search site-gap-20 text-left"
        />
        <div className="mt-16 flex flex-wrap items-baseline justify-center gap-x-16 gap-y-8 text-caption-regular">
          <p id="home-tasks" className="text-muted">
            {hero.tasksLabel}
          </p>
          <ul aria-labelledby="home-tasks" className="flex flex-wrap justify-center gap-x-16 gap-y-8">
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
        <SiteLink
          lang={lang}
          path={hero.notice.path}
          className="mt-12 flex w-fit flex-wrap items-baseline justify-center gap-x-12 gap-y-4 text-caption-regular text-secondary transition-colors duration-site-quick ease-site hover:text-primary focus-visible:focus-ring focus-visible:focus-ring-inverse"
        >
          <span className="text-muted">{hero.notice.date}</span>
          <span>{hero.notice.label}</span>
          <Icon name="arrow-right" size={16} className="self-center" />
        </SiteLink>
      </Container>

      <HeroCarousel lang={lang} tiles={tiles} rowLabels={[heroTiles.rowLabels[0], heroTiles.rowLabels[1]]} phoneLabel={heroTiles.phoneLabel} phoneTileIds={heroTiles.phoneTileIds} />

      {credits.length ? (
        <Container>
          <p className="site-hero-credits mt-24 text-caption-regular">
            {heroTiles.creditsLabel}: {credits.join(" · ")}
          </p>
        </Container>
      ) : null}
    </section>
  );
}
