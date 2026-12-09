import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LifeHero } from "@/components/site/life/life-hero";
import { LifeStoryView } from "@/components/site/life/life-story";
import { MomentNav } from "@/components/site/sections/moment-nav";
import { SectionBand } from "@/components/site/sections/section-band";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { StoryMotion } from "@/components/site/story/story-motion";
import { lifeMoments as seedMoments } from "@/content/seed";
import { getAudiencePageUi, getLifeMoment, getLifeMoments, getServicePageUi, getSiteSettings, getStories } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { getLanguage, href, isLang, languages } from "@/lib/i18n";

export const dynamicParams = false;

/** The six life-moment pages in every language (the [lang] layout supplies the languages). */
export function generateStaticParams() {
  return seedMoments.filter((m) => m.page).map((m) => ({ slug: m.slug }));
}

type Params = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const moment = await getLifeMoment(lang, slug);
  if (!moment?.page) return {};
  const { meta, hero } = moment.page;
  const path = `/life/${moment.slug}`;
  return {
    title: meta.title,
    description: meta.description,
    metadataBase: new URL("https://rssb.rw"),
    alternates: { canonical: href(lang, path), languages: Object.fromEntries(languages.map((l) => [l.htmlLang, href(l.code, path)])) },
    openGraph: {
      title: `${meta.title} · RSSB`,
      description: meta.description,
      type: "website",
      locale: getLanguage(lang).htmlLang,
      images: [{ url: hero.image.src, width: hero.image.width, height: hero.image.height, alt: hero.image.alt }],
    },
  };
}

/**
 * A life-moment page (SITEMAP T6, Wabi's life cards): human and short. The hero carries the
 * homepage lifeline on, with this stage filled and its neighbours linked; then the moment told as its
 * own story (9 Dec 2026, components/site/life/<slug>-story.tsx, each with its own key device), and the
 * stage before and after as two picture doors. The help band closes the page in the footer. Every word
 * and fact comes from the content layer.
 */
export default async function LifeMomentPage({ params }: Params) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const [moment, moments, stories, ui, serviceUi, site] = await Promise.all([
    getLifeMoment(lang, slug),
    getLifeMoments(lang),
    getStories(lang),
    getAudiencePageUi(lang),
    getServicePageUi(lang),
    getSiteSettings(lang),
  ]);
  if (!moment?.page) notFound();
  const page = moment.page;
  const dictionary = getDictionary(lang);
  const navItems = moments.map((m) => ({ id: m.id, slug: m.slug, title: m.title, icon: m.icon, image: m.page?.hero.image ? { src: m.page.hero.image.src } : undefined }));
  const navLabels = { moments: ui.momentsLabel, previous: ui.previousLabel, next: ui.nextLabel, current: ui.currentLabel };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.meta.title,
    description: page.meta.description,
    about: moment.schemes.map((name) => ({ "@type": "GovernmentService", name })),
    publisher: { "@type": "GovernmentOrganization", name: site.name, alternateName: site.shortName, url: "https://rssb.rw" },
  };

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <LifeHero
        lang={lang}
        breadcrumbs={[
          { label: ui.breadcrumbHome, path: "/" },
          { label: serviceUi.breadcrumbServices, path: "/services" },
        ]}
        eyebrow={moment.title}
        title={page.hero.title}
        lead={page.hero.lead}
        image={page.hero.image}
        position={page.hero.position}
        line={<MomentNav lang={lang} moments={navItems} currentId={moment.id} labels={navLabels} inverse />}
      />
      <RiseIn />
      <StoryMotion />
      <LifeStoryView lang={lang} story={page.story} context={{ stories, playLabel: dictionary.play }} />
      <SectionBand id="moments" tone="light" heading={ui.momentsLabel}>
        <MomentNav lang={lang} moments={navItems} currentId={moment.id} labels={navLabels} variant="cards" />
      </SectionBand>
    </main>
  );
}
