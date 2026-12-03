"use client";

import * as React from "react";
import { CompanyGrid, type CompanyGridLabels } from "@/components/site/sections/company-grid";
import { FilterBar, FilterMenu, type FilterOption } from "@/components/ui/filter-bar";
import type { PortfolioCompany, PortfolioSector, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

export type SectorFilterLabels = CompanyGridLabels & {
  filter: string;
  sector: string;
  /** "1 company or project". */
  countOne: string;
  /** "{count} companies and projects". */
  countOther: string;
  clearAll: string;
  empty: string;
};

type SectorFilterProps = {
  lang: Lang;
  sectors: Resolved<PortfolioSector>[];
  companies: Resolved<PortfolioCompany>[];
  labels: SectorFilterLabels;
};

/**
 * The portfolio by sector, with a sector filter (the design-system FilterBar and FilterMenu: a menu of
 * sectors to tick, the ticked ones as removable Tags, Clear all; keyboard-operable). The page is rendered
 * as every sector's group of cards, so without scripts nothing is hidden; the filter appears once the page
 * can run it, and the number of cards shown is announced as it changes.
 */
export function SectorFilter({ lang, sectors, companies, labels }: SectorFilterProps) {
  const [ready, setReady] = React.useState(false);
  const [selected, setSelected] = React.useState<string[]>([]);
  React.useEffect(() => setReady(true), []);

  const groups = sectors
    .map((s) => ({ ...s, items: companies.filter((c) => c.sectorId === s.id) }))
    .filter((g) => g.items.length > 0);
  const options: FilterOption[] = groups.map((g) => ({ value: g.id, label: g.name }));
  const shown = groups.filter((g) => selected.length === 0 || selected.includes(g.id));
  const count = shown.reduce((n, g) => n + g.items.length, 0);
  const countText = count === 1 ? labels.countOne : labels.countOther.replace("{count}", String(count));
  const nameOf = (value: string) => options.find((o) => o.value === value)?.label ?? value;

  if (groups.length === 0) return null;
  return (
    <div className="flex flex-col gap-48">
      {ready ? (
        <div className="flex flex-col gap-12">
          <FilterBar
            label={labels.filter}
            text={{ clearAll: labels.clearAll }}
            onClearAll={() => setSelected([])}
            activeFilters={selected.map((v) => ({ key: v, label: `${labels.sector}: ${nameOf(v)}`, onRemove: () => setSelected((a) => a.filter((x) => x !== v)) }))}
          >
            <FilterMenu label={labels.sector} options={options} value={selected} onValueChange={setSelected} />
          </FilterBar>
          <p aria-live="polite" className="font-mono text-site-stamp text-muted">
            {countText}
          </p>
        </div>
      ) : null}
      {shown.length === 0 ? <p className="text-content-regular text-secondary">{labels.empty}</p> : null}
      {shown.map((group) => (
        <section key={group.id} id={`sector-${group.id}`} aria-labelledby={`sector-${group.id}-heading`} className="flex flex-col gap-24">
          <h3 id={`sector-${group.id}-heading`} className="flex items-baseline gap-12 border-t border-strong pt-24 font-serif text-site-h3 text-primary">
            {group.name}
            <span className="font-mono text-site-stamp tabular-nums text-muted">{group.items.length}</span>
          </h3>
          <CompanyGrid lang={lang} companies={group.items} labels={labels} headingLevel={4} />
        </section>
      ))}
    </div>
  );
}
