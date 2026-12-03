import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { Section } from "@/components/site/section";
import { SourceStamp } from "@/components/site/source-stamp";
import type { Figure, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/* Hairlines between the cells: one column on phones, two by two from 768, four in a row from 1024. */
const CELL_RULES = ["", "border-t md:border-l md:border-t-0", "border-t lg:border-l lg:border-t-0", "border-t md:border-l lg:border-t-0"];

/** Proof strip: one ruled four-cell box (Framer Stories strip), each figure with its source stamp. */
export function ProofStrip({ lang, heading, figures }: { lang: Lang; heading: string; figures: Resolved<Figure>[] }) {
  return (
    <Section tone="light" aria-labelledby="home-proof" className="pb-0 pt-48 md:pb-0 md:pt-64">
      <Container>
        <h2 id="home-proof" className="sr-only">
          {heading}
        </h2>
        <Reveal as="ul" className="grid overflow-hidden rounded-xl border border-default md:grid-cols-2 lg:grid-cols-4">
          {figures.map((figure, i) => (
            <li key={figure.id} className={cn("flex flex-col gap-8 border-default p-24 md:p-32 lg:p-24", CELL_RULES[i])}>
              <p className="font-serif text-site-h2 tabular-nums text-primary">{figure.value}</p>
              <p className="text-content-regular text-secondary">{figure.label}</p>
              <SourceStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} className="mt-auto pt-8" />
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
