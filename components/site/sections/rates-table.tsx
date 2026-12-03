import { CheckMark } from "@/components/site/check-mark";
import { SourceStamp } from "@/components/site/source-stamp";
import { Bars } from "@/components/site/sections/bars";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { RateTable, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type RatesTableProps = { lang: Lang; table: Resolved<RateTable>; className?: string };

/**
 * Rates in one rounded box (the design-system Table): hairline rows 56 tall, numbers right-aligned in
 * tabular figures, the caption for screen readers, the effective date in the first column, a status
 * word on the row in force. Under it, who pays and the stamp. With a timeline, the rate over time is
 * drawn as bars beside the table. Phones: a table that does not fit scrolls sideways inside its own
 * region (focusable, named by the caption); the page never does.
 */
export function RatesTable({ lang, table, className }: RatesTableProps) {
  if (table.rows.length === 0 || table.columns.length === 0) return null;
  const anyCheck = table.stamp.check || table.rows.some((r) => r.check);
  return (
    <div className={cn("flex flex-col gap-24", className)}>
      <div className={cn("flex flex-col gap-40", table.timeline && "lg:flex-row lg:items-end lg:gap-64")}>
        {table.timeline ? (
          <div className="flex flex-col gap-16 lg:w-5/12">
            <p className="text-content-accent text-primary">{table.timeline.label}</p>
            <Bars bars={table.timeline.bars} label={table.timeline.label} />
          </div>
        ) : null}
        {/* RSSB-GAP: Table responsive="stack" keeps its header row display:block from 768 ([thead>&]:block
            outranks md:table-row), so text tables scroll inside their region on phones instead. */}
        <Table responsive="scroll" className={cn(table.timeline && "lg:flex-1", table.layout === "text" && "site-table-text")}>
          <TableCaption visuallyHidden>{table.caption}</TableCaption>
          <TableHeader>
            <TableRow>
              {table.columns.map((column) => (
                <TableHead key={column.id} align={column.align ?? "start"}>
                  {column.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {table.rows.map((row) => (
              <TableRow key={row.id}>
                {table.columns.map((column, i) => (
                  <TableCell key={column.id} align={column.align ?? "start"} primary={i === 0} className={cn(column.align !== "end" && "whitespace-normal")}>
                    {i === 0 ? (
                      <span className="inline-flex flex-wrap items-center gap-8">
                        {row.cells[column.id]}
                        {row.status ? (
                          <Badge variant={row.status.tone === "primary" ? "primary" : "neutral"} size="sm">
                            {row.status.label}
                          </Badge>
                        ) : null}
                        <CheckMark lang={lang} check={row.check} refId={row.ref} />
                      </span>
                    ) : (
                      row.cells[column.id]
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="flex flex-col gap-8">
        {table.note ? <p className="text-content-regular text-secondary">{table.note}</p> : null}
        <SourceStamp lang={lang} asAt={table.stamp.asAt} source={table.stamp.source} sourceLong={table.stamp.sourceLong} check={anyCheck} />
      </div>
    </div>
  );
}
