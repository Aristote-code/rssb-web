import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import type { Resolved, Stamp } from "@/content/types";
import type { Lang } from "@/lib/i18n";

export type DatedRow = {
  id: string;
  date: string;
  title: string;
  body: string;
  check?: boolean;
  ref?: string;
  /** A measured change under the row: what, before → now, and its stamp. */
  change?: { label: string; before: string; after: string; stamp: Resolved<Stamp> };
};

/**
 * Dated rows on the stage (Framer S54 / S76, 9 Dec 2026): one row per date, a white hairline over each
 * and under the last; the date at the left, what changed in the middle, and, when it was measured, its
 * before → now as one stamped line at the right, the before → now never broken (the label may wrap
 * before it). On phones the date sits over the rest. The arrow is read as `to`.
 */
export function DatedRows({ lang, rows, to, label }: { lang: Lang; rows: DatedRow[]; to: string; label: string }) {
  if (rows.length === 0) return null;
  return (
    <ol aria-label={label} className="site-dated-rows">
      {rows.map((row) => (
        <li key={row.id} className="site-dated-row">
          <p className="site-dated-date text-content-accent site-on-dark">{row.date}</p>
          <div className="flex flex-col gap-4">
            <h3 className="site-title-sm site-on-dark">{row.title}</h3>
            <p className="text-content-regular site-on-dark-soft">
              {row.body} <CheckMark lang={lang} check={row.check} refId={row.ref} />
            </p>
          </div>
          {row.change ? (
            <div className="site-dated-change">
              <p className="text-content-regular site-on-dark-soft">
                {row.change.label}:{" "}
                <span className="whitespace-nowrap">
                  <span className="site-on-dark font-semibold">{row.change.before}</span> <span aria-hidden="true">→</span>
                  <span className="sr-only">{to}</span> <span className="site-on-dark font-semibold">{row.change.after}</span>
                </span>
              </p>
              <QuietStamp lang={lang} asAt={row.change.stamp.asAt} source={row.change.stamp.source} sourceLong={row.change.stamp.sourceLong} check={row.change.stamp.check} tone="ink" />
            </div>
          ) : (
            <span className="site-dated-change" aria-hidden="true" />
          )}
        </li>
      ))}
    </ol>
  );
}
