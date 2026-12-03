import Image from "next/image";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Link } from "@/components/ui/link";
import type { CeoMessage, Figure, Homepage, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type TrustProps = { lang: Lang; home: Resolved<Homepage>; ceo: Resolved<CeoMessage>; audit?: Resolved<Figure> };

/** Trust: the CEO's line (portrait, quote, name and title) beside RSSB's first clean audit opinion. */
export function Trust({ lang, home, ceo, audit }: TrustProps) {
  const copy = home.trust;
  return (
    <Section tone="subtle" aria-labelledby="home-trust">
      <Container className="flex flex-col gap-40">
        <h2 id="home-trust" className="site-measure font-serif text-site-h2 text-primary">
          {copy.heading}
        </h2>
        <div className="flex flex-col gap-24 lg:flex-row">
          <figure className="flex flex-col gap-32 rounded-xl border border-default bg-surface p-24 md:flex-row md:items-end md:p-40 lg:w-7/12">
            <div className="site-portrait relative w-full max-w-measure-narrow shrink-0 overflow-hidden rounded-xl bg-muted md:w-5/12">
              <Image src={ceo.portrait.src} alt={ceo.portrait.alt} fill sizes="(min-width: 768px) 280px, 100vw" className="object-cover object-top" />
            </div>
            <div className="flex flex-col gap-24">
              <blockquote className="flex flex-col gap-8">
                <p lang={ceo.quote.lang} className="font-serif text-site-h1 text-primary">
                  “{ceo.quote.text}”
                </p>
                <p className="font-serif text-site-h3 text-secondary">{ceo.translation}</p>
              </blockquote>
              <figcaption className="flex flex-col gap-4">
                <p className="text-content-accent text-primary">{ceo.name}</p>
                <p className="text-caption-regular text-secondary">{ceo.role}</p>
              </figcaption>
            </div>
          </figure>
          {audit ? (
            <div className="flex flex-col justify-between gap-32 rounded-xl border border-default bg-surface p-24 md:p-40 lg:w-5/12">
              <div className="flex flex-col gap-8">
                <p className="text-caption-medium text-secondary">{audit.label}</p>
                <p className="font-serif text-site-figure text-primary">{audit.value}</p>
                <SourceStamp lang={lang} asAt={audit.asAt} source={audit.source} check={audit.check} />
              </div>
              <div className="flex flex-col gap-16">
                <p className="text-content-regular text-secondary">{copy.auditBody}</p>
                <Link asChild variant="standalone" size="md" arrow="forward">
                  <SiteLink lang={lang} path={copy.link.path}>
                    {copy.link.label}
                  </SiteLink>
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
