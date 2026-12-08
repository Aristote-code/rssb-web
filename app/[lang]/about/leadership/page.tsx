import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DataTable } from "@/components/site/blocks/data-table";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { CheckMark } from "@/components/site/check-mark";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { PageHero } from "@/components/site/sections/page-hero";
import { PeopleGrid } from "@/components/site/sections/people-grid";
import { PersonFeature } from "@/components/site/sections/person-feature";
import { SectionBand } from "@/components/site/sections/section-band";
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
      <PageHero lang={lang} breadcrumbs={trail} title={page.hero.title} lead={page.hero.lead} />

      <RiseIn />
      {ceo ? (
        <SectionBand id="ceo" tone="light" heading={page.ceo.heading}>
          <PersonFeature
            lang={lang}
            person={ceo}
            quote={{ quote: ceoMessage.quote, translation: ceoMessage.translation, source: ceoMessage.source }}
            quoteLabel={page.ceo.quoteLabel}
            sinceLabel={page.sinceLabel}
          />
        </SectionBand>
      ) : null}

      <SectionBand id="management" tone="light" heading={page.management.heading} lead={page.management.lead}>
        <PeopleGrid lang={lang} people={management} bioLabel={page.bioLabel} sinceLabel={page.sinceLabel} />
        <QuietStamp lang={lang} tone="light" asAt={page.source.asAt} source={page.source.source} className="px-8" />
      </SectionBand>

      <SectionBand id="board" tone="light" layout="split" heading={page.board.heading} lead={page.board.lead}>
        <div className="flex flex-col gap-24">
          <DataTable
            caption={page.board.heading}
            columns={[
              { id: "name", label: page.board.nameColumn },
              { id: "role", label: page.board.roleColumn },
            ]}
            rows={board.map((member) => ({
              id: member.id,
              cells: {
                name: (
                  <span className="text-content-accent text-primary">
                    {member.name} <CheckMark lang={lang} check={member.check} refId={member.ref} />
                  </span>
                ),
                role: <span className="text-content-regular text-secondary">{member.role}</span>,
              },
            }))}
          />
          <p className="px-8 text-caption-regular text-secondary">
            {page.board.note} <CheckMark lang={lang} check={page.board.noteCheck} refId={page.board.noteRef} />
          </p>
          <QuietStamp lang={lang} tone="light" asAt={page.source.asAt} source={page.source.source} className="px-8" />
        </div>
      </SectionBand>

      <SectionBand id="explore" tone="light" heading={page.explore.heading}>
        <CrossLinks lang={lang} links={page.explore.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
      </SectionBand>
    </main>
  );
}
