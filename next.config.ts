import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // AGENTS.md is written by `rssb init` and must stay as the design system wrote it: stop next dev
  // from adding its own blocks to it.
  agentRules: false,
  // globalNotFound: one 404 page in the site's shell for addresses no route matches (app/global-not-found.tsx).
  experimental: { agentUpgrade: false, globalNotFound: true },
  devIndicators: false,
  // 90 for the pictogram renders on their 96 tiles; 75 (the default) for photos and screens.
  images: { qualities: [75, 90] },
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
};

export default nextConfig;
