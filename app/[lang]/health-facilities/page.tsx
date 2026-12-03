import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HubPage, hubMetadata } from "@/components/site/audiences/hub-page";
import { isLang } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return hubMetadata(lang, "health-facilities");
}

/** The hub for health-facilities (SITEMAP T4): see components/site/audiences/hub-page.tsx. */
export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <HubPage lang={lang} id="health-facilities" />;
}
