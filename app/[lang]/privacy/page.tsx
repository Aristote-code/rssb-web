import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckMark } from "@/components/site/check-mark";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { ContactBlock } from "@/components/site/sections/contact-block";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { SourceStamp } from "@/components/site/source-stamp";
import { getPrivacyPage, getResourcesPageUi, getSiteSettings } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, "/privacy", (await getPrivacyPage(lang)).meta);
}

/**
 * Privacy and data protection (SITEMAP T15 › Privacy): the law RSSB follows; a plain note that this is a
 * short version of the notice RSSB publishes, until RSSB Legal supplies the full text (marked for review);
 * then the notice in the 648 reading column, section by section; the Data Protection Officer's address.
 */
export default async function PrivacyPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, ui, site] = await Promise.all([getPrivacyPage(lang), getResourcesPageUi(lang), getSiteSettings(lang)]);
  const contacts = page.contact.contactIds
    .map((id) => site.contacts.find((c) => c.id === id))
    .filter((c): c is (typeof site.contacts)[number] => Boolean(c))
    .map((c) => ({ id: c.id, label: c.label, value: c.value, href: c.href, source: c.source, check: c.check }));
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebPage", name: page.meta.title, description: page.meta.description },
    breadcrumbJsonLd(lang, [{ label: ui.breadcrumbHome, path: "/" }], { label: page.meta.title, path: "/privacy" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} tone="light" breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]} title={page.hero.title} lead={page.hero.lead}>
        <div className="site-reading flex flex-col gap-8 rounded-xl border border-default p-24">
          <p className="text-content-regular text-primary">
            {page.status.text} <CheckMark lang={lang} check={page.status.stamp.check} refId={page.status.stamp.ref} />
          </p>
          <SourceStamp lang={lang} asAt={page.status.stamp.asAt} source={page.status.stamp.source} />
        </div>
      </PageHero>

      <Section tone="light" aria-label={page.meta.title} className="pt-0 md:pt-0">
        <Container>
          <div className="site-reading flex flex-col">
            {page.sections.map((s) => (
              <section key={s.id} aria-labelledby={`privacy-${s.id}`} className="flex flex-col gap-16 border-t border-default py-40">
                <h2 id={`privacy-${s.id}`} className="font-serif text-site-h3 text-primary">
                  {s.heading} <CheckMark lang={lang} check={s.check} refId={s.ref} />
                </h2>
                {s.body ? <p className="text-site-lead text-secondary">{s.body}</p> : null}
                {s.items && s.items.length > 0 ? (
                  <ul className="flex flex-col border-b border-default">
                    {s.items.map((item) => (
                      <li key={item} className="border-t border-default py-12 text-content-regular text-secondary">
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </Container>
      </Section>

      <SectionBand id="dpo" tone="subtle" heading={page.contact.heading} lead={page.contact.lead}>
        <ContactBlock lang={lang} lines={contacts} size="numbers" className="site-reading" />
      </SectionBand>

      <SectionBand id="explore" tone="light" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
