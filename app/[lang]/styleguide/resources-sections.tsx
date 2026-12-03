import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { ArticleBody } from "@/components/site/sections/article-body";
import { ContactBlock } from "@/components/site/sections/contact-block";
import { EmptyNote } from "@/components/site/sections/empty-note";
import { Library } from "@/components/site/sections/library";
import { NewsFeed } from "@/components/site/sections/news-feed";
import { PeopleGrid } from "@/components/site/sections/people-grid";
import { PersonFeature } from "@/components/site/sections/person-feature";
import { SearchResults } from "@/components/site/sections/search-results";
import { SectionBand } from "@/components/site/sections/section-band";
import { Timeline } from "@/components/site/sections/timeline";
import {
  getCareersPage,
  getCeoMessage,
  getFigures,
  getHistoryPage,
  getHelpPage,
  getLaws,
  getLawsPage,
  getLeadership,
  getLeadershipPage,
  getNews,
  getNewsPage,
  getResourcesPageUi,
  getSchemes,
  getSearchPage,
} from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";
import { newsPath } from "@/lib/news";
import { getSearchIndex } from "@/lib/search-index";

/*
 * The T7 page sections on sample data from the seed (About, news, the laws library, help), each named with
 * its file, on light and on dark where they are used on dark. Internal: the labels describe the system.
 */

function Label({ name, file, note }: { name: string; file: string; note?: string }) {
  return (
    <Container className="flex flex-col gap-4 pt-64">
      <p className="text-highlight-medium text-primary">{name}</p>
      <p className="font-mono text-site-stamp text-muted">
        components/site/sections/{file}
        {note ? ` · ${note}` : ""}
      </p>
    </Container>
  );
}

