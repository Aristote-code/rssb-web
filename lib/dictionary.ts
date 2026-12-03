import { en, type UiDictionary } from "@/content/ui/en";
import { rw } from "@/content/ui/rw";
import type { Lang } from "@/lib/i18n";

const dictionaries: Record<Lang, Partial<UiDictionary>> = { en, rw };

/** The interface strings for `lang`; missing keys fall back to English. */
export function getDictionary(lang: Lang): UiDictionary {
  const local = dictionaries[lang] ?? {};
  return { ...en, ...local, review: { ...en.review, ...(local.review ?? {}) } };
}
