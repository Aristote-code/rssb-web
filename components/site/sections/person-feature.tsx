import { CheckMark } from "@/components/site/check-mark";
import { Portrait } from "@/components/site/sections/people-grid";
import { SourceStamp } from "@/components/site/source-stamp";
import type { CeoMessage, Leader, Resolved, Stamp } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type PersonFeatureProps = {
  lang: Lang;
  person: Resolved<Leader>;
  /** The person's own line, as said (the homepage's CEO quote): shown large with its rendering. */
  quote?: Pick<Resolved<CeoMessage>, "quote" | "translation" | "source">;
  quoteLabel?: string;
  sinceLabel: string;
  stamp?: Resolved<Stamp>;
};

/**
 * One person given room (Framer About's founders, PATTERNS §5.6): the portrait at the left, then the name
 * set large, the role, the biography in the reading measure, and their own line to members
 * as a quote with its rendering, in a tint card (no rule). For the Chief Executive Officer on the leadership page.
 */
export function PersonFeature({ lang, person, quote, quoteLabel, sinceLabel, stamp }: PersonFeatureProps) {
  return (
    <div className="grid gap-32 md:grid-cols-12 md:gap-24">
      <div className="md:col-span-5 lg:col-span-4">
        <Portrait person={person} priority sizes="(min-width: 1024px) 384px, (min-width: 768px) 40vw, 100vw" />
      </div>
      <div className="flex flex-col gap-32 md:col-span-7 lg:col-span-7 lg:col-start-6">
        <div className="flex flex-col gap-8">
          <h3 className="text-site-h2 text-primary">
            {person.name} <CheckMark lang={lang} check={person.check} refId={person.ref} />
          </h3>
          <p className="text-site-lead text-secondary">{person.role}</p>
          {person.since ? (
            <p className="text-caption-regular text-secondary">
              {sinceLabel} {person.since}
            </p>
          ) : null}
        </div>
        {person.bio ? <p className="site-reading text-site-lead text-primary">{person.bio}</p> : null}
        {quote ? (
          <figure className="site-tint site-r-card flex flex-col gap-12 p-24 md:p-32">
            {quoteLabel ? <figcaption className="text-caption-medium text-secondary">{quoteLabel}</figcaption> : null}
            <blockquote className="flex flex-col gap-4">
              <p lang={quote.quote.lang} className="text-site-h2 text-primary">
                “{quote.quote.text}”
              </p>
              <p className="text-site-h3 text-secondary">{quote.translation}</p>
            </blockquote>
            <p className="text-caption-regular text-secondary">{quote.source}</p>
          </figure>
        ) : null}
        {stamp ? <SourceStamp lang={lang} asAt={stamp.asAt} source={stamp.source} check={stamp.check} /> : null}
      </div>
    </div>
  );
}
