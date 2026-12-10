import { CheckMark } from "@/components/site/check-mark";
import { Portrait } from "@/components/site/sections/people-grid";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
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
 * One person given room (rollout C, Framer S32): the portrait card at the left and an ink panel beside it
 * with the name set large, the role, since when, the biography and their own line to members as a quote
 * with its rendering. For the Chief Executive Officer on the leadership page.
 */
export function PersonFeature({ lang, person, quote, quoteLabel, sinceLabel, stamp }: PersonFeatureProps) {
  return (
    <div className="grid gap-8 md:grid-cols-12">
      <div className="md:col-span-5">
        <Portrait person={person} priority sizes="(min-width: 1024px) 520px, (min-width: 768px) 40vw, 100vw" />
      </div>
      <div className="site-ink site-r-card flex flex-col justify-between gap-32 p-24 md:col-span-7 lg:p-48">
        <div className="flex flex-col gap-8">
          <h3 className="text-site-h2 site-on-dark">
            {person.name} <CheckMark lang={lang} check={person.check} refId={person.ref} />
          </h3>
          <p className="text-site-lead site-on-dark-soft">{person.role}</p>
          {person.since ? (
            <p className="text-caption-regular site-on-dark-faint">
              {sinceLabel} {person.since}
            </p>
          ) : null}
        </div>
        {person.bio ? <p className="site-reading text-site-lead site-on-dark-soft">{person.bio}</p> : null}
        {quote ? (
          <figure className="flex flex-col gap-12">
            {quoteLabel ? <figcaption className="text-caption-medium site-on-dark-faint">{quoteLabel}</figcaption> : null}
            <blockquote className="flex flex-col gap-4">
              <p lang={quote.quote.lang} className="site-statement site-on-dark">
                “{quote.quote.text}”
              </p>
              <p className="text-site-lead site-on-dark-soft">{quote.translation}</p>
            </blockquote>
            <p className="text-site-stamp site-on-dark-faint">{quote.source}</p>
          </figure>
        ) : null}
        {stamp ? <QuietStamp lang={lang} asAt={stamp.asAt} source={stamp.source} check={stamp.check} /> : null}
      </div>
    </div>
  );
}
