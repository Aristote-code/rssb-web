import { Container } from "@/components/site/container";
import { HeroCarousel, type CarouselTile } from "@/components/site/home/hero-carousel";
import { HeroWord } from "@/components/site/home/hero-word";
import type { Figure, Homepage, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/**
 * Hero, the owner's design (docs/HERO.md): one fade from Ishema's navy through its muted purple to
 * white behind it all (the site's one gradient surface). Centred words: the headline, its second line
 * "of" + the gold rotating word (life, your career, your family, your savings); the h1's name is
 * always the full static sentence. Under it one white subheading line. Then the carousel: two full-bleed rows of tiles drifting
 * in opposite directions (one swipeable row on phones), the second row crossing into the white. The
 * photo credits the licences ask for are on /image-credits (linked from the footer), not here.
 */
export function Hero({ lang, home, figures }: { lang: Lang; home: Resolved<Homepage>; figures: Resolved<Figure>[] }) {
  const { heroTiles } = home;
  const tiles: CarouselTile[] = heroTiles.tiles.map((tile) => ({
    ...tile,
    figureValue: tile.figureId ? figures.find((f) => f.id === tile.figureId)?.value : undefined,
  }));
  // The rotation shows only where its parts rebuild this language's headline (English for now).
  const rotation = home.headlineRotation?.words.length && `${home.headlineRotation.lead} ${home.headlineRotation.words[0]}` === home.headline ? home.headlineRotation : undefined;
  const at = rotation ? rotation.lead.lastIndexOf(" ") : -1;
  const lead = rotation ? { first: rotation.lead.slice(0, at), carry: rotation.lead.slice(at + 1) } : { first: "", carry: "" };
  const longest = rotation ? rotation.words.reduce((a, b) => (b.length > a.length ? b : a), "") : "";
  const subheading = home.heroSubheading;

  return (
    <section data-theme="dark" aria-labelledby="home-headline" className="site-home-hero text-primary">
      <Container className="site-enter flex flex-col items-center text-center">
        {rotation ? (
          <h1 id="home-headline" className="text-site-display text-primary">
            <span className="sr-only">{home.headline}</span>
            {/* Owner's line break (7 Dec 2026): the lead's last word ("of") opens the second line, before the
                gold word. The second line keeps the width of its longest form ("of your savings"), so a new
                word never moves anything. */}
            <span aria-hidden="true" className="block">
              {lead.first}
            </span>
            <span aria-hidden="true" className="site-hero-line">
              <span className="site-hero-line-sizer">
                {lead.carry} {longest}
              </span>
              <span>
                <HeroWord words={rotation.words} prefix={lead.carry} />
              </span>
            </span>
          </h1>
        ) : (
          <h1 id="home-headline" className="site-measure-wide text-site-display text-primary">
            {home.headline}
          </h1>
        )}
        {subheading ? <p className="site-hero-sub text-highlight-medium text-primary">{subheading}</p> : null}
      </Container>

      <HeroCarousel lang={lang} tiles={tiles} rowLabels={[heroTiles.rowLabels[0], heroTiles.rowLabels[1]]} phoneLabel={heroTiles.phoneLabel} phoneTileIds={heroTiles.phoneTileIds} />
    </section>
  );
}
