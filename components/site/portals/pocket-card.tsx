import type * as React from "react";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import type { PocketCardRow, Resolved, Stamp } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { fieldClasses } from "@/lib/story-art";

type PocketCardProps = {
  lang: Lang;
  rows: Resolved<PocketCardRow>[];
  stub: { label: string; lines: Resolved<PocketCardRow>[] };
  foot: { text: string; check?: boolean; ref?: string };
  stamp: Resolved<Stamp>;
  label: string;
};

function Code({ row }: { row: Resolved<PocketCardRow> }) {
  return row.href ? (
    <a href={row.href} className="site-pocket-code font-mono site-on-dark rounded-sm focus-visible:focus-ring focus-visible:focus-ring-inverse">
      {row.code}
    </a>
  ) : (
    <span className="site-pocket-code font-mono site-on-dark">{row.code}</span>
  );
}

function Rows({ lang, rows, label }: { lang: Lang; rows: Resolved<PocketCardRow>[]; label?: string }) {
  return (
    <dl className="site-pocket-rows" aria-label={label}>
      {rows.map((row, i) => (
        <div key={row.id} className="site-pocket-row" style={{ "--i": i } as React.CSSProperties}>
          <dt>
            <Code row={row} />
          </dt>
          <dd className="flex flex-col gap-4">
            <span className="text-content-regular site-on-dark">
              {row.text} <CheckMark lang={lang} check={row.check} refId={row.ref} />
            </span>
            {row.by ? <span className="text-site-stamp site-stamp-on-ink">{row.by}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * The pocket card (9 Dec 2026, plan-B.md › Phone and USSD): the page's one list of codes, as a card to
 * keep. An ink card with a violet colour field from its top right; a row per code (the code in mono at
 * 32, what it does, who runs it); below a perforation, the stub with the free lines; at its foot what
 * has no code yet, and the stamp. Under it the lip of the tint sleeve it came out of. As it enters the
 * card rises out of the sleeve by its full height, its rows clearing the lip in turn. The codes that a
 * phone can dial straight from the page are tel: links. Out of the sleeve without scripts and under
 * reduced motion.
 */
export function PocketCard({ lang, rows, stub, foot, stamp, label }: PocketCardProps) {
  return (
    <div data-story-reveal className="site-pocket">
      <div className="site-pocket-slot">
        <div className={`site-pocket-card site-r-card ${fieldClasses({ hue: "violet", from: "top-right" })}`}>
          <Rows lang={lang} rows={rows} label={label} />
          <div className="site-pocket-perf" aria-hidden="true" />
          <div className="site-pocket-stub">
            <p className="text-content-accent site-on-dark">{stub.label}</p>
            <Rows lang={lang} rows={stub.lines} label={stub.label} />
          </div>
          <div className="site-pocket-foot">
            <p className="text-content-regular site-on-dark-soft">
              {foot.text} <CheckMark lang={lang} check={foot.check} refId={foot.ref} />
            </p>
            <QuietStamp lang={lang} asAt={stamp.asAt} source={stamp.source} sourceLong={stamp.sourceLong} check={stamp.check} tone="ink" />
          </div>
        </div>
      </div>
      <div className="site-pocket-sleeve" aria-hidden="true" />
    </div>
  );
}
