import * as React from "react";
import { cn } from "@/lib/cn";

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  /**
   * light: the page background. subtle: the quieter light tint, to set two light bands apart
   * without drawing boxes (PATTERNS §2, Mistral). dark: the design system's dark theme on the one
   * solid indigo.
   */
  tone?: "light" | "subtle" | "dark";
};

/**
 * A band of the page: 96 above and below (64 below 768). Each band sets its own theme, so text and
 * components inside it read their light or dark tokens. A dark band is the one solid indigo
 * (bg-site-dark, app/globals.css --site-dark); no gradient. RSSB-GAP: the design-system lint
 * (on-brand-surface) still expects a bg-gradient-* class around on-brand Buttons.
 * Padding utilities in className override the band's padding.
 */
export function Section({ tone = "light", className, children, ...props }: SectionProps) {
  return (
    <section
      data-theme={tone === "dark" ? "dark" : "light"}
      className={cn("site-section text-primary", tone === "dark" ? "bg-site-dark" : tone === "subtle" ? "bg-subtle" : "bg-page", className)}
      {...props}
    >
      {children}
    </section>
  );
}
