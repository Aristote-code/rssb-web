import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { CheckMark } from "@/components/site/check-mark";
import { FeatureGrid } from "@/components/site/sections/feature-grid";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { StepsStrip } from "@/components/site/sections/steps-strip";
import { VideoRow } from "@/components/site/sections/video-row";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import { Icon } from "@/components/ui/icon";
import { getDictionary } from "@/lib/dictionary";
import { getCareersPage, getImpactPageUi, getResourcesPageUi } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";
import { cn } from "@/lib/cn";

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

  const perks = page.benefits.image;
  const vacancies = (
    <SiteLink lang={lang} path={page.roles.link.path} target="_blank" rel="noopener noreferrer" className="site-quiet-button text-caption-regular focus-visible:focus-ring">
      {page.roles.link.label}
      <span className="sr-only"> {dict.newTab}</span>
      <Icon name="export" size={16} />
    </SiteLink>
  );

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      {/* S62: the title on the stage and the staff mosaic (RSSB's own collage) hanging off its foot. */}
      <PageHero
        lang={lang}
        breadcrumbs={trail}
        title={page.hero.title}
        lead={page.hero.lead}
        meta={<QuietStamp lang={lang} asAt={page.hero.stamp.asAt} source={page.hero.stamp.source} />}
        visual={
          <div className="site-mosaic site-r-card relative overflow-hidden bg-muted">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1248px) 1200px, 100vw" className="object-cover" />
          </div>
        }
      />
      <RiseIn />

      {/* S63: why work here as tint cells, the two with a page are links. */}
      <SectionBand id="why" tone="light" heading={page.why.heading}>
        <FeatureGrid lang={lang} items={page.why.items} />
      </SectionBand>

      {/* What staff get: six tint cells and RSSB staff in one object. */}
      <SectionBand id="benefits" tone="light" heading={page.benefits.heading}>
        <div className={cn("site-r-card overflow-hidden", perks && "site-perks")}>
          <ul className="site-tint-grid grid-cols-1 sm:grid-cols-2">
            {page.benefits.items.map((b) => (
              <li key={b.id} className="site-tint site-cell flex min-h-0 flex-col justify-end">
                <span className="site-title-sm text-primary">{b.title}</span>
              </li>
            ))}
          </ul>
          {perks ? (
            <div className="site-perks-photo bg-muted">
              <Image src={perks.src} alt={perks.alt} fill sizes="(min-width: 1024px) 500px, 100vw" className="object-cover" />
            </div>
          ) : null}
        </div>
        <SourceStamp lang={lang} asAt={page.benefits.stamp.asAt} source={page.benefits.stamp.source} />
      </SectionBand>

      {/* S35: open roles; none are open, said in one tint bar, and where vacancies are published as the section's one quiet button. */}
      <SectionBand id="roles" tone="light" heading={page.roles.heading} action={vacancies}>
        <div className="site-tint site-r-card flex flex-col gap-8 p-24 lg:p-32">
          <h3 className="site-title-md text-primary">{page.roles.emptyTitle}</h3>
          <p className="site-measure text-content-regular text-secondary">
            {page.roles.emptyBody} <CheckMark lang={lang} check refId={page.roles.emptyRef} />
          </p>
        </div>
      </SectionBand>

      <SectionBand id="process" tone="light" heading={page.process.heading}>
        <StepsStrip lang={lang} steps={page.process.steps} stepLabel={impactUi.stepLabel} />
        <SourceStamp lang={lang} asAt={page.process.stamp.asAt} source={page.process.stamp.source} />
      </SectionBand>

      {page.video ? (
        <SectionBand id="life" tone="light" heading={page.video.heading}>
          <VideoRow lang={lang} videos={[page.video.video]} playLabel={impactUi.playLabel} />
        </SectionBand>
      ) : null}

      <SectionBand id="explore" tone="light" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
