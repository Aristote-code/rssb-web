import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/container";
import { Figure } from "@/components/site/figure";
import { MeasuredText } from "@/components/site/measured-text";
import { Section } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { Grid } from "@/components/ui/grid";
import { getFigures } from "@/lib/content";
import { cn } from "@/lib/cn";
import { isLang } from "@/lib/i18n";
import { ImpactSectionsDemo } from "./impact-sections";
import { PortalSectionsDemo } from "./portal-sections";
import { ResourcesSectionsDemo } from "./resources-sections";
import { SectionsDemo } from "./sections";
import { ServiceSectionsDemo } from "./service-sections";

/*
 * The foundation check page (internal, not linked from the site). Its labels describe the system,
 * so they are written here rather than in the content layer.
 */

export const metadata: Metadata = { title: "Styleguide", robots: { index: false, follow: false } };

const siteType = [
  { classes: "font-serif text-site-display", spec: "72 / 76, −0.02em; 48 / 52 below 768", sample: "With you at every stage of life" },
  { classes: "font-serif text-site-h1", spec: "56 / 60, −0.02em; 40 / 44 below 768", sample: "Pension for every worker" },
  { classes: "font-serif text-site-h2", spec: "40 / 44, −0.015em; 32 / 36 below 768", sample: "How members’ money grows Rwanda" },
  { classes: "font-serif text-site-h3", spec: "28 / 32", sample: "Check my contributions" },
  { classes: "font-serif text-site-figure", spec: "56 / 56, tabular", sample: "Rwf 3.9 trillion" },
  { classes: "font-mono text-site-stamp", spec: "12 / 16", sample: "30 Jun 2026 · audited" },
];

const bodyType = [
  { classes: "text-site-lead", spec: "Lead: 18 / 28, 400 (marketing layer)", sample: "Pension, health cover, maternity leave and long-term savings for everyone in Rwanda." },
  { classes: "text-content-regular", spec: "Body: 16 / 24", sample: "Every figure on the site carries its date and source in small mono text right under it." },
  { classes: "text-caption-regular", spec: "Small: 14 / 20", sample: "Toll-free 4044 · EjoHeza 5006" },
];

const textColours = [
  { cls: "text-primary", name: "text-primary" },
  { cls: "text-secondary", name: "text-secondary" },
  { cls: "text-muted", name: "text-muted" },
  { cls: "text-link", name: "text-link" },
];

const fills = [
  { cls: "bg-page", name: "bg-page" },
  { cls: "bg-surface", name: "bg-surface" },
  { cls: "bg-subtle", name: "bg-subtle" },
  { cls: "bg-muted", name: "bg-muted" },
  { cls: "bg-primary-subtle", name: "bg-primary-subtle" },
];

const buttonVariants = ["primary", "secondary", "tertiary", "outline", "ghost", "link"] as const;

const spacing = [
  { cls: "w-4", n: 4 },
  { cls: "w-8", n: 8 },
  { cls: "w-12", n: 12 },
  { cls: "w-16", n: 16 },
  { cls: "w-24", n: 24 },
  { cls: "w-32", n: 32 },
  { cls: "w-40", n: 40 },
  { cls: "w-48", n: 48 },
  { cls: "w-64", n: 64 },
];

const motion = [
  { name: "--site-ease", value: "cubic-bezier(0.16, 1, 0.3, 1)", use: "the one easing", cls: "ease-site" },
  { name: "--site-duration-quick", value: "150ms", use: "colour changes on hover and focus", cls: "duration-site-quick" },
  { name: "--site-duration-menu", value: "200ms", use: "menus fade and rise 4", cls: "duration-site-menu" },
  { name: "--site-duration-enter", value: "600ms", use: "sections fade and rise 8 on entering, 60ms stagger, at most 6", cls: "duration-site-enter" },
];

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="font-serif text-site-h2 text-primary">{children}</h2>;
}

