import type { MetadataRoute } from "next";

/** A local review build: nothing is to be indexed yet. Open it up at launch. */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", disallow: "/" }] };
}
