/**
 * Languages are data: add a third (French) by adding a row here, a dictionary in content/ui/ and
 * the `fr` text in the seed. Every route lives under app/[lang]/.
 */
export const languages = [
  { code: "en", htmlLang: "en", name: "English" },
  { code: "rw", htmlLang: "rw", name: "Kinyarwanda" },
] as const;

export type Lang = (typeof languages)[number]["code"];

export const defaultLang: Lang = "en";

export const langCodes = languages.map((l) => l.code) as Lang[];

export function isLang(value: string): value is Lang {
  return (langCodes as string[]).includes(value);
}

export function getLanguage(lang: Lang) {
  return languages.find((l) => l.code === lang) ?? languages[0];
}

/**
 * Text in every language the site speaks. English is required; any other language may be missing,
 * and then the English text shows (never a machine translation). Sanity stores the same shape.
 */
export type Localized = { en: string } & Partial<Record<Exclude<Lang, "en">, string>>;

/** The text for `lang`, falling back to English. */
export function t(text: Localized, lang: Lang): string {
  return (text as Record<string, string | undefined>)[lang] || text.en;
}

/** True when `text` has real text in `lang` (not the English fallback). */
export function hasLang(text: Localized, lang: Lang): boolean {
  return lang === "en" || Boolean((text as Record<string, string | undefined>)[lang]);
}

/** A site path ("/schemes/pension") under a language ("/rw/schemes/pension"). */
export function href(lang: Lang, path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${lang}${clean}`;
}
