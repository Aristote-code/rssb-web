import type * as React from "react";

/* Selawik draws the ellipsis (U+2026) as a blank, so a quoted "…" is set in the system face. */
function withEllipsis(text: string): React.ReactNode {
  const parts = text.split("…");
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 ? <span className="site-ellipsis">…</span> : null}
    </span>
  ));
}

/**
 * A giant quote on the dark stage (Framer S59 / S44, 9 Dec 2026), centred: the words that introduce it
 * at 76% white, the quoted words in white, the same large size; who said it under them, then its stamp.
 */
export function GiantQuote({ lead, text, attribution, stamp }: { lead?: string; text: string; attribution: string; stamp?: React.ReactNode }) {
  return (
    <figure className="site-giant-quote">
      <p className="site-giant-quote-text text-site-h1">
        {lead ? <span className="site-on-dark-soft">{lead} </span> : null}
        <span className="site-on-dark">{withEllipsis(text)}</span>
      </p>
      <figcaption className="flex flex-col items-center gap-8">
        <span className="text-site-lead site-on-dark-soft">{attribution}</span>
        {stamp}
      </figcaption>
    </figure>
  );
}
