import type { MetadataRoute } from "next";
import { href, languages } from "@/lib/i18n";
import { builtPaths } from "@/lib/routes";

/** Every built page in every language, with its other languages (the styleguide and search left out). */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...builtPaths].filter((p) => p !== "/styleguide" && p !== "/search");
  return paths.flatMap((path) =>
    languages.map((l) => ({
      url: `https://rssb.rw${href(l.code, path)}`,
      alternates: { languages: Object.fromEntries(languages.map((o) => [o.htmlLang, `https://rssb.rw${href(o.code, path)}`])) },
    })),
  );
}
