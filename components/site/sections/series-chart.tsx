import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { DataTable } from "@/components/site/blocks/data-table";
import { SourceStamp } from "@/components/site/source-stamp";
import { Chart } from "@/components/ui/chart";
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
 * A series as a table (8 Dec 2026: one clipped radius-24 object, alternating rows, no lines): the
 * period, the value as printed (right, tabular) and the stamp of that one value, because sources differ
 * from year to year (audited statements, RSSB, the press). A value read by OCR or given only in the
 * press is marked for review. The series' note closes it.
 */
export function SeriesTable({ lang, series, labels, showTitle = false, order = "given", className }: SeriesTableProps) {
  if (series.points.length === 0) return null;
  return (
    <div className={cn("flex min-w-0 flex-col gap-16", className)}>
      {showTitle ? <h3 className="site-title-md text-primary">{series.title}</h3> : null}
      <DataTable
        caption={series.title}
        columns={[
          { id: "period", label: series.categoryLabel },
          { id: "value", label: series.valueLabel, align: "end" },
          { id: "source", label: labels.source },
        ]}
        rows={ordered(series, order).map((point) => ({
          id: point.id,
          cells: {
            period: <span className="tabular-nums">{point.label}</span>,
            value: <span className="tabular-nums">{point.display}</span>,
            source: <SourceStamp lang={lang} asAt={point.asAt} source={point.source} sourceLong={point.sourceLong} check={point.check} />,
          },
        }))}
      />
      {series.note ? <p className="text-content-regular text-secondary">{series.note}</p> : null}
    </div>
  );
}

type SeriesChartProps = {
  lang: Lang;
  series?: Resolved<Series>;
  labels: SeriesLabels;
  /**
   * full (default): the stamped SeriesTable under the chart. stamp (rollout C): one quiet line of the
   * years and their sources instead, for a page whose figures are tabled in full on key figures; the
   * chart keeps its own "View as table".
   */
  table?: "full" | "stamp";
  className?: string;
};

/**
 * The page's one main chart: the design-system Chart as columns in brand indigo, oldest year first,
 * with its title, its point in one sentence, a tooltip on hover and focus and its own "View as table",
 * in one tint card (8 Dec 2026). Under it, always visible, the same values in a SeriesTable with each
 * year's stamp, so every point is dated and sourced.
 */
export function SeriesChart({ lang, series, labels, table = "full", className }: SeriesChartProps) {
  if (!series || series.points.length === 0) return null;
  const points = ordered(series, "oldest-first");
  return (
    <div className={cn("flex flex-col gap-8", className)}>
      <div className="site-tint site-chart site-r-card p-24 md:p-40">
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
      {table === "full" ? (
        <SeriesTable lang={lang} series={series} labels={labels} order="oldest-first" />
      ) : (
        <QuietStamp
          lang={lang}
          tone="light"
          asAt={`${points[0].label}–${points[points.length - 1].label}`}
          source={Array.from(new Set(points.map((p) => p.source))).join(", ")}
          check={points.some((p) => p.check)}
          className="px-8"
        />
      )}
    </div>
  );
}
