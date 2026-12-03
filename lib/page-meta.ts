import type { Metadata } from "next";
import { getLanguage, href, languages, type Lang } from "@/lib/i18n";

type Image = { src: string; width: number; height: number; alt: string };

/**
 * Metadata for a page in the Impact section (T6), in the shape the earlier pages use: title, description,
 * the canonical address and its other languages, and Open Graph on the public address of the new rssb.rw.
 */
export function pageMetadata(lang: Lang, path: string, meta: { title: string; description: string }, image?: Image): Metadata {
  return {
    title: meta.title,
    description: meta.description,
    metadataBase: new URL("https://rssb.rw"),
    alternates: { canonical: href(lang, path), languages: Object.fromEntries(languages.map((l) => [l.htmlLang, href(l.code, path)])) },
    openGraph: {
      title: `${meta.title} · RSSB`,
      description: meta.description,
      type: "website",
      locale: getLanguage(lang).htmlLang,
      ...(image ? { images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] } : {}),
    },
  };
}

/** schema.org BreadcrumbList for a page: its parents from Home, then the page itself. */
export function breadcrumbJsonLd(lang: Lang, trail: { label: string; path: string }[], current: { label: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [...trail, current].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `https://rssb.rw${href(lang, c.path)}` })),
  };
}

/** A JSON-LD script's text, safe inside <script>. */
export function jsonLdText(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
