import { createClient, type SanityClient } from "next-sanity";
import { sanityApiVersion, sanityDataset, sanityEnabled, sanityProjectId } from "./env";

let client: SanityClient | null = null;

/** The Sanity client, or null when no project id is set. Only lib/content.ts calls this. */
export function getSanityClient(): SanityClient | null {
  if (!sanityEnabled) return null;
  client ??= createClient({
    projectId: sanityProjectId,
    dataset: sanityDataset,
    apiVersion: sanityApiVersion,
    useCdn: true,
    token: process.env.SANITY_API_READ_TOKEN || undefined,
  });
  return client;
}
