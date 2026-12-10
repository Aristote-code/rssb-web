import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CardName } from "@/components/site/blocks/arrow";
import { PictureCard } from "@/components/site/blocks/picture-card";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { NoticeBar } from "@/components/site/sections/notice-bar";
import { PageHero } from "@/components/site/sections/page-hero";
import { RatesTable } from "@/components/site/sections/rates-table";
import { SectionBand } from "@/components/site/sections/section-band";
import { Bento, type BentoCell } from "@/components/site/story/bento";
import { HeroCluster } from "@/components/site/story/hero-cluster";
import { Journey, type JourneyStop } from "@/components/site/story/journey";
import { PhoneDial } from "@/components/site/story/phone-dial";
import { StoryMotion } from "@/components/site/story/story-motion";
import { getAudiences, getLifeMoments, getSchemeGroups, getSchemePageUi, getSchemes, getSchemesOverview, getSiteSettings } from "@/lib/content";
import { getLanguage, href, isLang, languages } from "@/lib/i18n";
import { AUDIENCE_PHOTO_POSITION } from "@/lib/photo-positions";
import { MOMENT_PICTOGRAMS, SCHEME_BENTO } from "@/lib/story-art";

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
 * The schemes overview (SITEMAP T16), told as a story (8 Dec 2026, the schemes showcase): the hero on
 * the stage with the six scheme objects floating beside the words (S65), the latest dated change as a
 * tint bar, the six moments of life on one glowing line (S33 × S65), the six schemes as a bento of
 * headline numbers on ink colour fields (N02 + S22 + S57), every scheme side by side in one table
 * (S38), and where to start when you are not sure which applies: three picture doors by audience.
 * The help band closes the page in the footer.
 */
export default async function SchemesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [overview, schemes, groups, ui, site, audiences, lifeMoments] = await Promise.all([
    getSchemesOverview(lang),
    getSchemes(lang),
    getSchemeGroups(lang),
    getSchemePageUi(lang),
    getSiteSettings(lang),
    getAudiences(lang),
    getLifeMoments(lang),
  ]);
  // The moments the guide names, in its order, as the journey's stops (object, name, the schemes that help).
  const stops: JourneyStop[] = overview.guide.moments
    .map((m) => lifeMoments.find((lm) => `/life/${lm.slug}` === m.path))
    .filter((m): m is NonNullable<typeof m> => Boolean(m))
    .map((m) => ({
      id: m.id,
      title: m.title,
      line: m.schemes.join(" · "),
      path: `/life/${m.slug}`,
      pictogram: MOMENT_PICTOGRAMS[m.slug] ?? "individuals",
    }));
  // A door has its audience's photo when the library has one; otherwise the three are tint cells.
  const doors = overview.guide.audiences.map((item) => ({ item, image: audiences.find((a) => a.id === item.id)?.image }));
  const pictureDoors = doors.every((d) => d.image?.src && d.item.link);
  const order = groups.flatMap((g) => schemes.filter((s) => s.group === g.id));
  // The bento, in the overview's order: each scheme's headline number on its own colour field.
  const cells: BentoCell[] = overview.bento.schemeIds
    .map((id) => schemes.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
    .map((s) => {
      const art = SCHEME_BENTO[s.id] ?? { span: "third" as const, field: { hue: "indigo" as const, from: "top-right" as const } };
      return {
        id: s.id,
        name: s.name,
        path: `/schemes/${s.slug}`,
        pictogram: s.pictogram,
        value: s.headline.value,
        label: s.headline.label,
        stamp: s.headline.stamp,
        span: art.span,
        field: art.field,
        large: "large" in art ? art.large : undefined,
        vignette: art.dial ? <PhoneDial code={s.headline.value} /> : undefined,
      };
    });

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
        aside={<HeroCluster pictograms={order.map((s) => s.pictogram)} />}
      />
      <NoticeBar lang={lang} notice={overview.latest} label={ui.noticeLabel} />
      <RiseIn />
      <StoryMotion />
      <SectionBand id="journey" tone="light" heading={overview.journey.heading} lead={overview.journey.lead}>
        <Journey lang={lang} stops={stops} label={overview.journey.heading} />
      </SectionBand>
      <SectionBand id="schemes" tone="light" heading={overview.bento.heading} lead={overview.bento.lead}>
        <Bento lang={lang} cells={cells} label={overview.bento.heading} />
      </SectionBand>
      <SectionBand id="compare" tone="light" heading={overview.compare.heading} lead={overview.compare.lead}>
        <RatesTable lang={lang} table={overview.compare.table} />
      </SectionBand>
      <SectionBand id="where-to-start" tone="light" heading={overview.guide.heading} lead={overview.guide.lead}>
        {pictureDoors ? (
          <ul data-rise className="grid gap-8 md:grid-cols-3">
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
      </SectionBand>
    </main>
  );
}
