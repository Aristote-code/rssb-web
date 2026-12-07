import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReviewBadge } from "@/components/site/review-mode";
import { SiteFooter } from "@/components/site/shell/site-footer";
import { LangMarks } from "@/components/site/shell/lang-marks";
import { SiteHeader } from "@/components/site/shell/site-header";
import { SkipLink } from "@/components/ui/skip-link";
import { getSiteSettings } from "@/lib/content";
import { getFeaturedImages } from "@/lib/featured-images";
import { getDictionary } from "@/lib/dictionary";
import { fontVariables } from "@/lib/fonts";
import { getLanguage, isLang, languages } from "@/lib/i18n";
import { getRwStrings } from "@/lib/rw-strings";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const site = await getSiteSettings(lang);
  return {
    title: { default: `${site.shortName} · ${site.name}`, template: `%s · ${site.shortName}` },
    description: site.tagline,
  };
}

/**
 * The shell on every page: skip link, the fixed header (one bar, after harvey.ai), the page's own
 * <main id="main">, and the footer (help band, site map, wordmark, bottom bar with the government line).
 */
export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const ui = getDictionary(lang);
  const site = await getSiteSettings(lang);
  const featuredImages = await getFeaturedImages(lang, site.nav);
  return (
    <html lang={getLanguage(lang).htmlLang} data-theme="light" className={fontVariables}>
      <body className="bg-page font-sans text-primary antialiased">
        <SkipLink>{ui.skipToContent}</SkipLink>
        <SiteHeader
          lang={lang}
          nav={site.nav}
          portals={site.portalSignIn}
          helpNumber={site.topBar.helpNumber}
          helpLabel={site.topBar.helpLabel}
          ui={ui}
          featuredImages={featuredImages}
        />
        {children}
        <SiteFooter lang={lang} site={site} ui={ui} />
        {lang === "rw" ? <LangMarks rwStrings={getRwStrings()} /> : null}
        <ReviewBadge label={ui.review.badgeLabel} format={{ one: ui.review.badgeOne, other: ui.review.badgeOther }} notes={{ label: ui.review.notes, href: `/${lang}/styleguide?review=1#review` }} />
      </body>
    </html>
  );
}
