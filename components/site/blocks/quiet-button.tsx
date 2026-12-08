import * as React from "react";
import { SiteLink } from "@/components/site/site-link";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/**
 * A section's one quiet action (Framer's quiet button): borderless, filled with the text colour at 6%
 * (white at 10% on the dark stage), 36 tall, radius 8, a verb and a noun. At the right end of the
 * section's heading row. RSSB-GAP: component · a borderless tinted Button variant · this file ·
 * site-quiet-button (app/globals.css) · the design system's Button has no such variant.
 */
export function QuietLink({ lang, path, children, className }: { lang: Lang; path: string; children: React.ReactNode; className?: string }) {
  return (
    <SiteLink lang={lang} path={path} className={cn("site-quiet-button text-caption-regular focus-visible:focus-ring", className)}>
      {children}
    </SiteLink>
  );
}
