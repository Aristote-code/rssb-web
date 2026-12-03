"use client";

import { SiteSearch } from "@/components/site/site-search";
import type { Lang } from "@/lib/i18n";

/** The hero's task search: the page's one primary action on the indigo. */
export function HeroSearch({ lang, label, placeholder, submit }: { lang: Lang; label: string; placeholder: string; submit: string }) {
  return <SiteSearch lang={lang} id="hero-search" label={label} placeholder={placeholder} submit={submit} className="site-hero-search" />;
}
