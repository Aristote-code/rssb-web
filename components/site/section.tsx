import * as React from "react";
import { cn } from "@/lib/cn";

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  /** light: the page background. dark: the design system's dark theme over the indigo gradient. */
  tone?: "light" | "dark";
};

/**
 * A band of the page: 96 above and below (64 below 768). Each band sets its own theme, so text and
 * components inside it read their light or dark tokens.
 */
export function Section({ tone = "light", className, children, ...props }: SectionProps) {
  return (
    <section
      data-theme={tone}
      className={cn("site-section text-primary", tone === "dark" ? "site-tone-dark" : "bg-page", className)}
      {...props}
    >
      {children}
    </section>
  );
}
