import { defineArrayMember, defineField, defineType } from "sanity";

/* Mirrors SiteSettings, NavMenu, FooterColumn, Contact, SocialLink, PortalSignIn and Homepage in
   content/types.ts. */

const navItem = defineArrayMember({
  type: "object",
  name: "navItem",
  fields: [
    defineField({ name: "title", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "path", type: "string", description: 'Language-free, e.g. "/schemes/pension"', validation: (r) => r.required() }),
    defineField({ name: "description", type: "localeString", description: "One line, under 10 words" }),
  ],
});

const navGroup = defineArrayMember({
  type: "object",
  name: "navGroup",
  fields: [
    defineField({ name: "name", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "items", type: "array", of: [navItem] }),
  ],
});

const navMenu = defineArrayMember({
  type: "object",
  name: "navMenu",
  fields: [
    defineField({
      name: "id",
      type: "string",
      options: { list: ["schemes", "services", "portals", "impact", "resources", "about"] },
      validation: (r) => r.required(),
    }),
    defineField({ name: "label", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "path", type: "string", validation: (r) => r.required() }),
    defineField({ name: "groups", type: "array", of: [navGroup] }),
    defineField({
      name: "featured",
      type: "object",
      fields: [
        defineField({ name: "title", type: "localeString" }),
        defineField({ name: "path", type: "string" }),
        defineField({ name: "date", type: "string" }),
        defineField({ name: "check", type: "boolean" }),
      ],
    }),
  ],
});

const footerColumn = defineArrayMember({
  type: "object",
  name: "footerColumn",
  fields: [
    defineField({ name: "id", type: "string", validation: (r) => r.required() }),
    defineField({ name: "title", type: "localeString", validation: (r) => r.required() }),
    defineField({
      name: "links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "footerLink",
          fields: [
            defineField({ name: "title", type: "localeString", validation: (r) => r.required() }),
            defineField({ name: "path", type: "string", validation: (r) => r.required() }),
          ],
        }),
      ],
    }),
  ],
});

const contact = defineArrayMember({
  type: "object",
  name: "contact",
  fields: [
    defineField({ name: "id", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "kind",
      type: "string",
      options: { list: ["toll-free", "phone", "email", "address", "postal", "service-centre"] },
      validation: (r) => r.required(),
    }),
    defineField({ name: "label", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "value", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "href", type: "string" }),
    defineField({ name: "source", type: "string", validation: (r) => r.required() }),
    defineField({ name: "check", type: "boolean", initialValue: false }),
  ],
});

const socialLink = defineArrayMember({
  type: "object",
  name: "socialLink",
  fields: [
    defineField({ name: "network", type: "string", options: { list: ["linkedin", "x", "youtube", "facebook", "instagram"] } }),
    defineField({ name: "label", type: "string" }),
    defineField({ name: "handle", type: "string" }),
    defineField({ name: "url", type: "url" }),
  ],
});

const portalSignIn = defineArrayMember({
  type: "object",
  name: "portalSignIn",
  fields: [
    defineField({ name: "id", type: "string", options: { list: ["imisanzu", "ishema", "kwivuza", "ejoheza"] } }),
    defineField({ name: "name", type: "string" }),
    defineField({ name: "audience", type: "localeString" }),
    defineField({ name: "url", type: "url" }),
  ],
});

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "name", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "shortName", type: "string", validation: (r) => r.required() }),
    defineField({ name: "tagline", type: "localeString" }),
    defineField({
      name: "topBar",
      type: "object",
      fields: [
        defineField({ name: "organisation", type: "localeString" }),
        defineField({ name: "helpLabel", type: "localeString" }),
        defineField({ name: "helpNumber", type: "string" }),
      ],
    }),
    defineField({ name: "nav", type: "array", of: [navMenu] }),
    defineField({ name: "footer", type: "array", of: [footerColumn] }),
    defineField({ name: "contacts", type: "array", of: [contact] }),
    defineField({ name: "social", type: "array", of: [socialLink] }),
    defineField({ name: "portalSignIn", title: "Portal sign-in links", type: "array", of: [portalSignIn] }),
  ],
});

export const homepage = defineType({
  name: "homepage",
  title: "Homepage",
  type: "document",
  fields: [
    defineField({ name: "headline", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "proofFigureIds", title: "Proof strip figure ids", type: "array", of: [defineArrayMember({ type: "string" })] }),
  ],
});
