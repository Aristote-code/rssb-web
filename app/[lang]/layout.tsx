import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReviewBadge } from "@/components/site/review-mode";
import { getSiteSettings } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { fontVariables } from "@/lib/fonts";
import { getLanguage, isLang, languages } from "@/lib/i18n";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const site = await getSiteSettings(lang);
  return { title: { default: `${site.shortName} · ${site.name}`, template: `%s · ${site.shortName}` } };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const ui = getDictionary(lang);
  return (
    <html lang={getLanguage(lang).htmlLang} data-theme="light" className={fontVariables}>
      <body className="bg-page font-sans text-primary antialiased">
        {children}
        <ReviewBadge label={ui.review.badgeLabel} format={{ one: ui.review.badgeOne, other: ui.review.badgeOther }} />
      </body>
    </html>
  );
}
