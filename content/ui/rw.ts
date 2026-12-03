import type { UiDictionary } from "./en";

/**
 * Kinyarwanda interface strings, only where RSSB's own Kinyarwanda text exists
 * (rssb-web-research/content/raw/rssb-rw/rw.md, the rssb.rw/rw header and footer). Every other key
 * falls back to English and is listed in TRANSLATION.md. Never machine-translate.
 */
export const rw: Partial<UiDictionary> = {
  languages: "Indimi",
  languageLabel: "Indimi",
  tollFree: "Umurongo utishyuzwa",
  contactUs: "Twandikire",
  learnMore: "Menya Byinshi",
};
