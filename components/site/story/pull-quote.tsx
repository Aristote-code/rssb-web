import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import type { Resolved, Stamp } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/**
 * A pull quote (Framer S44, 9 Dec 2026): the words at 28 in full strength beside a hairline, then who
 * said them and the quiet stamp. No panel and no portrait.
 */
export function PullQuote({ lang, text, who, stamp }: { lang: Lang; text: string; who: string; stamp: Resolved<Stamp> }) {
  return (
    <figure className="site-pull-quote">
      <blockquote className="site-measure-wide text-site-h3 text-primary">
        <p>“{text}”</p>
      </blockquote>
      <figcaption className="flex flex-col gap-4">
        <span className="text-content-regular text-secondary">{who}</span>
        <QuietStamp lang={lang} asAt={stamp.asAt} source={stamp.source} sourceLong={stamp.sourceLong} check={stamp.check} tone="light" />
      </figcaption>
    </figure>
  );
}
