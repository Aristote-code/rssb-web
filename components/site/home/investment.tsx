import Image from "next/image";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Button } from "@/components/ui/button";
import type { Figure, Homepage, PortfolioCompany, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type InvestmentProps = {
  lang: Lang;
  home: Resolved<Homepage>;
  figures: Resolved<Figure>[];
  companies: Resolved<PortfolioCompany>[];
};

/**
 * Investment: on the dark band, NBIM's one big number with its date, the Kigali Convention Centre
 * large and two more stamped figures; then six portfolio companies on a light band, because the
 * logos are drawn for white (the design system's dark theme cannot hold a light plate inside it).
 */
export function Investment({ lang, home, figures, companies }: InvestmentProps) {
  const copy = home.investment;
  const main = figures.find((f) => f.id === copy.mainFigureId);
  const more = copy.figureIds.map((id) => figures.find((f) => f.id === id)).filter((f): f is Resolved<Figure> => Boolean(f));
  return (
    <section aria-labelledby="home-investment">
      <div data-theme="dark" className="site-section bg-page bg-gradient-guide text-primary">
        <Container className="flex flex-col gap-64">
          <div className="flex flex-col gap-40 lg:flex-row lg:items-end lg:justify-between lg:gap-64">
            <div className="site-measure flex flex-col gap-16">
              <h2 id="home-investment" className="font-serif text-site-h2 text-primary">
                {copy.heading}
              </h2>
              <p className="text-site-lead text-secondary">{copy.lead}</p>
              <div className="flex pt-8">
                <Button asChild variant="on-brand" size="md" trailingIcon="arrow-right">
                  <SiteLink lang={lang} path={copy.link.path}>
                    {copy.link.label}
                  </SiteLink>
                </Button>
              </div>
            </div>
            {main ? (
              <div className="flex flex-col gap-8 lg:items-end lg:text-right">
                <p className="text-caption-medium text-secondary">{main.label}</p>
                <p className="whitespace-nowrap font-serif text-site-figure text-primary">{main.value}</p>
                <SourceStamp lang={lang} asAt={main.asAt} source={main.source} sourceLong={main.sourceLong} check={main.check} />
              </div>
            ) : null}
          </div>

          <figure className="flex flex-col gap-12">
            <div className="relative aspect-video overflow-hidden rounded-xl">
              <Image src={copy.image.src} alt={copy.image.alt} fill sizes="(min-width: 1248px) 1200px, 100vw" className="object-cover" />
            </div>
            {copy.image.credit ? <figcaption className="text-caption-regular text-muted">{copy.image.credit}</figcaption> : null}
          </figure>

          <Reveal as="ul" className="grid gap-24 border-t border-default pt-32 md:grid-cols-2">
            {more.map((f) => (
              <li key={f.id} className="flex flex-col gap-8">
                <p className="font-serif text-site-figure text-primary">{f.value}</p>
                <p className="text-content-regular text-secondary">{f.label}</p>
                <SourceStamp lang={lang} asAt={f.asAt} source={f.source} sourceLong={f.sourceLong} check={f.check} />
              </li>
            ))}
          </Reveal>
        </Container>
      </div>
      <div className="site-section bg-page">
        <Container className="flex flex-col gap-24">
          <h3 id="home-portfolio" className="text-caption-medium text-secondary">
            {copy.portfolioHeading}
          </h3>
          <Reveal as="ul" aria-labelledby="home-portfolio" className="site-logo-grid">
            {companies.map((c) => (
              <li key={c.id} className="flex flex-col gap-12">
                <div className="site-logo-plate flex items-center justify-center rounded-xl border border-default bg-surface p-16">
                  {c.logo ? (
                    <Image
                      src={c.logo.src}
                      alt=""
                      width={c.logo.width}
                      height={c.logo.height}
                      unoptimized={c.logo.src.endsWith(".svg")}
                      className="h-full w-auto object-contain"
                    />
                  ) : null}
                </div>
                <div className="flex flex-col">
                  <p className="text-caption-medium text-primary">{c.name}</p>
                  <p className="text-caption-regular text-secondary">{c.sector}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
