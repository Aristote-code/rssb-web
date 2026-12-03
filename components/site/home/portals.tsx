import { Container } from "@/components/site/container";
import { BrowserFrame, PhoneFrame } from "@/components/site/media/screen-frame";
import { Reveal } from "@/components/site/reveal";
import { Section } from "@/components/site/section";
import { SectionHeader } from "@/components/site/section-header";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import type { Figure, Homepage, Portal, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type PortalsProps = { lang: Lang; home: Resolved<Homepage>; portals: Resolved<Portal>[]; figures: Resolved<Figure>[] };

/** One product screen per row, on a calm 16:10 tile: every frame has the same outer size and padding. */
function ScreenCard({ portal }: { portal: Resolved<Portal> }) {
  const screen = portal.screens?.[0];
  return (
    <div className="site-screen-card overflow-hidden rounded-xl bg-muted p-24 md:p-40">
      {screen?.frame === "browser" ? <BrowserFrame screen={screen} sizes="(min-width: 1024px) 620px, 100vw" className="h-full w-full" /> : null}
      {screen?.frame === "phone" ? (
        <div className="flex h-full justify-center">
          <PhoneFrame screen={screen} sizes="(min-width: 1024px) 180px, 40vw" />
        </div>
      ) : null}
    </div>
  );
}

/** Portals: four feature rows, alternating sides from 1024, each a product screen and 20–30 words. */
export function Portals({ lang, home, portals, figures }: PortalsProps) {
  const copy = home.portals;
  return (
    <Section tone="light" aria-labelledby="home-portals">
      <Container className="flex flex-col gap-40">
        <SectionHeader id="home-portals" heading={copy.heading} lead={copy.lead} />
        <ul className="flex flex-col gap-64">
          {portals.map((portal, i) => {
            const figure = figures.find((f) => portal.figureIds.includes(f.id));
            return (
              <li key={portal.id}>
                <Reveal className={cn("flex flex-col gap-32 lg:items-center lg:gap-64", i % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row")}>
                  <div className="lg:w-7/12">
                    <ScreenCard portal={portal} />
                  </div>
                  <div className="flex flex-col gap-24 lg:w-5/12">
                    <div className="flex flex-col gap-12">
                      <p className="font-mono text-site-stamp text-muted">
                        {copy.forLabel} {portal.audience.toLowerCase()}
                      </p>
                      <h3 className="font-serif text-site-h3 text-primary">{portal.name}</h3>
                      <p className="text-site-lead text-secondary">{portal.summary}</p>
                    </div>
                    {figure ? (
                      <div className="flex flex-col gap-4 border-l border-default pl-16">
                        <p className="font-serif text-site-h2 tabular-nums text-primary">{figure.value}</p>
                        <p className="text-caption-regular text-secondary">{figure.label}</p>
                        <SourceStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} />
                      </div>
                    ) : null}
                    <div className="flex flex-wrap items-center gap-x-24 gap-y-12">
                      <Button asChild variant="outline" size="md" leadingIcon="login">
                        <a href={portal.url}>
                          {copy.signInLabel} {portal.name}
                        </a>
                      </Button>
                      <Link asChild variant="standalone" size="md" arrow="forward">
                        <SiteLink lang={lang} path={`/portals/${portal.slug}`}>
                          {copy.aboutLabel} {portal.name}
                        </SiteLink>
                      </Link>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
