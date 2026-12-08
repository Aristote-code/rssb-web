import * as React from "react";
import { cn } from "@/lib/cn";

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  /**
   * light (default) and subtle: the white page (8 Dec 2026: sections sit on white and are set apart by
   * space; "subtle" is kept for callers and no longer tints). band: a full-bleed grey band for a long
   * reference block, tint cells inside it turning white. dark: the stage (Ishema navy with the glow).
   */
  tone?: "light" | "subtle" | "band" | "dark";
};

/**
 * A band of the page: 120 above and below (64 below 768). Each band sets its own theme, so text and
 * components inside it read their light or dark tokens. No band has a rule above it.
 * Padding utilities in className override the band's padding.
 */
export function Section({ tone = "light", className, children, ...props }: SectionProps) {
  return (
    <section
      data-theme={tone === "dark" ? "dark" : "light"}
      className={cn("site-section text-primary", tone === "dark" ? "site-stage" : tone === "band" ? "site-band" : "bg-page", className)}
      {...props}
    >
      {children}
    </section>
  );
}
