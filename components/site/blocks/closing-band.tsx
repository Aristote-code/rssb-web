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
  /** "Popular" and its text links (no chips). */
  popular: { label: string; links: { label: string; path: string }[] };
  /** One quiet line under it: the free line. */
  footnote?: React.ReactNode;
};

/**
 * K12 closing band (FRAMER-STUDY §4): on the one solid indigo, a centred H2, the site search 40 under
 * it, one quiet "Popular" line of text links, then one quiet line to the free phone line. 120 above and
 * 144 below from 768, 64 on phones. The same band closes every page, right before the footer.
 */
export function ClosingBand({ lang, id, heading, search, popular, footnote }: ClosingBandProps) {
  return (
    <section data-theme="dark" aria-labelledby={id} className="site-closing bg-site-dark text-primary">
      <Container className="flex flex-col items-center gap-40 text-center">
        <h2 id={id} className="site-measure text-site-h2 text-primary">
          {heading}
        </h2>
        <div className="site-hero-search flex w-full flex-col items-center gap-24">
          <SiteSearch lang={lang} id={`${id}-search`} label={search.label} hideLabel placeholder={search.placeholder} submit={search.submit} />
          {popular.links.length ? (
            <div className="flex flex-wrap items-baseline justify-center gap-x-16 gap-y-8 text-caption-regular">
              <p id={`${id}-popular`} className="text-muted">
                {popular.label}
              </p>
              <ul aria-labelledby={`${id}-popular`} className="flex flex-wrap justify-center gap-x-16 gap-y-8">
                {popular.links.map((link) => (
                  <li key={link.path}>
                    <SiteLink
                      lang={lang}
                      path={link.path}
                      className="rounded-sm text-secondary underline underline-offset-4 transition-colors duration-site-quick ease-site hover:text-primary focus-visible:focus-ring focus-visible:focus-ring-inverse"
                    >
                      {link.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {footnote ? <div className="text-caption-regular text-muted">{footnote}</div> : null}
        </div>
      </Container>
    </section>
  );
}
