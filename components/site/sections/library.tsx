"use client";

import * as React from "react";
import { CardName } from "@/components/site/blocks/arrow";
import { ChipFilter } from "@/components/site/blocks/chip-filter";
import { CheckMark } from "@/components/site/check-mark";
import { TopicFilter, type TopicFilterMenu } from "@/components/site/sections/topic-filter";
import { Icon } from "@/components/ui/icon";
import type { Lang } from "@/lib/i18n";

export type LibraryRow = {
  id: string;
  title: string;
  /** One line under the title: what is in it, or what a law governs. */
  summary?: string;
  /** Who issued it, its languages: "RSSB · EN · RW". */
  meta?: string;
  /** As printed: "Sep 2026". */
  date: string;
  /** For the year filter: "2026", or "undated". */
  year: string;
  typeId: string;
  /** Scheme ids; none for RSSB as a whole. */
  schemeIds: string[];
  /** A law's status, as a Badge. */
  status?: { id: string; label: string; note?: string };
  /** The scheme pages that use it (laws). */
  links?: { label: string; path: string }[];
  /** A public address for the file; without one the row says the file is to be supplied. */
  url?: string;
  /** The old site's copy survives in the Internet Archive. */
  archived?: boolean;
  check?: boolean;
  refId?: string;
};

export type LibraryLabels = {
  filter: string;
  type: string;
  year: string;
  scheme: string;
  status: string;
  countOne: string;
  countOther: string;
  clearAll: string;
  empty: string;
  noFile: string;
  /** Said once above the list when some rows have no file yet: "Files to be supplied by RSSB". */
  noFiles?: string;
  archived: string;
  allSchemes: string;
  /** "Undated", for rows without a year. */
  undated: string;
  /** "Used on", before a law's scheme pages. */
  usedOn?: string;
  /** "Open the PDF" and "(opens in a new tab)". */
  open: string;
  newTab: string;
};

type Option = { value: string; label: string };

type LibraryProps = {
  lang: Lang;
  rows: LibraryRow[];
  /** The groups, in order: each row sits under its type. */
  types: Option[];
  schemes: Option[];
  statuses?: Option[];
  labels: LibraryLabels;
  /** The id prefix for the groups' headings (two libraries on one page stay unique). */
  id: string;
  /** bar (default): the design system's FilterBar on every dimension. chips: quiet chips by scheme only (the laws). */
  filter?: "bar" | "chips";
  /** "All", the chip that clears the chips. */
  allLabel?: string;
};

const RSSB = "rssb";

/**
 * A filterable library of documents (PATTERNS T11; Framer's S54 table list, 8 Dec 2026): tint rows in one
 * clipped radius-24 object per type, 2px apart, no rules. Each row: the title at 18, one line, a meta
 * line (who issued it, the schemes, a law's note, whether the file is still to come) and the date and a
 * law's status at the right. Only a row with a public file is a link: the whole row opens it in a new
 * tab, its title carrying the arrow. Rendered grouped by type, so it reads without scripts; once scripts
 * run, the design system's FilterBar filters by type, year, scheme and status (`filter="bar"`), or quiet
 * chips filter by scheme (`filter="chips"`), and the count is announced. Empty-safe.
 */