function Palette({ tone }: { tone: "light" | "dark" }) {
  return (
    <div className="flex flex-col gap-24">
      <p className="font-mono text-site-stamp text-muted">Section tone=&quot;{tone}&quot;</p>
      <ul className="flex flex-col gap-8">
        {textColours.map((c) => (
          <li key={c.name} className={cn("text-content-regular", c.cls)}>
            {c.name}: Check my contributions
          </li>
        ))}
      </ul>
      <ul className="flex flex-wrap gap-12">
        {fills.map((f) => (
          <li key={f.name} className={cn("flex flex-col gap-8 rounded-lg border border-default p-16", f.cls)}>
            <span className="text-caption-medium text-primary">{f.name}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-12">
        {buttonVariants.map((v) => (
          <Button key={v} variant={v}>
            {v === "link" ? "Read the fact sheet" : "Check my contributions"}
          </Button>
        ))}
      </div>
      <p className="font-mono text-site-stamp text-muted">Buttons: {buttonVariants.join(" · ")}</p>
    </div>
  );
}

export default async function StyleguidePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const figures = await getFigures(lang, ["F-01", "F-03"]);

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <Section tone="light">
        <Container className="flex flex-col gap-64">
          <div className="flex flex-col gap-16">
            <h1 className="font-serif text-site-h1 text-primary">Styleguide</h1>
            <p className="text-content-regular text-secondary">
              The marketing layer on the RSSB design system (docs/BRIEF.md §5). Measured values update with the window width.
            </p>
          </div>

          <section className="flex flex-col gap-40" aria-labelledby="sg-type">
            <h2 id="sg-type" className="font-serif text-site-h2 text-primary">
              Type: marketing layer
            </h2>
            <ul className="flex flex-col gap-40">
              {siteType.map((t) => (
                <li key={t.classes} className="flex flex-col gap-8 border-t border-default pt-16">
                  <p className="font-mono text-site-stamp text-secondary">Brief: {t.spec}</p>
                  <MeasuredText classes={t.classes} sample={t.sample} />
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-40" aria-labelledby="sg-body">
            <Heading>
              <span id="sg-body">Type: DM Sans (design system)</span>
            </Heading>
            <ul className="flex flex-col gap-32">
              {bodyType.map((t) => (
                <li key={t.classes} className="flex flex-col gap-8 border-t border-default pt-16">
                  <p className="font-mono text-site-stamp text-secondary">{t.spec}</p>
                  <MeasuredText classes={t.classes} sample={t.sample} />
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-40" aria-labelledby="sg-figure">
            <Heading>
              <span id="sg-figure">Figure with source stamp</span>
            </Heading>
            <p className="text-content-regular text-secondary">
              The second figure needs a check: add ?review=1 to the address to see its marker and the count.
            </p>
            <Grid as="ul" columns={2} gap={24}>
              {figures.map((f) => (
                <li key={f.id}>
                  <Figure lang={lang} figure={f} />
                </li>
              ))}
            </Grid>
          </section>

          <section id="review" className="flex flex-col gap-40" aria-labelledby="sg-review">
            <Heading>
              <span id="sg-review">Review mode</span>
            </Heading>
            <ul className="site-measure-wide flex flex-col gap-16 text-content-regular text-secondary">
              <li>Add ?review=1 to any address to turn review mode on for that page. Nothing changes for visitors without it.</li>
              <li>
                A yellow “Check” marker sits beside a figure, a line or a row whose fact is marked “needs check” in the content library. It is
                shown as written and is waiting for RSSB to confirm it.
              </li>
              <li>Hover the marker to read why; where the library has an open question, its number (Q-…) is in the marker’s label.</li>
              <li>The badge in the corner counts the markers on the page. Zero means every fact on it is confirmed.</li>
              <li>Where the questions live: rssb-web-research/content/topics (each “needs check”) and docs/CONTENT-TODO.md in the site repository.</li>
            </ul>
          </section>

          <section className="flex flex-col gap-40" aria-labelledby="sg-space">
            <Heading>
              <span id="sg-space">Spacing (4 grid)</span>
            </Heading>
            <ul className="flex flex-col gap-12">
              {spacing.map((s) => (
                <li key={s.n} className="flex items-center gap-16">
                  <span className="w-64 font-mono text-site-stamp text-secondary">space-{s.n}</span>
                  <span className={cn("h-16 rounded-sm bg-muted", s.cls)} aria-hidden="true" />
                  <span className="font-mono text-site-stamp text-muted">{s.n}</span>
                </li>
              ))}
              <li className="flex items-center gap-16">
                <span className="w-64 font-mono text-site-stamp text-secondary">section</span>
                <span className="font-mono text-site-stamp text-muted">96 top and bottom, 64 below 768 (Section)</span>
              </li>
              <li className="flex items-center gap-16">
                <span className="w-64 font-mono text-site-stamp text-secondary">container</span>
                <span className="font-mono text-site-stamp text-muted">1200 content, 24 gutters, 16 below 640 (Container)</span>
              </li>
            </ul>
          </section>

          <section className="flex flex-col gap-40" aria-labelledby="sg-motion">
            <Heading>
              <span id="sg-motion">Motion</span>
            </Heading>
            <ul className="flex flex-col gap-16">
              {motion.map((m) => (
                <li key={m.name} className="flex flex-col gap-4 border-t border-default pt-16">
                  <p className="font-mono text-site-stamp text-primary">
                    {m.name}: {m.value}
                  </p>
                  <p className="text-caption-regular text-secondary">
                    {m.use} · class {m.cls}
                  </p>
                </li>
              ))}
            </ul>
            <p className="text-content-regular">
              <a
                href="#sg-motion"
                className="text-link underline transition-colors duration-site-quick ease-site hover:text-link-hover focus-visible:focus-ring"
              >
                Hover this link: colour only, quick, on the site easing
              </a>
            </p>
          </section>

          <section className="flex flex-col gap-40" aria-labelledby="sg-colour-light">
            <Heading>
              <span id="sg-colour-light">Colour and buttons: light</span>
            </Heading>
            <Palette tone="light" />
          </section>
        </Container>
      </Section>

      <Section tone="dark" className="bg-gradient-guide" aria-labelledby="sg-colour-dark">
        <Container className="flex flex-col gap-40">
          <Heading>
            <span id="sg-colour-dark">Colour and buttons: dark</span>
          </Heading>
          <Palette tone="dark" />
          <div className="flex flex-col gap-16 border-t border-default pt-24">
            <p className="text-content-regular text-secondary">
              On a dark Section (the indigo gradient) the one primary action is on-brand; quiet actions are on-brand-ghost.
            </p>
            <div className="flex flex-wrap items-center gap-12">
              <Button variant="on-brand">Check my contributions</Button>
              <Button variant="on-brand-ghost">Call 4044</Button>
            </div>
            <p className="font-mono text-site-stamp text-muted">Buttons on dark: on-brand · on-brand-ghost</p>
          </div>
          <Grid as="ul" columns={2} gap={24}>
            {figures.map((f) => (
              <li key={f.id}>
                <Figure lang={lang} figure={f} />
              </li>
            ))}
          </Grid>
        </Container>
      </Section>

      <SectionsDemo lang={lang} />
      <PortalSectionsDemo lang={lang} />
      <ServiceSectionsDemo lang={lang} />
      <ImpactSectionsDemo lang={lang} />
      <ResourcesSectionsDemo lang={lang} />
    </main>
  );
}
