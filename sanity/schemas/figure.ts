import { defineField, defineType } from "sanity";

/** Mirrors Figure in content/types.ts. Every number on the site carries its date and source. */
export const figure = defineType({
  name: "figure",
  title: "Figure",
  type: "document",
  fields: [
    defineField({ name: "id", title: "Fact-sheet id", type: "string", description: 'e.g. "F-01"', validation: (r) => r.required() }),
    defineField({ name: "value", type: "localeString", description: 'As printed: "Rwf 3.9 trillion"', validation: (r) => r.required() }),
    defineField({ name: "label", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "asAt", title: "As at", type: "string", description: '"30 Jun 2026", "FY2025/26"', validation: (r) => r.required() }),
    defineField({ name: "source", type: "localeString", description: "Short, for the stamp", validation: (r) => r.required() }),
    defineField({ name: "check", title: "Needs check", type: "boolean", initialValue: true }),
    defineField({ name: "note", type: "text", rows: 2 }),
  ],
  preview: { select: { title: "id", subtitle: "value.en" } },
});
