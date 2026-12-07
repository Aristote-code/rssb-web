import { Container } from "@/components/site/container";
import { HeroCarousel, type CarouselTile } from "@/components/site/home/hero-carousel";
import { HeroWord } from "@/components/site/home/hero-word";
import type { Figure, Homepage, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/**
 * Hero, the owner's design (docs/HERO.md): one fade from Ishema's navy through its muted purple to
 * white behind it all (the site's one gradient surface). Centred words: the headline only, its last
 * word in gold and rotating (life, your career, your family, your savings) on its own line; the h1's
 * name is always the full static sentence. Then the carousel: two full-bleed rows of tiles drifting
 * in opposite directions (one swipeable row on phones), the second row crossing into the white, and
 * the photo credits the licences ask for on the white under it.
 */
export function Hero({ lang, home, figures }: { lang: Lang; home: Resolved<Homepage>; figures: Resolved<Figure>[] }) {
  const { heroTiles } = home;
  const tiles: CarouselTile[] = heroTiles.tiles.map((tile) => ({
    ...tile,
    figureValue: tile.figureId ? figures.find((f) => f.id === tile.figureId)?.value : undefined,
  }));
  const credits = heroTiles.tiles.flatMap((t) => (t.credit ? [t.credit] : []));
  // The rotation shows only where its parts rebuild this language's headline (English for now).
  const rotation = home.headlineRotation?.words.length && `${home.headlineRotation.lead} ${home.headlineRotation.words[0]}` === home.headline ? home.headlineRotation : undefined;

  return (
    <section data-theme="dark" aria-labelledby="home-headline" className="site-home-hero text-primary">
      <Container className="site-enter flex flex-col items-center text-center">
        {rotation ? (
          <h1 id="home-headline" className="text-site-display text-primary">
            <span className="sr-only">{home.headline}</span>
            <span aria-hidden="true" className="block">
              {rotation.lead}
            </span>
            <span aria-hidden="true" className="block">
              <HeroWord words={rotation.words} />
            </span>
          </h1>
        ) : (
          <h1 id="home-headline" className="site-measure-wide text-site-display text-primary">
            {home.headline}
          </h1>
        )}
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
