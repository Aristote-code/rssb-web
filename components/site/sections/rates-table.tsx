import { DataTable } from "@/components/site/blocks/data-table";
import { CheckMark } from "@/components/site/check-mark";
import { SourceStamp } from "@/components/site/source-stamp";
import { Bars } from "@/components/site/sections/bars";
import type { RateTable, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type RatesTableProps = {
  lang: Lang;
  table: Resolved<RateTable>;
  className?: string;
  /**
   * comparison: Framer's comparison table with a sticky header (S38) beside its chart card (S58): rows
   * about 100 tall with the values at 18, the header row held under the bar from 1024, and the rate over
   * time as tall bars in tracks with their values large.
   */
  variant?: "default" | "comparison";
};

/**
 * Rates as one clipped radius-24 table (8 Dec 2026): the header row 14 secondary on the tint, rows
 * alternating white and tint with no lines, numbers right-aligned in tabular figures, the caption for
 * screen readers, a status word on the row in force. A table of sentences keeps a readable width and
 * scrolls sideways inside itself on phones with its first column held; the page never does. With a
 * timeline, the rate over time is a bar chart in a tint card beside it. Under it, who pays and the stamp.
 */
export function RatesTable({ lang, table, className, variant = "default" }: RatesTableProps) {
  const comparison = variant === "comparison";
  if (table.rows.length === 0 || table.columns.length === 0) return null;
  const anyCheck = table.stamp.check || table.rows.some((r) => r.check);
  return (
    <div className={cn("flex flex-col gap-24", className)}>
      <div className={cn("flex flex-col gap-8", table.timeline && (comparison ? "lg:flex-row lg:items-start" : "lg:flex-row lg:items-stretch"))}>
        {table.timeline ? (
          comparison ? (
            <div className="site-chart-card site-tint site-r-card flex flex-col gap-24 p-16 md:p-24 lg:w-5/12">
              <p className="site-title-sm px-8 pt-8 text-primary">{table.timeline.label}</p>
              <Bars bars={table.timeline.bars} label={table.timeline.label} variant="tracks" className="flex-1" />
            </div>
          ) : (
            <div className="site-tint site-r-card flex flex-col justify-end gap-24 p-24 md:p-32 lg:w-5/12">
              <p className="text-content-accent text-primary">{table.timeline.label}</p>
              <Bars bars={table.timeline.bars} label={table.timeline.label} />
            </div>
          )
        ) : null}
        <DataTable
          caption={table.caption}
          wide={table.layout === "text"}
          comparison={comparison}
          className={cn(table.timeline && "lg:flex-1")}
          columns={table.columns.map((column) => ({ id: column.id, label: column.label, align: column.align ?? "start" }))}
          rows={table.rows.map((row) => ({
            id: row.id,
            cells: Object.fromEntries(
              table.columns.map((column, i) => [
                column.id,
                i === 0 ? (
                  <span className="inline-flex flex-wrap items-center gap-8">
                    {row.cells[column.id]}
                    {row.status ? <span className="text-caption-regular font-normal text-secondary">{row.status.label}</span> : null}
                    <CheckMark lang={lang} check={row.check} refId={row.ref} />
                  </span>
                ) : (
                  row.cells[column.id]
                ),
              ]),
            ),
          }))}
        />
      </div>
      <div className="flex flex-col gap-8">
        {table.note ? <p className="text-content-regular text-secondary">{table.note}</p> : null}
        <SourceStamp lang={lang} asAt={table.stamp.asAt} source={table.stamp.source} sourceLong={table.stamp.sourceLong} check={anyCheck} />
      </div>
    </div>
  );
}
