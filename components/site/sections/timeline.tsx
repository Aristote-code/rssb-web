import Image from "next/image";
import { CheckMark } from "@/components/site/check-mark";
import { Reveal } from "@/components/site/reveal";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Link } from "@/components/ui/link";
import type { Figure, Resolved, TimelineEra } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type TimelineProps = {
  lang: Lang;
  eras: Resolved<TimelineEra>[];
  /** The figures entries name by id (each shown with its stamp). */
  figures?: Resolved<Figure>[];
};

/**
 * RSSB's history, era by era (PATTERNS T13 §5, Framer About's timeline turned vertical): the era's span
 * set large in the serif on the left, staying in view from 1024 while its entries pass; the entries on one
 * hairline on the right, oldest first, each with its date in the mono, what happened, one line, its source,
 * and where the library has one a stamped figure, a photo or a link. One column on phones. Empty-safe.
 */
export function Timeline({ lang, eras, figures = [] }: TimelineProps) {
  const list = eras.filter((era) => era.entries.length > 0);
  if (list.length === 0) return null;
  return (
    <div className="flex flex-col gap-64">
      {list.map((era) => (
        <section key={era.id} aria-labelledby={`era-${era.id}`} className="grid gap-32 lg:grid-cols-12 lg:gap-24">
          <header className="flex flex-col gap-12 lg:col-span-5">
            <div className="site-sticky-head flex flex-col gap-12">
              <p aria-hidden="true" className="site-era-years font-serif tabular-nums text-primary">
                {era.years}
              </p>
              <h2 id={`era-${era.id}`} className="font-serif text-site-h3 text-primary">
                <span className="sr-only">{era.years}: </span>
                {era.title}
              </h2>
              {era.lead ? <p className="site-measure-narrow text-content-regular text-secondary">{era.lead}</p> : null}
            </div>
          </header>
          <Reveal as="ol" className="site-timeline flex flex-col gap-48 lg:col-span-7">
            {era.entries.map((entry) => {
              const figure = entry.figureId ? figures.find((f) => f.id === entry.figureId) : undefined;
              return (
                <li key={entry.id} className="relative flex gap-24">
                  <span aria-hidden="true" className="site-timeline-node relative mt-4 shrink-0" />
                  <div className="flex min-w-0 flex-1 flex-col gap-8">
                    <p className="font-mono text-site-stamp tabular-nums text-secondary">
                      <time>{entry.date}</time>
                    </p>
                    <h3 className="text-highlight-medium text-primary">
                      {entry.title} <CheckMark lang={lang} check={entry.check} refId={entry.ref} />
                    </h3>
                    <p className="site-reading text-content-regular text-secondary">{entry.body}</p>
                    {figure ? (
                      <div className="mt-8 flex flex-col gap-4 border-l border-strong pl-16">
                        <p className="font-serif text-site-h3 tabular-nums text-primary">{figure.value}</p>
                        <p className="text-caption-regular text-secondary">{figure.label}</p>
                        <SourceStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} />
                      </div>
                    ) : null}
                    {entry.image ? (
                      <figure className="mt-8 flex max-w-measure-narrow flex-col gap-8">
                        <div className="site-media-entry relative overflow-hidden rounded-lg">
                          <Image src={entry.image.src} alt={entry.image.alt} fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
                        </div>
                        {entry.image.credit ? <figcaption className="font-mono text-site-stamp text-muted">{entry.image.credit}</figcaption> : null}
                      </figure>
                    ) : null}
                    <div className="flex flex-wrap items-center gap-x-24 gap-y-8">
                      <p className="font-mono text-site-stamp text-muted">{entry.source}</p>
                      {entry.link ? (
                        <Link asChild variant="standalone" size="sm" arrow="forward">
                          <SiteLink lang={lang} path={entry.link.path}>
                            {entry.link.label}
                          </SiteLink>
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </Reveal>
        </section>
      ))}
    </div>
  );
}
