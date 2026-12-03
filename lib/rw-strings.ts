import "server-only";
import * as seed from "@/content/seed";
import { rw as rwUi } from "@/content/ui/rw";

/**
 * Every Kinyarwanda string the site has: each `rw` value in the seed and each Kinyarwanda interface
 * string. On /rw pages, any other text is the English fallback, and <LangMarks> tags its element
 * lang="en" so screen readers read it in English (TRANSLATION.md).
 */
function collect(value: unknown, out: Set<string>) {
  if (!value || typeof value !== "object") return;
  if (Array.isArray(value)) {
    value.forEach((v) => collect(v, out));
    return;
  }
  const record = value as Record<string, unknown>;
  // Skip names that read the same in both languages (EjoHeza, RSSB): they say nothing about the line's language.
  if (typeof record.en === "string" && typeof record.rw === "string" && record.rw.trim() && record.rw.trim() !== record.en.trim()) out.add(record.rw.trim());
  for (const v of Object.values(record)) collect(v, out);
}

let cache: string[] | null = null;

export function getRwStrings(): string[] {
  if (cache) return cache;
  const out = new Set<string>();
  collect(seed, out);
  for (const v of Object.values(rwUi)) if (typeof v === "string") out.add(v.trim());
  cache = [...out];
  return cache;
}
