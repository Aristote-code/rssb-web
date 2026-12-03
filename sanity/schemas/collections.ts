import { defineArrayMember, defineField, defineType } from "sanity";

/* Mirrors the collection types in content/types.ts. Filled by T3 to T7. */

const check = defineField({ name: "check", title: "Needs check", type: "boolean", initialValue: true });
const figureIds = defineField({ name: "figureIds", title: "Figure ids", type: "array", of: [defineArrayMember({ type: "string" })] });
const id = defineField({ name: "id", type: "string", validation: (r) => r.required() });
const slug = defineField({ name: "slug", type: "string", validation: (r) => r.required() });

export const scheme = defineType({
  name: "scheme",
  title: "Scheme",
  type: "document",
  fields: [
    id,
    slug,
    defineField({ name: "name", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "group", type: "string", options: { list: ["retirement-and-savings", "health", "family-and-work"] } }),
    defineField({ name: "summary", type: "localeText" }),
    defineField({ name: "outcome", type: "localeString" }),
    defineField({ name: "covers", type: "localeString" }),
    defineField({
      name: "contribution",
      type: "object",
      fields: [
        defineField({ name: "text", type: "localeString" }),
        defineField({ name: "asAt", type: "string" }),
        defineField({ name: "source", type: "localeString" }),
        defineField({ name: "sourceLong", type: "localeString" }),
        check,
        defineField({ name: "ref", type: "string" }),
      ],
    }),
    defineField({
      name: "pictogram",
      type: "string",
      options: { list: ["pension", "medical", "mutuelle", "maternity-leave", "occupational-hazards", "ejoheza"] },
    }),
    figureIds,
    check,
    // The scheme page (SchemePage in content/types.ts: hero, notice, sections, tables, FAQ) is read
    // from the seed (content/seed/schemes.ts) until the Sanity project exists; its schema is added
    // with the Studio migration.
  ],
});

export const portal = defineType({
  name: "portal",
  title: "Portal",
  type: "document",
  fields: [
    defineField({ name: "id", type: "string", options: { list: ["imisanzu", "ishema", "kwivuza", "ejoheza"] } }),
    slug,
    defineField({ name: "name", type: "string" }),
    defineField({ name: "promise", type: "localeString" }),
    defineField({ name: "audience", type: "localeString" }),
    defineField({ name: "url", type: "url" }),
    defineField({ name: "tasks", type: "array", of: [defineArrayMember({ type: "localeString" })] }),
    figureIds,
    check,
    // The portal page (PortalPage in content/types.ts), the portals overview and the phone and USSD
    // page are read from the seed (content/seed/portals.ts) until the Sanity project exists; their
    // schemas are added with the Studio migration.
  ],
});

export const audience = defineType({
  name: "audience",
  title: "Audience",
  type: "document",
  fields: [
    defineField({
      name: "id",
      type: "string",
      options: { list: ["individuals", "employers", "health-facilities", "pensioners", "self-employed", "diaspora"] },
    }),
    slug,
    defineField({ name: "name", type: "localeString" }),
    defineField({ name: "summary", type: "localeText" }),
    defineField({ name: "serviceIds", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "portalId", type: "string" }),
    // The hub page (AudienceHub in content/types.ts) and the life-moment pages are read from the seed
    // (content/seed/audiences.ts, life-moments.ts) until the Sanity project exists.
  ],
});

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    id,
    slug,
    defineField({ name: "audience", type: "string" }),
    defineField({ name: "title", type: "localeString" }),
    defineField({ name: "summary", type: "localeText" }),
    defineField({ name: "priority", type: "string", options: { list: ["P1", "P2", "P3"] } }),
    defineField({ name: "portalId", type: "string" }),
    defineField({ name: "schemeIds", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "source", type: "string", description: "The topic file and heading the task comes from" }),
    check,
    // The service page (ServicePage in content/types.ts) and the services overview are read from the
    // seed (content/seed/services.ts) until the Sanity project exists; their schemas are added with
    // the Studio migration.
  ],
});

export const story = defineType({
  name: "story",
  title: "Story",
  type: "document",
  fields: [
    id,
    slug,
    defineField({ name: "title", type: "localeString" }),
    defineField({ name: "summary", type: "localeText" }),
    defineField({ name: "date", type: "string" }),
    figureIds,
    defineField({ name: "videoUrl", type: "url" }),
    check,
  ],
});

export const newsItem = defineType({
  name: "newsItem",
  title: "News item",
  type: "document",
  fields: [
    id,
    slug,
    defineField({ name: "title", type: "localeString" }),
    defineField({ name: "summary", type: "localeText" }),
    defineField({ name: "date", type: "string" }),
    defineField({ name: "sortDate", type: "string" }),
    defineField({ name: "source", type: "string" }),
    defineField({ name: "topicId", type: "string", options: { list: ["scheme", "portal", "investment", "institution"] } }),
    defineField({ name: "upcoming", type: "boolean" }),
    defineField({ name: "path", type: "string" }),
    // The article (T7): lead, paragraphs, figures, meaning, sources and links, as in content/types.ts › NewsArticle.
    defineField({ name: "article", type: "object", fields: [defineField({ name: "lead", type: "localeText" })], options: { collapsible: true } }),
    check,
  ],
});

export const investment = defineType({
  name: "investment",
  title: "Investment",
  type: "document",
  fields: [
    defineField({
      name: "allocation",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "allocationRow",
          fields: [
            id,
            defineField({ name: "label", type: "localeString" }),
            defineField({ name: "share", type: "string" }),
            defineField({ name: "amount", type: "string" }),
            defineField({ name: "asAt", type: "string" }),
            defineField({ name: "source", type: "localeString" }),
            check,
          ],
        }),
      ],
    }),
    defineField({
      name: "companies",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "portfolioCompany",
          fields: [
            id,
            slug,
            defineField({ name: "name", type: "string" }),
            defineField({ name: "sector", type: "localeString" }),
            defineField({ name: "summary", type: "localeText" }),
            check,
          ],
        }),
      ],
    }),
  ],
});

export const leader = defineType({
  name: "leader",
  title: "Leader",
  type: "document",
  fields: [
    id,
    defineField({ name: "name", type: "string" }),
    defineField({ name: "role", type: "localeString" }),
    defineField({ name: "group", type: "string", options: { list: ["board", "management"] } }),
    defineField({ name: "since", type: "string" }),
    defineField({ name: "bio", type: "localeText" }),
    defineField({ name: "portrait", type: "image" }),
    check,
  ],
});

export const publication = defineType({
  name: "publication",
  title: "Publication",
  type: "document",
  fields: [
    id,
    defineField({ name: "title", type: "localeString" }),
    defineField({
      name: "kind",
      type: "string",
      options: { list: ["financial-statements", "annual-report", "strategy", "policy", "guide", "form", "notice", "external"] },
    }),
    defineField({ name: "date", type: "string" }),
    defineField({ name: "url", type: "url" }),
    check,
  ],
});

export const helpTopic = defineType({
  name: "helpTopic",
  title: "Help topic",
  type: "document",
  fields: [
    id,
    slug,
    defineField({ name: "title", type: "localeString" }),
    defineField({ name: "schemeId", type: "string" }),
    defineField({
      name: "questions",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "question",
          fields: [
            defineField({ name: "question", type: "localeString" }),
            defineField({ name: "answer", type: "localeText" }),
          ],
        }),
      ],
    }),
    check,
  ],
});
