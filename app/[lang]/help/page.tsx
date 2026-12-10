import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/container";
import { PopularLinks } from "@/components/site/popular-links";
import { Section } from "@/components/site/section";
import { HelpTopics } from "@/components/site/sections/help-topics";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import { BlockHeader } from "@/components/site/blocks/block-header";
import { CardName } from "@/components/site/blocks/arrow";
import { PictureCard } from "@/components/site/blocks/picture-card";
import { RiseIn } from "@/components/site/blocks/rise-in";
import { CrossLinks } from "@/components/site/sections/cross-links";
import { Faq } from "@/components/site/sections/faq";
import { PageHero } from "@/components/site/sections/page-hero";
import { SectionBand } from "@/components/site/sections/section-band";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { SiteSearch } from "@/components/site/site-search";
import { getAudiences, getHelpPage, getPortals, getResourcesPageUi, getSchemes } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { AUDIENCE_PHOTO_POSITION } from "@/lib/photo-positions";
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
  const [page, ui, schemes, portals, audiences] = await Promise.all([getHelpPage(lang), getResourcesPageUi(lang), getSchemes(lang), getPortals(lang), getAudiences(lang)]);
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

  const dict = getDictionary(lang);
  const doorImage = (path: string) => audiences.find((a) => `/${a.slug}` === path || `/${a.id}` === path)?.image;
  const doors = page.topics.links.map((l) => ({ ...l, id: l.path.replace(/^\//, ""), image: doorImage(l.path) }));
  const pictureDoors = doors.every((d) => d.image?.src);
  const [rssbLine, ejohezaLine, ...otherLines] = page.lines.items;
  const freeLines = [rssbLine, ejohezaLine].filter((l): l is NonNullable<typeof l> => Boolean(l?.href));

  return (
    <main id="main" tabIndex={-1} className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <PageHero lang={lang} breadcrumbs={[{ label: ui.breadcrumbHome, path: "/" }]} title={page.hero.title} lead={page.hero.lead}>
        <div className="flex flex-col gap-24">
          <SiteSearch lang={lang} id="help-search" className="site-measure-wide" label={page.hero.searchLabel} hideLabel placeholder={page.hero.placeholder} submit={page.hero.submit} solidSubmit />
          <PopularLinks lang={lang} label={page.hero.popularLabel} links={page.hero.popular} />
        </div>
      </PageHero>
      <RiseIn />

      {/* S55: the categories as cells; choosing one shows its questions, two columns of tint cells. */}
      <Section tone="light" aria-labelledby="asked-heading">
        <Container className="flex flex-col gap-40">
          <BlockHeader id="asked-heading" heading={page.asked.heading} lead={page.asked.lead} />
          <HelpTopics
            label={dict.helpTopics}
            topics={groups.map((g) => ({
              id: g.id,
              name: g.name,
              line: g.items[0]?.question ?? "",
              count: (g.items.length === 1 ? dict.questionsCount.one : dict.questionsCount.other).replace("{count}", String(g.items.length)),
              panel: (
                <section id={`asked-${g.id}`} aria-labelledby={`asked-${g.id}-heading`} className="site-anchor flex flex-col gap-24">
                  <div className="flex flex-col gap-16 md:flex-row md:items-end md:justify-between md:gap-40">
                    <h3 id={`asked-${g.id}-heading`} className="text-site-h3 text-primary">
                      {g.name}
                    </h3>
                    <div className="flex shrink-0">
                      <QuietLink lang={lang} path={g.path}>
                        {g.linkLabel}
                      </QuietLink>
                    </div>
                  </div>
                  <Faq lang={lang} items={g.items} headingLevel={4} columns />
                </section>
              ),
            }))}
          />
        </Container>
      </Section>

      {/* S23: the two free numbers as ink cells, the number large; writing and facility help as tint cells. */}
      <SectionBand id="lines" tone="light" heading={page.lines.heading} lead={page.lines.lead}>
        <ul data-rise className="grid gap-8 lg:grid-cols-3">
          {freeLines.map((l) => (
            <li key={l.id} className="flex">
              <SiteLink lang={lang} path={l.href!} className="site-ink site-number-cell site-r-card group flex w-full flex-col justify-between gap-32 p-24 focus-visible:focus-ring lg:p-32">
                <span className="flex flex-col gap-16">
                  <span className="text-caption-regular site-on-dark-faint">{l.label}</span>
                  <span className="site-dial-code font-mono site-on-dark">{l.value}</span>
                </span>
                {l.note ? (
                  <span className="site-measure-narrow text-content-regular site-on-dark-soft">
                    <CardName>{l.note}</CardName>
                  </span>
                ) : null}
              </SiteLink>
            </li>
          ))}
          {otherLines.length > 0 ? (
            <li className="flex">
              <ul className="site-tint-grid site-r-card w-full">
                {otherLines.map((l) => {
                  const inner = (
                    <>
                      <span className="text-caption-regular text-secondary">
                        {l.label} <CheckMark lang={lang} check={l.check} refId={l.ref} />
                      </span>
                      <span className="site-title-md break-words text-primary">{l.href ? <CardName>{l.value}</CardName> : l.value}</span>
                      {l.note ? <span className="text-content-regular text-secondary">{l.note}</span> : null}
                    </>
                  );
                  return (
                    <li key={l.id} className="flex">
                      {l.href ? (
                        <SiteLink lang={lang} path={l.href} className="site-tint site-cell site-focus-inset group flex w-full flex-col justify-end gap-8">
                          {inner}
                        </SiteLink>
                      ) : (
                        <div className="site-tint site-cell flex w-full flex-col justify-end gap-8">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </li>
          ) : null}
        </ul>
      </SectionBand>

      {/* The three audience doors, as on the schemes overview. */}
      <SectionBand id="by-audience" tone="light" heading={page.topics.heading}>
        {pictureDoors ? (
          <ul data-rise className="grid gap-8 md:grid-cols-3">
            {doors.map((d) => (
              <li key={d.path}>
                <PictureCard
                  lang={lang}
                  path={d.path}
                  image={{ src: d.image!.src }}
                  sizes="(min-width: 1248px) 395px, (min-width: 768px) 33vw, 100vw"
                  position={AUDIENCE_PHOTO_POSITION[d.id]}
                  className="site-door gap-8"
                >
                  <h3 className="site-title-lg site-on-dark">
                    <CardName>{d.label}</CardName>
                  </h3>
                  <p className="text-caption-regular site-on-dark-soft md:text-content-regular">{d.line}</p>
                </PictureCard>
              </li>
            ))}
          </ul>
        ) : (
          <CrossLinks lang={lang} links={page.topics.links.map((l) => ({ id: l.path, title: l.label, line: l.line, path: l.path }))} />
        )}
      </SectionBand>
    </main>
  );
}
