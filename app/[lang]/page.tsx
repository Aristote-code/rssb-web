import { notFound } from "next/navigation";
import { Container } from "@/components/site/container";
import { Figure } from "@/components/site/figure";
import { Section } from "@/components/site/section";
import { Grid } from "@/components/ui/grid";
import { getFigures, getHomepage } from "@/lib/content";
import { isLang } from "@/lib/i18n";

/** Temporary homepage (T1): the dark hero headline and four stamped figures. Nav and footer come in T2. */
export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const home = await getHomepage(lang);
  const figures = await getFigures(lang, home.proofFigureIds);

  return (
    <main id="main">
      <Section tone="dark" aria-labelledby="home-headline">
        <Container>
          <h1 id="home-headline" className="font-serif text-site-display text-primary">
            {home.headline}
          </h1>
        </Container>
      </Section>
      <Section tone="light">
        <Container>
          <Grid as="ul" columns={4} gap={24}>
            {figures.map((figure) => (
              <li key={figure.id}>
                <Figure lang={lang} figure={figure} />
              </li>
            ))}
          </Grid>
        </Container>
      </Section>
    </main>
  );
}
