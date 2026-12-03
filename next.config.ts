import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // AGENTS.md is written by `rssb init` and must stay as the design system wrote it: stop next dev
  // from adding its own blocks to it.
  agentRules: false,
  experimental: { agentUpgrade: false },
  devIndicators: false,
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
};

export default nextConfig;
