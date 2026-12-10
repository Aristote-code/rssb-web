"use client";

import { cn } from "@/lib/cn";

type ChipFilterProps = {
  /** Names the group of chips: "Filter by topic". */
  label: string;
  /** "All", the chip that clears the filter. */
  allLabel: string;
  options: { value: string; label: string }[];
  value: string[];
  onValueChange: (value: string[]) => void;
  className?: string;
};

/**
 * A filter as quiet chips (8 Dec 2026): "All" and one chip per value, each a toggle button
 * (aria-pressed); selected chips are ink with white text. Several values can be on at once; "All" turns
 * them off. RSSB-GAP: component · a chip toggle group · this file · site-chip-quiet · the design
 * system's filters are a FilterBar with menus and removable tags.
 */
export function ChipFilter({ label, allLabel, options, value, onValueChange, className }: ChipFilterProps) {
  if (options.length < 2) return null;
  const toggle = (v: string) => onValueChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-8", className)}>
      <button type="button" aria-pressed={value.length === 0} onClick={() => onValueChange([])} className="site-chip-quiet text-caption-regular focus-visible:focus-ring">
        {allLabel}
      </button>
      {options.map((option) => (
        <button key={option.value} type="button" aria-pressed={value.includes(option.value)} onClick={() => toggle(option.value)} className="site-chip-quiet text-caption-regular focus-visible:focus-ring">
          {option.label}
        </button>
      ))}
    </div>
  );
}
