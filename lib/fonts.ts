import { DM_Sans, JetBrains_Mono, Newsreader } from "next/font/google";

/**
 * DM Sans for all text (the design system reads --font-dm-sans). Site copy uses 400 and 500 only;
 * 700 is loaded solely for design-system component labels (Button), never for site copy (BRIEF §5).
 */
export const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-dm-sans", display: "swap" });

/** Newsreader for display and section headlines (font-serif), variable with optical size. */
export const newsreader = Newsreader({ subsets: ["latin"], axes: ["opsz"], variable: "--font-site-serif", display: "swap" });

/** JetBrains Mono 400 for the source stamp, paths and meta (font-mono). */
export const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-site-mono", display: "swap" });

export const fontVariables = [dmSans.variable, newsreader.variable, jetbrainsMono.variable].join(" ");