export async function ResourcesSectionsDemo({ lang }: { lang: Lang }) {
  const [history, figures, people, leadershipPage, ceo, news, newsPage, laws, lawsPage, schemes, help, careers, ui, searchPage, entries] = await Promise.all([
    getHistoryPage(lang),
    getFigures(lang),
    getLeadership(lang),
    getLeadershipPage(lang),
    getCeoMessage(lang),
    getNews(lang),
    getNewsPage(lang),
    getLaws(lang),
    getLawsPage(lang),
    getSchemes(lang),
    getHelpPage(lang),
    getCareersPage(lang),
    getResourcesPageUi(lang),
    getSearchPage(lang),
    getSearchIndex(lang),
  ]);
  const dict = getDictionary(lang);
  const ceoPerson = people.find((p) => p.id === "regis-rugemanshuro");
  const team = people.filter((p) => p.group === "management").slice(1, 5);
  const article = news.find((n) => n.article)?.article;
  const articleFigures = article?.figureIds ? figures.filter((f) => article.figureIds?.includes(f.id)) : [];
  const feed = news.slice(0, 5).map((n) => ({
    id: n.id,
    title: n.title,
    summary: n.summary,
    date: n.date,
    source: n.source,
    topicId: n.topicId,
    topic: newsPage.topics.find((t) => t.id === n.topicId)?.name ?? n.topicId,
    upcoming: n.upcoming,
    path: newsPath(n),
  }));
  const lawRows = laws.slice(0, 5).map((l) => ({
    id: l.id,
    title: l.title,
    summary: l.governs,
    meta: l.gazette,
    date: l.date,
    year: l.year,
    typeId: l.kind,
    schemeIds: l.schemeIds,
    status: { id: l.status, label: lawsPage.statuses.find((s) => s.id === l.status)?.name ?? l.status, note: l.statusNote },
    links: l.schemeIds.map((id) => schemes.find((s) => s.id === id)).filter((s): s is (typeof schemes)[number] => Boolean(s)).map((s) => ({ label: s.name, path: `/schemes/${s.slug}` })),
    check: l.check,
    refId: l.ref,
  }));

  return (
    <>
      <Section tone="light" className="pb-0 md:pb-0">
        <Container>
          <h2 className="font-serif text-site-h2 text-primary">About, resources and help sections (T7)</h2>
          <p className="pt-16 text-content-regular text-secondary">
            Typed, and empty-safe: each renders nothing (or its empty state) without data. Sample data: the history, leadership, news, laws and help seed.
          </p>
        </Container>
      </Section>

      <Label name="Timeline" file="timeline.tsx" note="vertical, by era; one era shown; light and dark" />
      <Section tone="light">
        <Container>
          <Timeline lang={lang} eras={history.eras.slice(2, 3).map((e) => ({ ...e, id: `sg-${e.id}`, entries: e.entries.slice(-4) }))} figures={figures} />
        </Container>
      </Section>
      <Section tone="dark" className="bg-gradient-guide">
        <Container>
          <Timeline lang={lang} eras={history.eras.slice(1, 2).map((e) => ({ ...e, id: `sg-dark-${e.id}`, entries: e.entries.slice(2, 5) }))} figures={figures} />
        </Container>
      </Section>

      {ceoPerson ? (
        <>
          <Label name="PersonFeature" file="person-feature.tsx" />
          <SectionBand id="sg-person" heading={leadershipPage.ceo.heading}>
            <PersonFeature lang={lang} person={ceoPerson} quote={ceo} quoteLabel={leadershipPage.ceo.quoteLabel} sinceLabel={leadershipPage.sinceLabel} />
          </SectionBand>
        </>
      ) : null}

      <Label name="PeopleGrid" file="people-grid.tsx" note="portrait or initial; biography in a disclosure; light and dark" />
      <SectionBand id="sg-people" tone="subtle" heading={leadershipPage.management.heading}>
        <PeopleGrid lang={lang} people={[...team.slice(0, 3), { id: "sg-initial", name: "Marcel Mukeshimana", role: "Acting Chair", group: "board", check: false }]} bioLabel={leadershipPage.bioLabel} sinceLabel={leadershipPage.sinceLabel} />
      </SectionBand>
      <SectionBand id="sg-people-dark" tone="dark" heading={leadershipPage.management.heading}>
        <PeopleGrid lang={lang} people={team.slice(0, 4)} bioLabel={leadershipPage.bioLabel} sinceLabel={leadershipPage.sinceLabel} />
      </SectionBand>

      <Label name="NewsFeed and TopicFilter" file="news-feed.tsx, topic-filter.tsx" note="light and dark" />
      <SectionBand id="sg-news" heading={newsPage.hero.title}>
        <NewsFeed lang={lang} items={feed} topics={newsPage.topics.map((t) => ({ value: t.id, label: t.name }))} labels={newsPage.labels} pageSize={3} />
      </SectionBand>
      <SectionBand id="sg-news-dark" tone="dark" heading={newsPage.hero.title}>
        <NewsFeed lang={lang} items={feed.slice(0, 2)} topics={newsPage.topics.map((t) => ({ value: t.id, label: t.name }))} labels={newsPage.labels} />
      </SectionBand>

      {article ? (
        <>
          <Label name="ArticleBody" file="article-body.tsx" note="648 reading column, pull figures with stamps, sources" />
          <Section tone="light">
            <Container>
              <ArticleBody lang={lang} article={article} figures={articleFigures} ownFigures={article.figures} numbersLabel={ui.article.numbers} sourcesLabel={ui.article.sources} />
            </Container>
          </Section>
        </>
      ) : null}

      <Label name="Library" file="library.tsx" note="grouped by type; filters with scripts" />
      <SectionBand id="sg-library" tone="subtle" heading={lawsPage.library.heading}>
        <Library
          lang={lang}
          id="sg-law"
          rows={lawRows}
          types={lawsPage.kinds.map((k) => ({ value: k.id, label: k.name }))}
          schemes={schemes.map((s) => ({ value: s.id, label: s.name }))}
          statuses={lawsPage.statuses.map((s) => ({ value: s.id, label: s.name }))}
          labels={{ ...lawsPage.labels, newTab: dict.newTab }}
        />
      </SectionBand>

      <Label name="ContactBlock" file="contact-block.tsx" note="numbers and text; light and dark" />
      <SectionBand id="sg-contact" heading={help.lines.heading}>
        <ContactBlock lang={lang} lines={help.lines.items.map((l) => ({ id: l.id, label: l.label, value: l.value, href: l.href, note: l.note, check: l.check, refId: l.ref }))} />
      </SectionBand>
      <SectionBand id="sg-contact-dark" tone="dark" heading={help.lines.heading}>
        <ContactBlock lang={lang} size="text" lines={help.lines.items.slice(0, 3).map((l) => ({ id: l.id, label: l.label, value: l.value, href: l.href, note: l.note }))} />
      </SectionBand>

      <Label name="SearchResults" file="search-results.tsx" note="reads ?q= and the field it names; here with no field, so it shows its start state" />
      <SectionBand id="sg-search" tone="subtle" heading={searchPage.hero.title}>
        <SearchResults
          lang={lang}
          entries={entries}
          groups={searchPage.groups.map((g) => ({ id: g.id, name: g.name }))}
          labels={searchPage.labels}
          popular={searchPage.popular}
          help={searchPage.help}
          inputId="sg-no-field"
        />
      </SectionBand>

      <Label name="EmptyNote" file="empty-note.tsx" note="empty and no results" />
      <SectionBand id="sg-empty" heading={careers.roles.heading}>
        <EmptyNote lang={lang} icon="briefcase" title={careers.roles.emptyTitle} body={careers.roles.emptyBody} />
        <EmptyNote lang={lang} variant="no-results" title={searchPage.labels.emptyTitle.replace("{query}", "xyz")} body={searchPage.labels.emptyBody} />
      </SectionBand>
    </>
  );
}
