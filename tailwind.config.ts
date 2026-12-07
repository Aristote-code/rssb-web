import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";
import rssb from "./rssb-preset.cjs";

/**
 * The marketing layer (docs/BRIEF.md §5). It is the only extension of the RSSB preset and it is
 * defined here, once. Phone sizes apply below 768 (the preset's `md`), desktop sizes from 768.
 * Pair each size with its family in markup, as the brief writes it: `font-serif text-site-h2`,
 * `font-mono text-site-stamp`.
 */
type SiteTypeStyle = {
  size: string;
  lineHeight: string;
  mdSize?: string;
  mdLineHeight?: string;
  letterSpacing?: string;
  weight: string;
  tabular?: boolean;
};

const siteType: Record<string, SiteTypeStyle> = {
  // Homepage hero only.
  "site-display": { size: "48px", lineHeight: "52px", mdSize: "72px", mdLineHeight: "76px", letterSpacing: "-0.02em", weight: "400" },
  // Page titles.
  "site-h1": { size: "40px", lineHeight: "44px", mdSize: "56px", mdLineHeight: "60px", letterSpacing: "-0.02em", weight: "400" },
  // Section headlines.
  "site-h2": { size: "32px", lineHeight: "36px", mdSize: "40px", mdLineHeight: "44px", letterSpacing: "-0.015em", weight: "400" },
  // Card and row headlines.
  "site-h3": { size: "28px", lineHeight: "32px", weight: "400" },
  // Big numbers.
  "site-figure": { size: "56px", lineHeight: "56px", weight: "400", tabular: true },
  // The big numbers on the homepage hero's number tiles: about a third of the tile's height.
  "site-figure-xl": { size: "88px", lineHeight: "88px", mdSize: "144px", mdLineHeight: "144px", letterSpacing: "-0.02em", weight: "400", tabular: true },
  // Lead paragraph under a headline (DM Sans).
  "site-lead": { size: "18px", lineHeight: "28px", weight: "400" },
  // The footer's giant wordmark: scales with the viewport so "RSSB" (about 2.4em wide) always fits
  // the container, from 390 to 1440 (48 = both gutters; 490 x 2.45 = the 1200 container).
  "site-wordmark": { size: "clamp(96px, calc((100vw - 48px) / 2.45), 490px)", lineHeight: "1", letterSpacing: "-0.04em", weight: "400" },
  // The source stamp, paths, meta.
  "site-stamp": { size: "12px", lineHeight: "16px", weight: "400", tabular: true },
};

const config: Config = {
  presets: [rssb],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-site-serif)", "Georgia", "serif"],
        mono: ["var(--font-site-mono)", "ui-monospace", "monospace"],
      },
      siteType,
      // The one dark surface (a solid deep indigo, no gradient): app/globals.css --site-dark.
      backgroundColor: { "site-dark": "var(--site-dark)" },
      // Motion: one easing, three durations (the hero's load entrance is the only entrance) (values live in app/globals.css as --site-*).
      transitionTimingFunction: { site: "var(--site-ease)" },
      transitionDuration: {
        "site-quick": "var(--site-duration-quick)",
        "site-menu": "var(--site-duration-menu)",
        "site-enter": "var(--site-duration-enter)",
      },
    },
  },
  plugins: [
    // Turns theme.extend.siteType into the text-site-* utilities, with the 768 step.
    plugin(({ addUtilities, theme }) => {
      const styles = theme("siteType") as Record<string, SiteTypeStyle>;
      const base: Record<string, Record<string, string>> = {};
      const md: Record<string, Record<string, string>> = {};
      for (const [name, s] of Object.entries(styles)) {
        base[`.text-${name}`] = {
          fontSize: s.size,
          lineHeight: s.lineHeight,
          fontWeight: s.weight,
          letterSpacing: s.letterSpacing ?? "0",
          ...(s.tabular ? { fontVariantNumeric: "tabular-nums" } : {}),
        };
        if (s.mdSize) md[`.text-${name}`] = { fontSize: s.mdSize, lineHeight: s.mdLineHeight ?? s.lineHeight };
      }
      addUtilities(base);
      addUtilities({ [`@media (min-width: ${theme("screens.md")})`]: md });
    }),
  ],
};

export default config;
