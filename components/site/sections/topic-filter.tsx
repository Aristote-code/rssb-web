"use client";

import { FilterBar, FilterMenu, type FilterOption } from "@/components/ui/filter-bar";

export type TopicFilterMenu = {
  id: string;
  /** The filter's name: "Topic", "Year". */
  label: string;
  options: FilterOption[];
  value: string[];
  onValueChange: (value: string[]) => void;
};

type TopicFilterProps = {
  /** Names the filter group: "Filter news". */
  label: string;
  clearAll: string;
  menus: TopicFilterMenu[];
  /** "12 updates": announced politely as it changes. */
  count: string;
};

/**
 * The filters above a feed or a library (the design-system FilterBar and FilterMenus: a menu of values to
 * tick for each filter, the ticked ones as removable Tags, Clear all; keyboard-operable), and the number of
 * items shown, announced as it changes. Lists that use it render every item without scripts and show the
 * filter only once it can run.
 */
export function TopicFilter({ label, clearAll, menus, count }: TopicFilterProps) {
  const active = menus.flatMap((menu) =>
    menu.value.map((v) => ({
      key: `${menu.id}:${v}`,
      label: `${menu.label}: ${menu.options.find((o) => o.value === v)?.label ?? v}`,
      onRemove: () => menu.onValueChange(menu.value.filter((x) => x !== v)),
    })),
  );
  return (
    <div className="flex flex-col gap-12">
      <FilterBar label={label} text={{ clearAll }} onClearAll={() => menus.forEach((m) => m.onValueChange([]))} activeFilters={active}>
        {menus
          .filter((menu) => menu.options.length > 1)
          .map((menu) => (
            <FilterMenu key={menu.id} label={menu.label} options={menu.options} value={menu.value} onValueChange={menu.onValueChange} />
          ))}
      </FilterBar>
      <p aria-live="polite" className="font-mono text-site-stamp text-muted">
        {count}
      </p>
    </div>
  );
}
