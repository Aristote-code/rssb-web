import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/site/reveal";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { EmptyNote } from "@/components/site/sections/empty-note";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { StepsStrip } from "@/components/site/sections/steps-strip";
import { VideoRow } from "@/components/site/sections/video-row";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { getDictionary } from "@/lib/dictionary";
import { getCareersPage, getImpactPageUi, getResourcesPageUi } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const page = await getCareersPage(lang);
  return pageMetadata(lang, "/careers", page.meta, page.hero.image);
}

/**
 * Careers (SITEMAP T14, PATTERNS T14): why work at RSSB, on the indigo over RSSB's own photos of its staff;
 * the mission, the Digital Factory and the values; what staff get; open roles, which shows none rather than
 * old adverts whose closing date has passed (C-23), and says where vacancies are announced; how hiring
 * works; the staff teams' anthem.
 */
export default async function CareersPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, ui, impactUi] = await Promise.all([getCareersPage(lang), getResourcesPageUi(lang), getImpactPageUi(lang)]);
  const dict = getDictionary(lang);
  const trail = [
    { label: ui.breadcrumbHome, path: "/" },
    { label: ui.breadcrumbAbout, path: "/about" },
  ];
  const image = page.hero.image;
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebPage", name: page.meta.title, description: page.meta.description },
    breadcrumbJsonLd(lang, trail, { label: page.meta.title, path: "/careers" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} breadcrumbs={trail} title={page.hero.title} lead={page.hero.lead}>
        <figure className="flex flex-col gap-8">
          <Image src={image.src} alt={image.alt} width={image.width} height={image.height} priority sizes="(min-width: 1248px) 1200px, 100vw" className="h-auto w-full rounded-xl" />
          <figcaption>
            <SourceStamp lang={lang} asAt={page.hero.stamp.asAt} source={page.hero.stamp.source} />
          </figcaption>
        </figure>
      </PageHero>

      <SectionBand id="why" tone="light" heading={page.why.heading}>
        <FeatureGrid lang={lang} items={page.why.items} />
      </SectionBand>

      <SectionBand id="benefits" tone="subtle" layout="split" heading={page.benefits.heading}>
        <div className="flex flex-col gap-24">
          <Reveal as="ul" className="grid border-b border-default sm:grid-cols-2 sm:gap-x-24">
            {page.benefits.items.map((b) => (
              <li key={b.id} className="flex items-center gap-12 border-t border-default py-16">
                <Icon name="tick-circle" variant="bulk" size={20} className="shrink-0 text-icon-brand" />
                <span className="text-content-regular text-primary">{b.title}</span>
              </li>
            ))}
          </Reveal>
          <SourceStamp lang={lang} asAt={page.benefits.stamp.asAt} source={page.benefits.stamp.source} />
        </div>
      </SectionBand>

      <SectionBand id="roles" tone="light" heading={page.roles.heading}>
        <EmptyNote
          lang={lang}
          icon="briefcase"
          title={page.roles.emptyTitle}
          body={page.roles.emptyBody}
          refId={page.roles.emptyRef}
          action={
            <Button asChild variant="secondary" trailingIcon="export">
              <SiteLink lang={lang} path={page.roles.link.path} target="_blank" rel="noopener noreferrer">
                {page.roles.link.label}
                <span className="sr-only"> {dict.newTab}</span>
              </SiteLink>
            </Button>
          }
        />
      </SectionBand>

      <SectionBand id="process" tone="subtle" heading={page.process.heading}>
        <StepsStrip lang={lang} steps={page.process.steps} stepLabel={impactUi.stepLabel} />
        <SourceStamp lang={lang} asAt={page.process.stamp.asAt} source={page.process.stamp.source} />
      </SectionBand>

      {page.video ? (
        <SectionBand id="life" tone="light" heading={page.video.heading}>
          <VideoRow lang={lang} videos={[page.video.video]} playLabel={impactUi.playLabel} />
        </SectionBand>
      ) : null}

      <SectionBand id="explore" tone="subtle" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