export function Library({ lang, rows, types, schemes, statuses, labels, id, filter = "bar", allLabel = "All" }: LibraryProps) {
  const [ready, setReady] = React.useState(false);
  const [type, setType] = React.useState<string[]>([]);
  const [year, setYear] = React.useState<string[]>([]);
  const [scheme, setScheme] = React.useState<string[]>([]);
  const [status, setStatus] = React.useState<string[]>([]);
  React.useEffect(() => setReady(true), []);
  if (rows.length === 0) return null;

  const years = [...new Set(rows.map((r) => r.year))].sort((a, b) => (a === "undated" ? 1 : b === "undated" ? -1 : b.localeCompare(a)));
  const yearOptions = years.map((y) => ({ value: y, label: y === "undated" ? labels.undated : y }));
  const schemeOptions = [...schemes.filter((s) => rows.some((r) => r.schemeIds.includes(s.value))), ...(rows.some((r) => r.schemeIds.length === 0) ? [{ value: RSSB, label: labels.allSchemes }] : [])];
  const typeOptions = types.filter((t) => rows.some((r) => r.typeId === t.value));
  const statusOptions = (statuses ?? []).filter((s) => rows.some((r) => r.status?.id === s.value));

  const matches = (r: LibraryRow) =>
    (type.length === 0 || type.includes(r.typeId)) &&
    (year.length === 0 || year.includes(r.year)) &&
    (status.length === 0 || (r.status && status.includes(r.status.id))) &&
    (scheme.length === 0 || scheme.some((s) => (s === RSSB ? r.schemeIds.length === 0 : r.schemeIds.includes(s))));
  const shown = rows.filter(matches);
  const countText = shown.length === 1 ? labels.countOne : labels.countOther.replace("{count}", String(shown.length));
  const schemeName = (value: string) => schemes.find((s) => s.value === value)?.label ?? value;

  const menus: TopicFilterMenu[] = [
    { id: "type", label: labels.type, options: typeOptions, value: type, onValueChange: setType },
    { id: "year", label: labels.year, options: yearOptions, value: year, onValueChange: setYear },
    { id: "scheme", label: labels.scheme, options: schemeOptions, value: scheme, onValueChange: setScheme },
    ...(statusOptions.length > 0 ? [{ id: "status", label: labels.status, options: statusOptions, value: status, onValueChange: setStatus }] : []),
  ];

  return (
    <div className="flex flex-col gap-48">
      {ready && filter === "bar" ? <TopicFilter label={labels.filter} clearAll={labels.clearAll} count={countText} menus={menus} /> : null}
      {ready && filter === "chips" ? (
        <div className="flex flex-col gap-12">
          <ChipFilter label={labels.scheme} allLabel={allLabel} options={schemeOptions} value={scheme} onValueChange={setScheme} />
          <p aria-live="polite" className="text-caption-regular text-secondary">
            {countText}
          </p>
        </div>
      ) : null}
      {shown.length === 0 ? <p className="text-content-regular text-secondary">{labels.empty}</p> : null}
      {labels.noFiles && shown.some((r) => !r.url && !r.status) ? <p className="-mt-24 text-caption-regular text-secondary">{labels.noFiles}</p> : null}
      {typeOptions.map((group) => {
        const items = shown.filter((r) => r.typeId === group.value);
        if (items.length === 0) return null;
        const headingId = `${id}-${group.value}`;
        return (
          <section key={group.value} aria-labelledby={headingId} className="flex flex-col gap-16">
            <h3 id={headingId} className="site-anchor flex items-baseline gap-12 site-title-lg text-primary">
              {group.label}
              <span className="font-sans text-caption-regular tabular-nums text-secondary">{items.length}</span>
            </h3>
            <ul data-rise className="site-tint-grid site-r-card">
              {items.map((row) => {
                // S54: the title (with its arrow where the row opens a file), one line, a meta line; the date at the right.
                const meta = [
                  row.meta,
                  row.schemeIds.length > 0 ? row.schemeIds.map(schemeName).join(" · ") : null,
                  row.status?.note,
                  !row.url && !row.status && !labels.noFiles ? (row.archived ? `${labels.noFile} · ${labels.archived}` : labels.noFile) : null,
                  !row.url && !row.status && labels.noFiles && row.archived ? labels.archived : null,
                ]
                  .filter(Boolean)
                  .join(" · ");
                const inner = (
                  <>
                    <span className="flex min-w-0 flex-col gap-4 md:col-span-9">
                      <span className="site-title-sm text-primary">
                        {row.url ? <CardName>{row.title}</CardName> : row.title} <CheckMark lang={lang} check={row.check} refId={row.refId} />
                      </span>
                      {row.summary ? <span className="site-reading text-content-regular text-secondary">{row.summary}</span> : null}
                      {meta ? <span className="text-caption-regular text-secondary">{meta}</span> : null}
                    </span>
                    <span className="flex flex-wrap items-baseline gap-x-12 gap-y-4 text-caption-regular text-secondary md:col-span-3 md:flex-col md:items-end md:pt-4 md:text-end">
                      <span className="tabular-nums">{row.date}</span>
                      {row.status ? <span className="text-primary">{row.status.label}</span> : null}
                      {row.url ? (
                        <span className="inline-flex items-center gap-4">
                          {labels.open}
                          <Icon name="export" size={16} />
                          <span className="sr-only"> {labels.newTab}</span>
                        </span>
                      ) : null}
                    </span>
                  </>
                );
                const cell = "site-tint site-row-cell grid w-full gap-8 md:grid-cols-12 md:gap-24";
                return (
                  <li key={row.id} className="flex">
                    {row.url ? (
                      <a href={row.url} target="_blank" rel="noopener noreferrer" className={`${cell} site-focus-inset group`}>
                        {inner}
                      </a>
                    ) : (
                      <div className={cell}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
