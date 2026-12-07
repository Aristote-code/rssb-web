import type { Metadata } from "next";
import { ReviewBadge } from "@/components/site/review-mode";
import { NotFoundView } from "@/components/site/not-found-view";
import { SiteFooter } from "@/components/site/shell/site-footer";
import { SiteHeader } from "@/components/site/shell/site-header";
import { SkipLink } from "@/components/ui/skip-link";
import { getSiteSettings } from "@/lib/content";
import { getFeaturedImages } from "@/lib/featured-images";
import { getDictionary } from "@/lib/dictionary";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found · RSSB" };

/**
 * An address no route matches (next.config.ts › experimental.globalNotFound): the site's shell in English
 * around the not-found view, since the root layout is the language segment's.
 */
export default async function GlobalNotFound() {
  const lang = "en" as const;
  const ui = getDictionary(lang);
  const site = await getSiteSettings(lang);
  const featuredImages = await getFeaturedImages(lang, site.nav);
  return (
    <html lang="en" data-theme="light" className={fontVariables}>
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
        <NotFoundView lang={lang} />
        <SiteFooter lang={lang} site={site} ui={ui} />
        <ReviewBadge label={ui.review.badgeLabel} format={{ one: ui.review.badgeOne, other: ui.review.badgeOther }} />
      </body>
    </html>
  );
}
