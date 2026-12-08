import type * as React from "react";
import { cn } from "@/lib/cn";

export type DataColumn = { id: string; label: string; align?: "start" | "end" };
export type DataRow = { id: string; cells: Record<string, React.ReactNode> };

type DataTableProps = {
  /** Names the table for screen readers (a real <caption>, visually hidden) and its scrolling region. */
  caption: string;
  columns: DataColumn[];
  rows: DataRow[];
  /** A table of sentences: keeps a readable width below 1024 and scrolls inside itself, the first column held. */
  wide?: boolean;
  /**
   * comparison: Framer's comparison table (S38): rows about 100 tall with the values at 18, and from
   * 1024 the header row stays under the bar while the table scrolls past.
   */
  comparison?: boolean;
  className?: string;
};

/**
 * A table in the 8 Dec 2026 language (Framer's comparison table on white): one clipped radius-24
 * object; the header row 14px secondary on the tint, body rows alternating white and a lighter tint,
 * no lines; amounts right-aligned in tabular figures. A real <table> with a caption and column
 * headers; the object is a focusable region that scrolls sideways on phones, never the page.
 * RSSB-GAP: component · a borderless striped table · this file · site-data (app/globals.css) · the
 * design system's Table draws a hairline frame and ruled rows.
 */
export function DataTable({ caption, columns, rows, wide = false, comparison = false, className }: DataTableProps) {
  if (rows.length === 0 || columns.length === 0) return null;
  return (
    <div role="region" aria-label={caption} tabIndex={0} className={cn("site-data", wide && "site-data-wide", comparison && "site-data-comparison", className)}>
      <table>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.id} scope="col" data-align={column.align ?? "start"} className="text-caption-regular font-normal text-secondary">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column, i) =>
                i === 0 ? (
                  <th key={column.id} scope="row" data-align={column.align ?? "start"} className={comparison ? "site-title-sm text-primary" : "text-content-accent text-primary"}>
                    {row.cells[column.id]}
                  </th>
                ) : (
                  <td key={column.id} data-align={column.align ?? "start"} className={comparison ? "text-site-lead text-primary" : "text-content-regular text-primary"}>
                    {row.cells[column.id]}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
