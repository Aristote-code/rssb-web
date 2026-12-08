import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import type { RateTable, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type DialTilesProps = {
  lang: Lang;
  table: Resolved<RateTable>;
  /** Row ids of the table to show as tiles, in order. */
  ids: string[];
  /** Column ids: the code, what it does, who runs it. */
  codeColumn?: string;
  doesColumn?: string;
  whereColumn?: string;
};

/** "*506#" → "tel:*506%23"; "4044" → "tel:4044". */
function telHref(code: string) {
  return `tel:${code.replace(/#/g, "%23")}`;
}

/**
 * The phone page's picture (rollout B, 8 Dec 2026): the main codes, each an ink card with the dial string
 * at the display size in mono (so * and # read), what it does, the network that runs it and the table's
 * quiet stamp. The whole card is a tel: link (on a phone it opens the dialler with the code typed in).
 * Two a row from 640, four from 1024. The values come from the codes table rows, so the table below
 * stays the full record.
 */
export function DialTiles({ lang, table, ids, codeColumn = "code", doesColumn = "does", whereColumn = "where" }: DialTilesProps) {
  const rows = ids.map((id) => table.rows.find((r) => r.id === id)).filter((r): r is NonNullable<typeof r> => Boolean(r));
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {rows.map((row) => {
        const code = row.cells[codeColumn];
        return (
          <li key={row.id} className="flex">
            <a
              href={telHref(code)}
              className="site-ink site-r-card site-dial-card group flex w-full flex-col justify-between gap-32 p-24 focus-visible:focus-ring lg:p-32"
            >
              <span className="site-dial-code font-mono site-on-dark">{code}</span>
              <span className="flex flex-col gap-8">
                <span className="text-content-regular site-on-dark">
                  {row.cells[doesColumn]} <CheckMark lang={lang} check={row.check} refId={row.ref} />
                </span>
                <span className="text-caption-regular site-on-dark-soft">{row.cells[whereColumn]}</span>
                <QuietStamp lang={lang} asAt={table.stamp.asAt} source={table.stamp.source} sourceLong={table.stamp.sourceLong} check={table.stamp.check} className="pt-8" />
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
