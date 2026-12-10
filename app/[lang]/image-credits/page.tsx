import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { PageHero } from "@/components/site/sections/page-hero";
import { SiteLink } from "@/components/site/site-link";
import { CardName } from "@/components/site/blocks/arrow";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { getResourcesPageUi } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { getImageCredits } from "@/lib/image-credits";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const ui = getDictionary(lang).imageCredits;
  return pageMetadata(lang, "/image-credits", { title: ui.title, description: ui.lead });
}

/**
 * Image credits: every credited photograph the site shows, grouped by the page it is on, with its
 * author, licence (linked) and source. Photos carry no credit line where they are used (owner's
 * request, 7 Dec 2026); this page keeps the CC BY and CC BY-SA attribution the licences ask for. Built
 * from public/images/CREDITS.md and the seeds (lib/image-credits.ts); linked from the footer.
 */
export default async function ImageCreditsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const ui = getDictionary(lang).imageCredits;
  const resources = await getResourcesPageUi(lang);
  const { groups } = getImageCredits(lang, resources.breadcrumbHome);
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebPage", name: ui.title, description: ui.lead },
    breadcrumbJsonLd(lang, [{ label: resources.breadcrumbHome, path: "/" }], { label: ui.title, path: "/image-credits" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} breadcrumbs={[{ label: resources.breadcrumbHome, path: "/" }]} title={ui.title} lead={ui.lead} />
      <RiseIn />

      {/* S42 credit rows: grouped by the page the photo is on; tint rows, two across from 1024, each a
          radius-8 thumbnail beside what it shows, its author, licence and source. */}
      <Section tone="light" aria-label={ui.title}>
        <Container>
          <div className="flex flex-col gap-64">
            {groups.map((group) => (
              <section key={group.path} aria-labelledby={`credits-${group.path}`} className="flex flex-col gap-16">
                <h2 id={`credits-${group.path}`} className="site-title-lg text-primary">
                  <SiteLink lang={lang} path={group.path} className="group rounded-sm focus-visible:focus-ring">
                    <CardName>{group.title}</CardName>
                  </SiteLink>
                </h2>
                <ul className="site-tint-grid site-r-card lg:grid-cols-2">
                  {group.images.map((img) => (
                    <li key={img.src} className="site-tint site-row-cell site-credit-row flex items-start gap-16">
                      <span className="site-credit-thumb relative shrink-0 overflow-hidden rounded-md bg-muted">
                        <Image src={img.src} alt="" fill sizes="96px" className="object-cover" />
                      </span>
                      <span className="flex min-w-0 flex-col gap-4">
                        {img.shows ? <span className="text-content-regular text-primary">{img.shows}</span> : null}
                        <span className="text-caption-regular text-secondary">
                          {ui.author}: {img.author}
                          {" · "}
                          {ui.licence}:{" "}
                          {img.licenceUrl ? (
                            <SiteLink lang={lang} path={img.licenceUrl} className="focus-visible:focus-ring">
                              {img.licence}
                            </SiteLink>
                          ) : (
                            img.licence || ui.noLicence
                          )}
                        </span>
                        {img.sourceUrl ? (
                          <span className="text-caption-regular text-secondary">
                            {ui.source}:{" "}
                            <SiteLink lang={lang} path={img.sourceUrl} className="break-words focus-visible:focus-ring">
                              {img.sourceName ?? img.sourceUrl}
                            </SiteLink>
                          </span>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <p className="site-tint site-notice flex items-center rounded-xl px-24 py-16 text-content-regular text-secondary">{ui.rssbNote}</p>
          </div>
        </Container>
      </Section>
    </main>
  );
}
