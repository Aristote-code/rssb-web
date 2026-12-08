import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CardName } from "@/components/site/blocks/arrow";
import { PictureCard } from "@/components/site/blocks/picture-card";
import { Container } from "@/components/site/container";
import { SchemeCards } from "@/components/site/schemes/scheme-cards";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { NoticeBar } from "@/components/site/sections/notice-bar";
import { PageHero } from "@/components/site/sections/page-hero";
import { RatesTable } from "@/components/site/sections/rates-table";
import { SectionBand } from "@/components/site/sections/section-band";
import { Section } from "@/components/site/section";
import { SiteLink } from "@/components/site/site-link";
import { getAudiences, getSchemeGroups, getSchemePageUi, getSchemes, getSchemesOverview, getSiteSettings } from "@/lib/content";
import { getLanguage, href, isLang, languages } from "@/lib/i18n";
import { AUDIENCE_PHOTO_POSITION } from "@/lib/photo-positions";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { meta } = await getSchemesOverview(lang);
  return {
    title: meta.title,
    description: meta.description,
    // The public address of the new rssb.rw, so the Open Graph image resolves to it.
    metadataBase: new URL("https://rssb.rw"),
    alternates: { canonical: href(lang, "/schemes"), languages: Object.fromEntries(languages.map((l) => [l.htmlLang, href(l.code, "/schemes")])) },
    openGraph: { title: `${meta.title} · RSSB`, description: meta.description, type: "website", locale: getLanguage(lang).htmlLang },
  };
}

/**
 * The schemes overview (SITEMAP T16; 8 Dec 2026): the hero on the stage with the six pictograms bare,
 * the latest dated change as a tint bar, the six schemes as one 3 × 2 object of tint cells (in the
 * order of need, no group labels), every scheme side by side in one table, and where to start when you
 * are not sure which applies: three picture doors by audience and the life moments as quiet chips.
 * The help band closes the page in the footer.
 */
export default async function SchemesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [overview, schemes, groups, ui, site, audiences] = await Promise.all([
    getSchemesOverview(lang),
    getSchemes(lang),
    getSchemeGroups(lang),
    getSchemePageUi(lang),
    getSiteSettings(lang),
    getAudiences(lang),
  ]);
  // A door has its audience's photo when the library has one; otherwise the three are tint cells.
  const doors = overview.guide.audiences.map((item) => ({ item, image: audiences.find((a) => a.id === item.id)?.image }));
  const pictureDoors = doors.every((d) => d.image?.src && d.item.link);
  const order = groups.flatMap((g) => schemes.filter((s) => s.group === g.id));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: overview.meta.title,
    itemListElement: order.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "GovernmentService",
        name: s.name,
        description: s.summary,
        provider: { "@type": "GovernmentOrganization", name: site.name, url: "https://rssb.rw" },
      },
    })),
  };

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        lang={lang}
        breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]}
        title={overview.hero.title}
        lead={overview.hero.lead}
        pictograms={order.map((s) => s.pictogram)}
      />
      <NoticeBar lang={lang} notice={overview.latest} label={ui.noticeLabel} />
      <Section tone="light" aria-label={overview.meta.title}>
        <Container>
          <SchemeCards lang={lang} schemes={schemes} groups={groups} labels={overview.cards} />
        </Container>
      </Section>
      <SectionBand id="compare" tone="light" heading={overview.compare.heading} lead={overview.compare.lead}>
        <RatesTable lang={lang} table={overview.compare.table} />
      </SectionBand>
      <SectionBand id="where-to-start" tone="light" heading={overview.guide.heading} lead={overview.guide.lead}>
        {pictureDoors ? (
          <ul className="grid gap-8 md:grid-cols-3">
            {doors.map(({ item, image }) => (
              <li key={item.id}>
                <PictureCard
                  lang={lang}
                  path={item.link!.path}
                  image={{ src: image!.src }}
                  sizes="(min-width: 1248px) 395px, (min-width: 768px) 33vw, 100vw"
                  position={AUDIENCE_PHOTO_POSITION[item.id]}
                  className="site-door gap-8"
                >
                  <h3 className="site-title-lg site-on-dark">
                    <CardName>{item.title}</CardName>
                  </h3>
                  <p className="text-caption-regular site-on-dark-soft md:text-content-regular">{item.body}</p>
                  <span className="sr-only">{item.link!.label}</span>
                </PictureCard>
              </li>
            ))}
          </ul>
        ) : (
          <FeatureGrid lang={lang} items={overview.guide.audiences} />
        )}
        <div className="flex flex-col gap-16">
          <h3 className="text-highlight-medium text-primary">{overview.guide.momentsLabel}</h3>
          <ul className="flex flex-wrap gap-8">
            {overview.guide.moments.map((moment) => (
              <li key={moment.path}>
                <SiteLink lang={lang} path={moment.path} className="site-chip-quiet group text-content-regular">
                  <CardName>{moment.label}</CardName>
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
      </SectionBand>
    </main>
  );
}
