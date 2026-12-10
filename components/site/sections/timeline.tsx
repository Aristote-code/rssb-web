import Image from "next/image";
import { CheckMark } from "@/components/site/check-mark";
import { CardName } from "@/components/site/blocks/arrow";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { SiteLink } from "@/components/site/site-link";
import type { Figure, Resolved, TimelineEra } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type TimelineProps = {
  lang: Lang;
  eras: Resolved<TimelineEra>[];
  /** The figures entries name by id (each shown with its stamp). */
  figures?: Resolved<Figure>[];
};

/** An era's entries grouped by the year in their date ("14 Dec 2010" → 2010), oldest first as given. */
function byYear<T extends { date: string }>(entries: T[]) {
  const groups: { year: string; entries: T[] }[] = [];
  for (const entry of entries) {
    const year = entry.date.match(/\d{4}/)?.[0] ?? entry.date;
    const last = groups[groups.length - 1];
    if (last && last.year === year) last.entries.push(entry);
    else groups.push({ year, entries: [entry] });
  }
  return groups;
}

/**
 * RSSB's history (rollout C, 8 Dec 2026; Framer S33): era by era, each era's name and span as a heading
 * row, then year by year the giant year numeral in navy (160 from 1024) on the left, staying in view while
 * its entries pass, and the entries in a text column on the right: the date, what happened at 18, one
 * line at 18 in the secondary colour, its source, and where the library has one a photo tile or a figure
 * on an ink tile, and an arrow link. No line, no nodes. One column on phones. Empty-safe.
 */
export function Timeline({ lang, eras, figures = [] }: TimelineProps) {
  const list = eras.filter((era) => era.entries.length > 0);
  if (list.length === 0) return null;
  return (
    <div className="flex flex-col gap-96">
      {list.map((era) => (
        <section key={era.id} aria-labelledby={`era-${era.id}`} className="flex flex-col gap-48">
          <header className="flex flex-col gap-8">
            <p className="text-caption-regular tabular-nums text-secondary">{era.years}</p>
            <h2 id={`era-${era.id}`} className="text-site-h2 text-primary">
              <span className="sr-only">{era.years}: </span>
              {era.title}
            </h2>
            {era.lead ? <p className="site-measure text-site-lead text-secondary">{era.lead}</p> : null}
          </header>
          <ol className="flex flex-col gap-64 lg:gap-96">
            {byYear(era.entries).map((group) => (
              <li key={group.year} className="grid gap-24 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p aria-hidden="true" className="site-year site-year-sticky">
                    {group.year}
                  </p>
                </div>
                <ol className="flex flex-col gap-48 lg:col-span-7 lg:pt-16">
                  {group.entries.map((entry) => {
                    const figure = entry.figureId ? figures.find((f) => f.id === entry.figureId) : undefined;
                    return (
                      <li key={entry.id} className="site-year-text flex flex-col gap-12">
                        {entry.image ? (
                          <div className="site-year-tile site-r-card mb-8 bg-muted">
                            <Image src={entry.image.src} alt={entry.image.alt} fill sizes="336px" className="object-cover" />
                          </div>
                        ) : figure ? (
                          <div className="site-year-tile site-ink site-r-card mb-8 flex flex-col justify-end gap-4 p-24">
                            <p className="site-title-lg tabular-nums site-on-dark">{figure.value}</p>
                            <p className="text-caption-regular site-on-dark-soft">{figure.label}</p>
                            <QuietStamp lang={lang} asAt={figure.asAt} source={figure.source} sourceLong={figure.sourceLong} check={figure.check} />
                          </div>
                        ) : null}
                        <p className="text-caption-regular tabular-nums text-secondary">
                          <time>{entry.date}</time>
                        </p>
                        <h3 className="site-title-sm text-primary">
                          {entry.title} <CheckMark lang={lang} check={entry.check} refId={entry.ref} />
                        </h3>
                        <p className="text-site-lead text-secondary">{entry.body}</p>
                        <p className="text-site-stamp text-muted">{entry.source}</p>
                        {entry.link ? (
                          <SiteLink lang={lang} path={entry.link.path} className="site-arrow-link group self-start text-content-accent focus-visible:focus-ring">
                            <CardName>{entry.link.label}</CardName>
                          </SiteLink>
                        ) : null}
                      </li>
                    );
                  })}
                </ol>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
