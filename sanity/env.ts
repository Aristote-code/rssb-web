/** Sanity is used only when a project id is set; otherwise the site reads content/seed/. */
export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const sanityApiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-01";
export const sanityEnabled = sanityProjectId.length > 0;
