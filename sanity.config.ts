"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { sanityApiVersion, sanityDataset, sanityProjectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemas";

/** The Studio embedded at /studio. Needs NEXT_PUBLIC_SANITY_PROJECT_ID (see README). */
export default defineConfig({
  name: "rssb-web",
  title: "RSSB website",
  basePath: "/studio",
  projectId: sanityProjectId || "not-configured",
  dataset: sanityDataset,
  apiVersion: sanityApiVersion,
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
