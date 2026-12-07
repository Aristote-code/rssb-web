import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";

/**
 * Selawik for all text (BRIEF §5): Microsoft's open-source, metric-compatible stand-in for Segoe UI,
 * the face of RSSB's Ishema portal. Self-hosted from public/fonts/selawik (credits in
 * public/fonts/CREDITS.md). Selawik has no 500: the Semibold file is declared for 500 to 600, so the
 * design system's and the site's 500 render as Semibold rather than falling back to Regular. Bold 700
 * is for design-system component labels (Button) only. The design system reads --font-dm-sans, which
 * app/globals.css points at --font-selawik.
 */
export const selawik = localFont({
  src: [
    { path: "../public/fonts/selawik/Selawik-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/selawik/Selawik-Semibold.woff2", weight: "500 600", style: "normal" },
    { path: "../public/fonts/selawik/Selawik-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-selawik",
  display: "swap",
  fallback: ["Segoe UI", "system-ui", "sans-serif"],
});

/** JetBrains Mono 400 for the source stamp and dial codes (font-mono). */
export const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-site-mono", display: "swap" });

export const fontVariables = [selawik.variable, jetbrainsMono.variable].join(" ");
