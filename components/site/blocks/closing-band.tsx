import * as React from "react";
import { Container } from "@/components/site/container";
import { SiteLink } from "@/components/site/site-link";
import { SiteSearch } from "@/components/site/site-search";
import type { Lang } from "@/lib/i18n";

type ClosingBandProps = {
  lang: Lang;
  id: string;
  /** Six words at most. */
  heading: string;
  search: { label: string; placeholder: string; submit: string };
  /** "Popular" and its links, shown as quiet chips. */
  popular: { label: string; links: { label: string; path: string }[] };
  /** One quiet line under it: the free line. */
  footnote?: React.ReactNode;
};

/**
 * K12 closing band (Framer's S50): the hero's colours mirrored, Ishema navy with the purple glow
 * rising from the foot; a centred H2, the site search 40 under it, the "Popular" tasks as quiet
 * chips (white at 10%, radius 8, no underline), then one 14px line to the free phone line.
 */
export function ClosingBand({ lang, id, heading, search, popular, footnote }: ClosingBandProps) {
  return (
    <section data-theme="dark" aria-labelledby={id} className="site-closing text-primary">
      <Container className="flex flex-col items-center gap-40 text-center">
        <h2 id={id} className="site-measure site-on-dark text-site-h2">
          {heading}
        </h2>
        <div className="flex w-full flex-col items-center gap-24">
          <div className="site-hero-search flex w-full justify-center">
            <SiteSearch lang={lang} id={`${id}-search`} label={search.label} hideLabel placeholder={search.placeholder} submit={search.submit} />
          </div>
          {popular.links.length ? (
            <div className="flex flex-col items-center gap-12 text-caption-regular">
              <p id={`${id}-popular`} className="site-on-dark-faint">
                {popular.label}
              </p>
              <ul aria-labelledby={`${id}-popular`} className="flex flex-wrap justify-center gap-8">
                {popular.links.map((link) => (
                  <li key={link.path}>
                    <SiteLink lang={lang} path={link.path} className="site-chip focus-visible:focus-ring focus-visible:focus-ring-inverse">
                      {link.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {footnote ? <div className="site-on-dark-faint pt-16 text-caption-regular">{footnote}</div> : null}
        </div>
      </Container>
    </section>
  );
}
