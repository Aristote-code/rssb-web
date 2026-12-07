import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { SourceStamp } from "@/components/site/source-stamp";
import type { Figure, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/**
 * Proof strip: four plain columns, each under a hairline (no box), each figure with its source stamp.
 * One column on phones, two by two from 768, four in a row once the container is full width (1200,
 * `.site-proof` in globals.css), so "Rwf 3.9 trillion" never wraps.
 */
export function ProofStrip({ lang, heading, figures }: { lang: Lang; heading: string; figures: Resolved<Figure>[] }) {
  return (
    <Section tone="light" aria-labelledby="home-proof" className="pb-0 pt-48 md:pb-0 md:pt-64">
      <Container>
        <h2 id="home-proof" className="sr-only">
          {heading}
        </h2>
        <ul className="site-proof grid gap-x-24 gap-y-40 md:grid-cols-2">
          {figures.map((figure) => (
            <li key={figure.id} className="flex flex-col gap-8 border-t border-strong pt-24">
              <p className="font-serif text-site-h2 tabular-nums text-primary">{figure.value}</p>
              <p className="text-content-regular text-secondary">{figure.label}</p>
              <SourceStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} className="mt-auto pt-8" />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
