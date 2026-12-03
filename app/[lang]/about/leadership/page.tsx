import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckMark } from "@/components/site/check-mark";
import { Reveal } from "@/components/site/reveal";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { PageHero } from "@/components/site/sections/page-hero";
import { PeopleGrid } from "@/components/site/sections/people-grid";
import { PersonFeature } from "@/components/site/sections/person-feature";
import { SectionBand } from "@/components/site/sections/section-band";
import { SourceStamp } from "@/components/site/source-stamp";
import { getCeoMessage, getLeadership, getLeadershipPage, getResourcesPageUi, getSiteSettings } from "@/lib/content";
import { isLang } from "@/lib/i18n";
import { breadcrumbJsonLd, jsonLdText, pageMetadata } from "@/lib/page-meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, "/about/leadership", (await getLeadershipPage(lang)).meta);
}

/**
 * Leadership and board (SITEMAP T13 › Leadership and board, PATTERNS §5.6): the Chief Executive Officer
 * first, given room (portrait, role, short biography, his line to members already on the homepage); the
 * executive team as a grid of square portraits with each biography in a disclosure; the board as a ruled
 * list of names and roles. Names are spelled as the content library has them; the board and two
 * spellings are still being confirmed (review mode marks them).
 */
export default async function LeadershipPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [page, ui, people, ceoMessage, site] = await Promise.all([getLeadershipPage(lang), getResourcesPageUi(lang), getLeadership(lang), getCeoMessage(lang), getSiteSettings(lang)]);
  const ceo = people.find((p) => p.id === page.ceo.leaderId);
  const management = people.filter((p) => p.group === "management" && p.id !== page.ceo.leaderId);
  const board = people.filter((p) => p.group === "board");
  const trail = [
    { label: ui.breadcrumbHome, path: "/" },
    { label: ui.breadcrumbAbout, path: "/about" },
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "GovernmentOrganization",
      name: site.name,
      url: "https://rssb.rw",
      employee: people.filter((p) => p.group === "management").map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.role })),
    },
    breadcrumbJsonLd(lang, trail, { label: page.meta.title, path: "/about/leadership" }),
  ];

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} tone="light" breadcrumbs={trail} title={page.hero.title} lead={page.hero.lead} />

      {ceo ? (
        <SectionBand id="ceo" tone="light" heading={page.ceo.heading} className="pt-0 md:pt-0">
          <PersonFeature
            lang={lang}
            person={ceo}
            quote={{ quote: ceoMessage.quote, translation: ceoMessage.translation, source: ceoMessage.source }}
            quoteLabel={page.ceo.quoteLabel}
            sinceLabel={page.sinceLabel}
          />
        </SectionBand>
      ) : null}

      <SectionBand id="management" tone="subtle" heading={page.management.heading} lead={page.management.lead}>
        <PeopleGrid lang={lang} people={management} bioLabel={page.bioLabel} sinceLabel={page.sinceLabel} />
        <SourceStamp lang={lang} asAt={page.source.asAt} source={page.source.source} />
      </SectionBand>

      <SectionBand id="board" tone="light" layout="split" heading={page.board.heading} lead={page.board.lead}>
        <div className="flex flex-col gap-24">
          <Reveal as="ul" aria-label={page.board.heading} className="flex flex-col border-b border-default">
            {board.map((member) => (
              <li key={member.id} className="flex flex-col gap-4 border-t border-default py-24 sm:flex-row sm:items-baseline sm:justify-between sm:gap-24">
                <span className="text-highlight-medium text-primary">
                  {member.name} <CheckMark lang={lang} check={member.check} refId={member.ref} />
                </span>
                <span className="text-content-regular text-secondary">{member.role}</span>
              </li>
            ))}
          </Reveal>
          <p className="text-caption-regular text-secondary">
            {page.board.note} <CheckMark lang={lang} check={page.board.noteCheck} refId={page.board.noteRef} />
          </p>
          <SourceStamp lang={lang} asAt={page.source.asAt} source={page.source.source} />
        </div>
      </SectionBand>

      <SectionBand id="explore" tone="subtle" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
