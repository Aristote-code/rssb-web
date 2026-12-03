import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/container";
import { PopularLinks } from "@/components/site/popular-links";
import { Pictogram } from "@/components/site/pictogram";
import { Section } from "@/components/site/section";
import { ContactBlock } from "@/components/site/sections/contact-block";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { Faq } from "@/components/site/sections/faq";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { SiteLink } from "@/components/site/site-link";
import { SiteSearch } from "@/components/site/site-search";
import { Link } from "@/components/ui/link";
import { getHelpPage, getPortals, getResourcesPageUi, getSchemes } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, "/help", (await getHelpPage(lang)).meta);
}

/**
 * The help centre (SITEMAP T12, PATTERNS T12): "How can we help?" with the task search on the indigo and
 * what people look for most; the questions people ask most, by scheme and portal (the answers on those
 * pages, reused by id, so they cannot drift apart), each group linking to its full list; the right line to
 * call as a ruled strip; help by who you are. No scam notice: the content library has none.
 */
export default async function HelpPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, ui, schemes, portals] = await Promise.all([getHelpPage(lang), getResourcesPageUi(lang), getSchemes(lang), getPortals(lang)]);
  const groups = page.asked.groups
    .map((g) => {
      const source = g.from.kind === "scheme" ? schemes.find((s) => s.id === g.from.id)?.page.faq.items : portals.find((p) => p.id === g.from.id)?.page?.help.faq;
      const items = g.from.faqIds.map((id) => source?.find((q) => q.id === id)).filter((q): q is NonNullable<typeof q> => Boolean(q));
      return { ...g, items };
    })
    .filter((g) => g.items.length > 0);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      name: page.meta.title,
      mainEntity: groups.flatMap((g) => g.items.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.answer } }))),
    },
    breadcrumbJsonLd(lang, [{ label: ui.breadcrumbHome, path: "/" }], { label: page.meta.title, path: "/help" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]} title={page.hero.title} lead={page.hero.lead}>
        <div className="site-measure-wide flex flex-col gap-32">
          <SiteSearch lang={lang} id="help-search" label={page.hero.searchLabel} placeholder={page.hero.placeholder} submit={page.hero.submit} />
          <PopularLinks lang={lang} label={page.hero.popularLabel} links={page.hero.popular} />
        </div>
      </PageHero>

      <Section tone="light" aria-labelledby="asked-heading">
        <Container className="flex flex-col gap-40">
          <div className="site-measure flex flex-col gap-16">
            <h2 id="asked-heading" className="font-serif text-site-h2 text-primary">
              {page.asked.heading}
            </h2>
            {page.asked.lead ? <p className="text-site-lead text-secondary">{page.asked.lead}</p> : null}
          </div>
          <div className="flex flex-col">
            {groups.map((g) => (
              <section key={g.id} aria-labelledby={`asked-${g.id}`} className="grid gap-24 border-t border-default py-40 lg:grid-cols-12">
                <div className="flex flex-col gap-16 lg:col-span-4">
                  {g.pictogram ? <Pictogram name={g.pictogram} size={48} /> : null}
                  <h3 id={`asked-${g.id}`} className="font-serif text-site-h3 text-primary">
                    {g.name}
                  </h3>
                  <Link asChild variant="standalone" size="sm" arrow="forward">
                    <SiteLink lang={lang} path={g.path}>
                      {g.linkLabel}
                    </SiteLink>
                  </Link>
                </div>
                <div className="min-w-0 lg:col-span-8">
                  <Faq lang={lang} items={g.items} headingLevel={4} />
                </div>
              </section>
            ))}
          </div>
        </Container>
      </Section>

      <SectionBand id="lines" tone="subtle" heading={page.lines.heading} lead={page.lines.lead}>
        <ContactBlock
          lang={lang}
          lines={page.lines.items.map((l) => ({ id: l.id, label: l.label, value: l.value, href: l.href, note: l.note, check: l.check, refId: l.ref }))}
        />
      </SectionBand>

      <SectionBand id="by-audience" tone="light" heading={page.topics.heading}>
        <CrossLinks lang={lang} links={page.topics.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path, pictogram: l.pictogram }))} />
      </SectionBand>
    </main>
  );
}
