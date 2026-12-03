import { SourceStamp } from "@/components/site/source-stamp";
import { Chart } from "@/components/ui/chart";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Resolved, Series } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export type SeriesLabels = {
  /** The stamp column's header: "Source". */
  source: string;
};

type SeriesTableProps = {
  lang: Lang;
  series: Resolved<Series>;
  labels: SeriesLabels;
  /** Show the series' title as the table's visible heading (the "by year" tables), or only to screen readers. */
  showTitle?: boolean;
  /** Oldest first (a growth series) or as given (newest first). */
  order?: "given" | "oldest-first";
  className?: string;
};

function ordered(series: Resolved<Series>, order: "given" | "oldest-first") {
  return order === "oldest-first" ? [...series.points].sort((a, b) => a.id.localeCompare(b.id)) : series.points;
}

/**
 * A series as a plain table (the design-system Table): the period, the value as printed, and the stamp of
 * that one value (its date and source in the mono), because sources differ from year to year (audited
 * statements, RSSB, the press). A value read by OCR or given only in the press is marked for review. The
 * series' note closes it.
 */
export function SeriesTable({ lang, series, labels, showTitle = false, order = "given", className }: SeriesTableProps) {
  if (series.points.length === 0) return null;
  const headingId = `series-${series.id}-title`;
  return (
    <div className={cn("flex min-w-0 flex-col gap-16", className)}>
      {showTitle ? (
        <h3 id={headingId} className="text-highlight-medium text-primary">
          {series.title}
        </h3>
      ) : null}
      <Table density="compact" className="site-table">
        <TableCaption visuallyHidden>{series.title}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>{series.categoryLabel}</TableHead>
            <TableHead align="end">{series.valueLabel}</TableHead>
            <TableHead>{labels.source}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ordered(series, order).map((point) => (
            <TableRow key={point.id}>
              <TableCell primary>
                <span className="font-mono text-site-stamp tabular-nums">{point.label}</span>
              </TableCell>
              <TableCell align="end">
                <span className="tabular-nums">{point.display}</span>
              </TableCell>
              <TableCell>
                <SourceStamp lang={lang} asAt={point.asAt} source={point.source} sourceLong={point.sourceLong} check={point.check} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {series.note ? <p className="text-caption-regular text-secondary">{series.note}</p> : null}
    </div>
  );
}

type SeriesChartProps = {
  lang: Lang;
  series?: Resolved<Series>;
  labels: SeriesLabels;
  className?: string;
};

/**
 * The page's one main chart (unslop: one chart drawn with care, one accent, a muted grid, an accessible
 * table): the design-system Chart as columns in the indigo chart colour, oldest year first, with its title,
 * its point in one sentence, a tooltip on hover and focus and its own "View as table". Under it, always
 * visible, the same values in a SeriesTable with each year's stamp, so every point is dated and sourced.
 */
export function SeriesChart({ lang, series, labels, className }: SeriesChartProps) {
  if (!series || series.points.length === 0) return null;
  const points = ordered(series, "oldest-first");
  return (
    <div className={cn("flex flex-col gap-40", className)}>
      <div className="site-card rounded-xl border border-default bg-surface p-24 md:p-32">
        <Chart
          variant="bar"
          size="lg"
          title={series.title}
          titleAs="h3"
          summary={series.summary}
          categoryLabel={series.categoryLabel}
          unit={series.unit}
          valueFormat={series.valueFormat ?? "number"}
          series={[{ key: "value", label: series.valueLabel }]}
          data={points.map((p) => ({ label: p.label, values: { value: p.value } }))}
        />
      </div>
      <SeriesTable lang={lang} series={series} labels={labels} order="oldest-first" />
    </div>
  );
}
