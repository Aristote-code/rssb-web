import { Container } from "@/components/site/container";
import { HeroCarousel, type CarouselTile } from "@/components/site/home/hero-carousel";
import type { Figure, Homepage, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/**
 * Hero, the owner's design (docs/HERO.md): one fade from near-black indigo to white behind it all
 * (the site's one gradient surface). Centred words: the headline only (the owner removed the lead,
 * search, Popular line and notice on 7 Dec 2026). Then the carousel: two full-bleed rows of
 * tiles drifting in opposite directions (one swipeable row on phones), the second row crossing into
 * the white, and the photo credits the licences ask for on the white under it.
 */
export function Hero({ lang, home, figures }: { lang: Lang; home: Resolved<Homepage>; figures: Resolved<Figure>[] }) {
  const { heroTiles } = home;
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
