import Image from "next/image";
import { SiteLink } from "@/components/site/site-link";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/** The RSSB logo (white, for the dark shell), linking home. */
export function Logo({ lang, label, priority = false, className }: { lang: Lang; label: string; priority?: boolean; className?: string }) {
  return (
    <SiteLink lang={lang} path="/" aria-label={label} className={cn("inline-flex shrink-0 items-center rounded-md focus-visible:focus-ring focus-visible:focus-ring-inverse", className)}>
      <Image src="/brand/rssb-logo-white.svg" alt="" width={135} height={123} unoptimized priority={priority} className="h-40 w-auto" />
    </SiteLink>
  );
}
