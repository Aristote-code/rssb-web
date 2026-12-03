import { Reveal } from "@/components/site/reveal";
import type { RateTable, Resolved } from "@/content/types";

type DialTilesProps = {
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
 * The phone page's moment: the main codes as large mono "dial" tiles, each a tel: link (on a phone it
 * opens the dialler with the code typed in), with what it does and who runs it. The values come from
 * the codes table rows, so the table below stays the full record.
 */
export function DialTiles({ table, ids, codeColumn = "code", doesColumn = "does", whereColumn = "where" }: DialTilesProps) {
  const rows = ids.map((id) => table.rows.find((r) => r.id === id)).filter((r): r is NonNullable<typeof r> => Boolean(r));
  return (
    <Reveal as="ul" className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
      {rows.map((row) => {
        const code = row.cells[codeColumn];
        return (
          <li key={row.id} className="grid">
            <a
              href={telHref(code)}
              className="flex flex-col gap-16 rounded-xl border border-default bg-surface p-24 transition-colors duration-site-quick ease-site hover:bg-subtle focus-visible:focus-ring"
            >
              <span className="font-mono text-site-h2 tabular-nums text-primary">{code}</span>
              <span className="flex flex-col gap-4">
                <span className="text-content-regular text-primary">{row.cells[doesColumn]}</span>
                <span className="font-mono text-site-stamp text-muted">{row.cells[whereColumn]}</span>
              </span>
            </a>
          </li>
        );
      })}
    </Reveal>
  );
}
