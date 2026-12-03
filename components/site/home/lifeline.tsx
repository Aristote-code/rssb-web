import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { Section } from "@/components/site/section";
import { SiteLink } from "@/components/site/site-link";
import { Icon, type IconName } from "@/components/ui/icon";
import type { Homepage, LifeMoment, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/**
 * Lifeline (dark), the page's signature: six stages of life on one continuous line, a node per
 * stage, each linking to its life-moment page and naming the schemes that apply and one next step. On phones the line scrolls sideways
 * with snap; the region is focusable so the keyboard can scroll it.
 */
export function Lifeline({ lang, home, moments }: { lang: Lang; home: Resolved<Homepage>; moments: Resolved<LifeMoment>[] }) {
  const copy = home.lifeline;
  return (
    <Section tone="dark" aria-labelledby="home-lifeline">
      <Container className="flex flex-col gap-48 md:gap-64">
        <div className="flex flex-col gap-16 md:flex-row md:items-end md:justify-between md:gap-64">
          <h2 id="home-lifeline" className="site-measure font-serif text-site-h2 text-primary">
            {copy.heading}
          </h2>
          <p className="site-measure text-site-lead text-secondary">{copy.lead}</p>
        </div>
        <div
          role="region"
          aria-label={copy.regionLabel}
          tabIndex={0}
          className="site-lifeline -mx-16 overflow-x-auto px-16 pb-8 focus-visible:focus-ring focus-visible:focus-ring-inverse sm:-mx-24 sm:px-24 lg:mx-0 lg:overflow-visible lg:px-0"
        >
          <Reveal as="ol" className="relative flex w-max lg:grid lg:w-full lg:grid-cols-6">
            {moments.map((moment, i) => (
              <li key={moment.id} className="site-lifeline-item relative flex flex-col gap-24 pr-24">
                {/* The line: drawn under every node, so it runs unbroken from the first stage to the container's edge. */}
                <span aria-hidden="true" className="site-lifeline-line absolute block" />
                <span aria-hidden="true" className="site-lifeline-node relative flex items-center justify-center">
                  <Icon name={moment.icon as IconName} variant="bulk" size={20} className="text-icon-brand" />
                </span>
                <div className="flex flex-col gap-16">
                  <p className="font-mono text-site-stamp text-muted">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="font-serif text-site-h3 text-primary">
                    <SiteLink
                      lang={lang}
                      path={`/life/${moment.slug}`}
                      className="rounded-sm underline-offset-4 transition-colors duration-site-quick ease-site hover:underline focus-visible:focus-ring focus-visible:focus-ring-inverse"
                    >
                      {moment.title}
                    </SiteLink>
                  </h3>
                  <div className="flex flex-col gap-4">
                    <p className="sr-only">{copy.schemesLabel}</p>
                    <ul className="flex flex-col gap-4">
                      {moment.schemes.map((s) => (
                        <li key={s} className="text-caption-regular text-secondary">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <SiteLink
                    lang={lang}
                    path={moment.nextStep.path}
                    className="w-fit rounded-sm text-caption-medium text-primary underline underline-offset-4 transition-colors duration-site-quick ease-site hover:text-secondary focus-visible:focus-ring focus-visible:focus-ring-inverse"
                  >
                    {moment.nextStep.label}
                  </SiteLink>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
