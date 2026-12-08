import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckMark } from "@/components/site/check-mark";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { ContactBlock } from "@/components/site/sections/contact-block";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { getDictionary } from "@/lib/dictionary";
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
  const dict = getDictionary(lang);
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
      <PageHero
        lang={lang}
        breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]}
        title={page.hero.title}
        lead={page.hero.lead}
        meta={
          <span className="flex max-w-[560px] flex-col gap-4">
            <span className="site-on-dark-soft">
              {page.status.text} <CheckMark lang={lang} check={page.status.stamp.check} refId={page.status.stamp.ref} />
            </span>
            <QuietStamp lang={lang} asAt={page.status.stamp.asAt} source={page.status.stamp.source} />
          </span>
        }
      />
      <RiseIn />

      {/* S43 legal text: the contents as a sticky tint list at the left from 1024; the notice in the 648 column. */}
      <Section tone="light" aria-label={page.meta.title}>
        <Container>
          <div className="grid gap-40 lg:grid-cols-12 lg:gap-24">
            <nav aria-labelledby="privacy-contents" className="lg:col-span-4" data-rise>
              <div className="site-legal-nav site-tint site-r-card flex flex-col gap-12 p-24">
                <p id="privacy-contents" className="text-content-small font-semibold text-secondary">
                  {dict.onThisPage}
                </p>
                <ol className="flex flex-col gap-4">
                  {page.sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#privacy-${s.id}`} className="site-arrow-link group inline-flex py-4 text-content-regular">
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
            <div className="site-reading site-legal flex flex-col gap-48 lg:col-span-8 lg:col-start-5">
              {page.sections.map((s) => (
                <section key={s.id} aria-labelledby={`privacy-${s.id}`} className="flex flex-col gap-16" data-rise>
                  <h2 id={`privacy-${s.id}`} className="site-anchor site-title-lg text-primary">
                    {s.heading} <CheckMark lang={lang} check={s.check} refId={s.ref} />
                  </h2>
                  {s.body ? <p className="text-site-lead text-secondary">{s.body}</p> : null}
                  {s.items && s.items.length > 0 ? (
                    <ul className="site-legal-list flex flex-col gap-8">
                      {s.items.map((item) => (
                        <li key={item} className="text-site-lead text-secondary">
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <SectionBand id="dpo" tone="light" heading={page.contact.heading} lead={page.contact.lead}>
        <ContactBlock lang={lang} lines={contacts} size="numbers" className="site-reading" />
      </SectionBand>

      <SectionBand id="explore" tone="light" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
