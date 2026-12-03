import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckMark } from "@/components/site/check-mark";
import { ContactBlock, type ContactLine } from "@/components/site/sections/contact-block";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { SiteLink } from "@/components/site/site-link";
import { Icon } from "@/components/ui/icon";
import type { Contact, Resolved } from "@/content/types";
import { getDictionary } from "@/lib/dictionary";
import { getContactPage, getResourcesPageUi, getSiteSettings } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, "/contact", (await getContactPage(lang)).meta);
}

const line = (c: Resolved<Contact>): ContactLine => ({ id: c.id, label: c.label, value: c.value, href: c.href, source: c.source, check: c.check });

/**
 * Contact (SITEMAP T12 › Contact): the free lines set large, the email addresses, and the places to visit
 * as a plain address block (no map); that branches and opening hours are not published yet, said plainly;
 * the complaints route's status; RSSB's social channels. Every number and address is text that can be
 * selected, with its source. Nothing invented (Q-02).
 */
export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, ui, site] = await Promise.all([getContactPage(lang), getResourcesPageUi(lang), getSiteSettings(lang)]);
  const dict = getDictionary(lang);
  const pick = (ids: string[]) => ids.map((id) => site.contacts.find((c) => c.id === id)).filter((c): c is Resolved<Contact> => Boolean(c)).map(line);
  const office = site.contacts.find((c) => c.id === "head-office");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "GovernmentOrganization",
      name: site.name,
      url: "https://rssb.rw",
      telephone: site.contacts.filter((c) => c.kind === "toll-free" || c.kind === "phone").map((c) => c.value),
      email: site.contacts.filter((c) => c.kind === "email" && !c.check).map((c) => c.value),
      ...(office ? { address: { "@type": "PostalAddress", streetAddress: office.value, addressLocality: "Kigali", addressCountry: "RW" } } : {}),
      sameAs: site.social.map((s) => s.url),
    },
    breadcrumbJsonLd(lang, [{ label: ui.breadcrumbHome, path: "/" }], { label: page.meta.title, path: "/contact" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} tone="light" breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]} title={page.hero.title} lead={page.hero.lead} />

      <SectionBand id="call" tone="light" heading={page.call.heading} className="pt-0 md:pt-0">
        <ContactBlock lang={lang} lines={pick(page.call.contactIds)} />
        <p className="text-caption-regular text-secondary">
          {page.call.note} <CheckMark lang={lang} check refId="Q-02" />
        </p>
      </SectionBand>

      <SectionBand id="write" tone="subtle" heading={page.write.heading}>
        <ContactBlock lang={lang} lines={pick(page.write.contactIds)} size="text" />
      </SectionBand>

      <SectionBand id="visit" tone="light" layout="split" heading={page.visit.heading}>
        <div className="flex flex-col gap-32">
          <div className="flex flex-col border-b border-default">
            {pick(page.visit.contactIds).map((c) => (
              <div key={c.id} className="flex flex-col gap-8 border-t border-default py-24">
                <p className="text-caption-medium text-secondary">{c.label}</p>
                <p className="text-highlight-medium text-primary">{c.value}</p>
                <p className="font-mono text-site-stamp text-muted">{c.source}</p>
              </div>
            ))}
          </div>
          <p className="rounded-xl border border-default p-24 text-content-regular text-secondary">
            {page.visit.branches} <CheckMark lang={lang} check refId={page.visit.branchesRef} />
          </p>
        </div>
      </SectionBand>

      <SectionBand id="complaints" tone="subtle" layout="split" heading={page.complaints.heading}>
        <p className="border-t border-strong pt-24 text-site-lead text-primary">
          {page.complaints.body} <CheckMark lang={lang} check refId={page.complaints.ref} />
        </p>
      </SectionBand>

      <SectionBand id="social" tone="light" heading={page.social.heading}>
        <ul className="grid gap-x-24 sm:grid-cols-2 lg:grid-cols-5">
          {site.social.map((s) => (
            <li key={s.network} className="border-t border-default">
              {/* RSSB-GAP: icon · brand marks for LinkedIn, X, YouTube, Facebook and Instagram · the network's name as text until the design system has them */}
              <SiteLink
                lang={lang}
                path={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-12 rounded-sm py-24 transition-colors duration-site-quick ease-site hover:text-link focus-visible:focus-ring"
              >
                <span className="flex flex-col gap-4">
                  <span className="text-highlight-medium text-primary group-hover:text-link">{s.label}</span>
                  <span className="text-caption-regular text-secondary">{s.handle}</span>
                </span>
                <Icon name="export" size={20} className="shrink-0 text-icon-default" />
                <span className="sr-only">{dict.newTab}</span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </SectionBand>

      <SectionBand id="explore" tone="subtle" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
