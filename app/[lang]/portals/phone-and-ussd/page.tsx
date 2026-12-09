import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DialTiles } from "@/components/site/portals/dial-tiles";
import { PocketCard } from "@/components/site/portals/pocket-card";
import { ChipList } from "@/components/site/sections/chip-list";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { Faq } from "@/components/site/sections/faq";
import { PageHero } from "@/components/site/sections/page-hero";
import { RatesTable } from "@/components/site/sections/rates-table";
import { SectionBand } from "@/components/site/sections/section-band";
import { StepsCanvas } from "@/components/site/sections/steps-canvas";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { SiteLink } from "@/components/site/site-link";
import { ChannelPanel } from "@/components/site/story/channel-panel";
import { SpecRows } from "@/components/site/story/spec-rows";
import { StoryMotion } from "@/components/site/story/story-motion";
import { getPhoneAndUssd, getPortalPageUi, getPortals, getSiteSettings } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { getLanguage, href, isLang, languages } from "@/lib/i18n";

const PATH = "/portals/phone-and-ussd";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { meta } = await getPhoneAndUssd(lang);
  return {
    title: meta.title,
    description: meta.description,
    // The public address of the new rssb.rw, so the Open Graph image resolves to it.
    metadataBase: new URL("https://rssb.rw"),
    alternates: { canonical: href(lang, PATH), languages: Object.fromEntries(languages.map((l) => [l.htmlLang, href(l.code, PATH)])) },
    openGraph: { title: `${meta.title} · RSSB`, description: meta.description, type: "website", locale: getLanguage(lang).htmlLang },
  };
}

/**
 * Phone and USSD (SITEMAP T5, P2; batch B, 9 Dec 2026, plan-B.md): you don't need a smartphone or
 * internet. The key device is the pocket card, every code and free line on one ink card rising out of
 * its sleeve; then where to go in person, certificates and apps as plain rows (there is no RSSB app),
 * and the four portals for people who prefer the web. No photos or screens: the page is for someone
 * without a smartphone. Codes still to confirm carry the review marker. Without the card in the seed,
 * the earlier table, steps, chips and questions stand.
 */
export default async function PhoneAndUssdPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, portals, ui, site] = await Promise.all([getPhoneAndUssd(lang), getPortals(lang), getPortalPageUi(lang), getSiteSettings(lang)]);
  const dictionary = getDictionary(lang);
  const portalLinks = portals.map((p) => ({ id: p.id, title: p.name, line: p.page?.hero.eyebrow ?? p.audience, path: `/portals/${p.slug}` }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.meta.title,
    description: page.meta.description,
    publisher: {
      "@type": "GovernmentOrganization",
      name: site.name,
      url: "https://rssb.rw",
      contactPoint: [
        { "@type": "ContactPoint", telephone: "4044", contactType: "customer service", areaServed: "RW" },
        { "@type": "ContactPoint", telephone: "5006", contactType: "customer service", areaServed: "RW", name: "EjoHeza" },
      ],
    },
  };

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        lang={lang}
        breadcrumbs={[
          { label: ui.breadcrumbHome, path: "/" },
          { label: ui.breadcrumbPortals, path: "/portals" },
        ]}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={page.hero.lead}
        actions={page.hero.actions}
        newTabLabel={dictionary.newTab}
      />
      <RiseIn />
      {page.card ? (
        <>
          <StoryMotion />
          <SectionBand id="codes" tone="light" heading={page.card.heading} lead={page.card.lead} layout="split">
            <PocketCard lang={lang} rows={page.card.rows} stub={page.card.stub} foot={page.card.foot} stamp={page.card.stamp} label={page.card.heading} />
          </SectionBand>
          {page.inPerson ? (
            <SectionBand
              id="in-person"
              tone="light"
              heading={page.inPerson.heading}
              lead={page.inPerson.lead}
              action={
                <QuietLink lang={lang} path={page.inPerson.link.path}>
                  {page.inPerson.link.label}
                </QuietLink>
              }
            >
              <ChannelPanel lang={lang} cells={page.inPerson.cells} label={page.inPerson.heading} />
            </SectionBand>
          ) : null}
          {page.apps ? (
            <SectionBand id="apps" tone="light" heading={page.apps.heading} lead={page.apps.lead} layout="split">
              <SpecRows lang={lang} rows={page.apps.rows} label={page.apps.heading} />
            </SectionBand>
          ) : null}
        </>
      ) : (
        <>
          <SectionBand id="codes" tone="light" heading={page.codes.heading} lead={page.codes.lead}>
            {page.codes.dial && page.codes.dial.length > 0 ? <DialTiles lang={lang} table={page.codes.table} ids={page.codes.dial} /> : null}
            <RatesTable lang={lang} table={page.codes.table} />
          </SectionBand>
          <SectionBand id="how-it-works" tone="light" heading={page.howTo.heading} lead={page.howTo.lead}>
            <StepsCanvas lang={lang} steps={page.howTo.steps} stepLabel={ui.stepLabel} />
          </SectionBand>
          <SectionBand
            id="irembo"
            tone="light"
            heading={page.irembo.heading}
            lead={page.irembo.lead}
            layout="split"
            action={
              page.irembo.link ? (
                <SiteLink lang={lang} path={page.irembo.link.path} target="_blank" rel="noopener noreferrer" className="site-quiet-button text-caption-regular focus-visible:focus-ring">
                  {page.irembo.link.label}
                  <span className="sr-only"> {dictionary.newTab}</span>
                </SiteLink>
              ) : undefined
            }
          >
            <ChipList lang={lang} groups={page.irembo.groups} />
          </SectionBand>
          <SectionBand id="faq" tone="light" heading={page.faq.heading} layout="split">
            <Faq lang={lang} items={page.faq.items} open />
          </SectionBand>
        </>
      )}
      <SectionBand id="portals" tone="light" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={portalLinks} />
      </SectionBand>
    </main>
  );
}
