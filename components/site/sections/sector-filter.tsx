"use client";

import * as React from "react";
import { CompanyGrid, type CompanyGridLabels } from "@/components/site/sections/company-grid";
import { ChipFilter } from "@/components/site/blocks/chip-filter";
import type { FilterOption } from "@/components/ui/filter-bar";
import { getDictionary } from "@/lib/dictionary";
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
 * The portfolio by sector, with a sector filter as quiet chips (8 Dec 2026: "All" and one toggle per
 * sector, selected in ink; keyboard-operable). The page is rendered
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

  if (groups.length === 0) return null;
  return (
    <div className="flex flex-col gap-48">
      {ready ? (
        <div className="flex flex-col gap-12">
          <ChipFilter label={labels.filter} allLabel={getDictionary(lang).filterAll} options={options} value={selected} onValueChange={setSelected} />
          <p aria-live="polite" className="text-caption-regular text-secondary">
            {countText}
          </p>
        </div>
      ) : null}
      {shown.length === 0 ? <p className="text-content-regular text-secondary">{labels.empty}</p> : null}
      {shown.map((group) => (
        <section key={group.id} id={`sector-${group.id}`} aria-labelledby={`sector-${group.id}-heading`} className="flex flex-col gap-24">
          <h3 id={`sector-${group.id}-heading`} className="flex items-baseline gap-12 text-site-h3 text-primary">
            {group.name}
            <span className="font-sans text-caption-regular tabular-nums text-secondary">{group.items.length}</span>
          </h3>
          <CompanyGrid lang={lang} companies={group.items} labels={labels} headingLevel={4} />
        </section>
      ))}
    </div>
  );
}
