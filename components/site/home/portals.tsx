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

/** The product screens on a 16:10 card: a browser running past the card's edge, a phone beside it. */
function ScreenCard({ portal }: { portal: Resolved<Portal> }) {
  const [main, second] = portal.screens ?? [];
  return (
    <div className="site-screen-card relative overflow-hidden rounded-xl bg-muted">
      {main?.frame === "browser" ? (
        <BrowserFrame screen={main} sizes="(min-width: 1024px) 720px, 100vw" className="absolute left-32 top-32 w-full md:left-40 md:top-40" />
      ) : null}
      {second?.frame === "phone" ? (
        <PhoneFrame screen={second} sizes="(min-width: 1024px) 200px, 30vw" className="site-phone absolute right-24 top-48 md:right-40" />
      ) : null}
    </div>
  );
}

/** Portals: four feature rows, alternating sides from 1024, each a product screen and 20–30 words. */
export function Portals({ lang, home, portals, figures }: PortalsProps) {
  const copy = home.portals;
  return (
    <Section tone="light" aria-labelledby="home-portals">
      <Container className="flex flex-col gap-64">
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
                        <SourceStamp lang={lang} asAt={figure.asAt} source={figure.source} check={figure.check} />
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
