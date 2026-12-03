import { defineField, defineType } from "sanity";
import { languages } from "@/lib/i18n";

/**
 * Bilingual text, stored as { en, rw } (the `Localized` type in content/types.ts). English is
 * required; other languages fall back to English. A new language in lib/i18n.ts adds a field here.
 */
function localeType(name: string, title: string, rows?: number) {
  return defineType({
    name,
    title,
    type: "object",
    fields: languages.map((l) =>
      defineField({
        name: l.code,
        title: l.name,
        type: rows ? "text" : "string",
        ...(rows ? { rows } : {}),
        validation: l.code === "en" ? (rule) => rule.required() : undefined,
      }),
    ),
  });
}

export const localeString = localeType("localeString", "Text");
export const localeText = localeType("localeText", "Paragraph", 4);
