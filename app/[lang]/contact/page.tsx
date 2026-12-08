import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckMark } from "@/components/site/check-mark";
import { CardName } from "@/components/site/blocks/arrow";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { ReviewOnly } from "@/components/site/review-mode";
import type { ContactLine } from "@/components/site/sections/contact-block";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { SiteLink } from "@/components/site/site-link";
import { Icon, type IconName } from "@/components/ui/icon";
import type { Contact, Resolved } from "@/content/types";
import { getDictionary } from "@/lib/dictionary";
import { getContactPage, getResourcesPageUi, getSiteSettings } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";
import { cn } from "@/lib/cn";
import { isInternalSource, REVIEW_ATTR } from "@/lib/review";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, "/contact", (await getContactPage(lang)).meta);
}

/** The line icon of each address to write to (S51 offers). */
const WRITE_ICON: Record<string, IconName> = { "email-general": "sms", "email-dpo": "security-safe", "email-benefits": "wallet-money", "email-investments": "trend-up" };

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
  const headOffice = site.contacts.find((c) => c.id === "head-office");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "GovernmentOrganization",
      name: site.name,
      url: "https://rssb.rw",
      telephone: site.contacts.filter((c) => c.kind === "toll-free" || c.kind === "phone").map((c) => c.value),
      email: site.contacts.filter((c) => c.kind === "email" && !c.check).map((c) => c.value),
      ...(headOffice ? { address: { "@type": "PostalAddress", streetAddress: headOffice.value, addressLocality: "Kigali", addressCountry: "RW" } } : {}),
      sameAs: site.social.map((s) => s.url),
    },
    breadcrumbJsonLd(lang, [{ label: ui.breadcrumbHome, path: "/" }], { label: page.meta.title, path: "/contact" }),
  ];

  const [freeOne, freeTwo] = pick(page.call.contactIds.filter((id) => site.contacts.find((c) => c.id === id)?.kind === "toll-free"));
  const phones = pick(page.call.contactIds.filter((id) => site.contacts.find((c) => c.id === id)?.kind === "phone"));
  const [office, ...places] = pick(page.visit.contactIds);
  const general = site.contacts.find((c) => c.id === "email-general");
  const tollFree = site.contacts.find((c) => c.id === "toll-free");
  const source = (c: ContactLine, onDark: boolean) =>
    c.source ? (
      isInternalSource(c.source) ? (
        <ReviewOnly>
          <span className={cn("text-caption-regular", onDark ? "site-on-dark-faint" : "text-secondary")} {...{ [REVIEW_ATTR]: "" }}>
            {c.source}
          </span>
        </ReviewOnly>
      ) : (
        <span className={cn("text-caption-regular", onDark ? "site-on-dark-faint" : "text-secondary")}>{c.source}</span>
      )
    ) : null;

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]} title={page.hero.title} lead={page.hero.lead}>
        {/* The free lines, large, in the stage's foot (soft cards); the two office numbers beside them. */}
        <div className="flex flex-col gap-16">
          <h2 className="sr-only">{page.call.heading}</h2>
          <ul className="grid gap-8 lg:grid-cols-3">
            {[freeOne, freeTwo].filter((c): c is ContactLine => Boolean(c?.href)).map((c) => (
              <li key={c.id} className="flex">
                <SiteLink lang={lang} path={c.href!} className="site-soft site-r-card site-number-cell group flex w-full flex-col justify-between gap-32 p-24 focus-visible:focus-ring focus-visible:focus-ring-inverse lg:p-32">
                  <span className="flex flex-col gap-16">
                    <span className="text-caption-regular site-on-dark-faint">{c.label}</span>
                    <span className="site-dial-code font-mono site-on-dark">{c.value}</span>
                  </span>
                  {source(c, true)}
                </SiteLink>
              </li>
            ))}
            {phones.length > 0 ? (
              <li className="grid gap-8">
                {phones.map((c) => (
                  <SiteLink key={c.id} lang={lang} path={c.href ?? "/contact"} className="site-soft site-r-card group flex flex-col justify-end gap-8 p-24 focus-visible:focus-ring focus-visible:focus-ring-inverse">
                    <span className="text-caption-regular site-on-dark-faint">{c.label}</span>
                    <span className="site-title-lg tabular-nums site-on-dark">{c.value}</span>
                    {source(c, true)}
                  </SiteLink>
                ))}
              </li>
            ) : null}
          </ul>
          <p className="text-caption-regular site-on-dark-faint">
            {page.call.note} <CheckMark lang={lang} check refId="Q-02" />
          </p>
        </div>
      </PageHero>
      <RiseIn />

      {/* S51 offers: the four addresses to write to, each a 20 line icon and its words at the foot; the whole cell the link. */}
      <SectionBand id="write" tone="light" heading={page.write.heading}>
        <ul className="site-tint-grid site-r-card md:grid-cols-2 lg:grid-cols-4">
          {pick(page.write.contactIds).map((c) => (
            <li key={c.id} className="flex">
              <SiteLink lang={lang} path={c.href ?? "/contact"} className="site-tint site-cell site-offer-cell site-focus-inset group flex w-full flex-col justify-between gap-32">
                <Icon name={WRITE_ICON[c.id] ?? "sms"} size={20} className="text-icon-default" />
                <span className="flex flex-col gap-8">
                  <span className="text-content-regular text-secondary">
                    {c.label} <CheckMark lang={lang} check={c.check} refId={c.refId} />
                  </span>
                  <span className="site-title-md break-words text-primary">
                    <CardName>{c.value}</CardName>
                  </span>
                  <span className="site-stamp-slot text-caption-regular">{source(c, false)}</span>
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </SectionBand>

      {/* No photo of the head office in the library: its address large on ink, the other places as tint cells, the branches as a tint bar. */}
      <SectionBand id="visit" tone="light" heading={page.visit.heading}>
        <div className="grid gap-8 lg:grid-cols-12">
          {office ? (
            <div className="site-ink site-r-card site-address-panel flex flex-col justify-between gap-32 p-24 lg:col-span-7 lg:p-40">
              <p className="text-caption-regular site-on-dark-faint">{office.label}</p>
              <div className="flex flex-col gap-16">
                <p className="site-title-xl site-measure-narrow site-on-dark">{office.value}</p>
                {source(office, true)}
              </div>
            </div>
          ) : null}
          <ul className="site-tint-grid site-r-card lg:col-span-5">
            {places.map((c) => (
              <li key={c.id} className="site-tint site-cell flex flex-col justify-end gap-8">
                <p className="text-caption-regular text-secondary">{c.label}</p>
                <p className="site-title-md text-primary">{c.value}</p>
                {source(c, false)}
              </li>
            ))}
          </ul>
        </div>
        <p className="site-tint site-notice flex items-center rounded-xl px-24 py-16 text-content-regular text-primary">
          <span>
            {page.visit.branches} <CheckMark lang={lang} check refId={page.visit.branchesRef} />
          </span>
        </p>
      </SectionBand>

      {/* S27: the route as it stands, beside the two ways that work today. */}
      <SectionBand id="complaints" tone="light" heading={page.complaints.heading}>
        <ul className="site-tint-grid site-r-card lg:grid-cols-12">
          <li className="site-tint site-cell flex flex-col justify-end lg:col-span-6">
            <p className="site-measure text-site-lead text-primary">
              {page.complaints.body} <CheckMark lang={lang} check refId={page.complaints.ref} />
            </p>
          </li>
          {[tollFree, general].filter((c): c is Resolved<Contact> => Boolean(c?.href)).map((c) => (
            <li key={c.id} className="flex lg:col-span-3">
              <SiteLink lang={lang} path={c.href!} className="site-tint site-cell site-offer-cell site-focus-inset group flex w-full flex-col justify-between gap-32">
                <Icon name={c.kind === "email" ? "sms" : "call"} size={20} className="text-icon-default" />
                <span className="flex flex-col gap-8">
                  <span className="text-content-regular text-secondary">{c.label}</span>
                  <span className="site-title-md break-words text-primary">
                    <CardName>{c.value}</CardName>
                  </span>
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </SectionBand>

      {/* S26 compact list: the five channels, each one link to a new tab. */}
      <SectionBand id="social" tone="light" heading={page.social.heading}>
        <ul className="site-tint-grid site-r-card sm:grid-cols-2 lg:grid-cols-5">
          {site.social.map((s, i) => (
            <li key={s.network} className={cn("flex", i === site.social.length - 1 && site.social.length % 2 === 1 && "sm:col-span-2 lg:col-span-1")}>
              {/* RSSB-GAP: icon · brand marks for LinkedIn, X, YouTube, Facebook and Instagram · the network's name as text until the design system has them */}
              <SiteLink
                lang={lang}
                path={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="site-tint site-row-cell site-compact-cell site-focus-inset group flex w-full items-center justify-between gap-12"
              >
                <span className="flex min-w-0 flex-col gap-4">
                  <span className="site-title-sm text-primary">{s.label}</span>
                  <span className="break-all text-caption-regular text-secondary">{s.handle}</span>
                </span>
                <Icon name="export" size={20} className="site-arrow shrink-0 text-primary" />
                <span className="sr-only">{dict.newTab}</span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </SectionBand>

      <SectionBand id="explore" tone="light" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
