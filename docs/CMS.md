# Content in Sanity: what is mirrored, what is seed-only

The site reads every word through `lib/content.ts`. Each getter runs a GROQ query when `NEXT_PUBLIC_SANITY_PROJECT_ID` is set and falls back to the seed in `content/seed/` when the query returns nothing. With no project id (today) every page comes from the seed. The Studio is embedded at `/studio` and builds either way.

Bringing every schema in line with the final content types is more than the time T8 had (the page types alone are about 40 nested shapes), so this file says exactly where things stand.

## Mirrored in `sanity/schemas/` (an editor can create these documents)

| Sanity type | Mirrors (content/types.ts) | What the schema covers | What is still seed-only inside it |
|---|---|---|---|
| `localeString`, `localeText` | `Localized` | `{ en, rw }`, English required, one field per language in `lib/i18n.ts` | — |
| `siteSettings` | `SiteSettings` | Name, tagline, top bar, nav (menus, groups, links, featured), footer, contacts, portal sign-in | — |
| `homepage` | `Homepage` | Headline and the proof-strip figure ids | Every section's copy (hero, audience switch, schemes, lifeline, portals, stories, investment, trust, news, help) |
| `figure` | `Figure` | `id`, `value`, `label`, `asAt`, `source`, `check`, `note` (the stamp) | `sourceLong` |
| `scheme` | `Scheme` | Name, group, summary, outcome, covers, contribution (with `asAt`, `source`, `check`), pictogram | The whole scheme page (`page`: hero, notice, sections, rates tables, documents, FAQ) |
| `portal` | `Portal` | Id, name, promise, audience, URL, tasks | Screen, figure ids and the portal page (`page`) |
| `audience` | `Audience` | Name, summary, services, portal | The hub (`hub`) |
| `service` | `Service` | Audience, title, summary, priority, portal, schemes, source | The service page (`page`) |
| `story` | `Story` | Title, summary, date, video URL | Who, role, source, topic, poster, figures, `check` and the story page (`page`) |
| `newsItem` | `NewsItem` | Title, summary, date, sort date, source, topic, upcoming, path, and the article's lead | The rest of the article (paragraphs, figures, meaning, sources, links, image) |
| `investment` | `Investment` | Allocation rows (label, share, amount, `asAt`, `source`) and portfolio companies (name, sector, summary) | `check` on rows, company stakes and logos |
| `leader` | `Leader` | Name, role, group, since, bio, portrait | `check` and the leadership page copy |
| `publication` | `Publication` | Title, kind, date, URL | Issuer, schemes, summary, archived copy, `check`; laws (`law`) have no schema |
| `helpTopic` | `HelpTopic` | Topic and questions | Not queried by any page (help questions are reused from the scheme and portal FAQs) |

## Seed-only (no schema yet; the getter's query finds nothing and the seed is used)

`schemesOverview`, `schemePageUi`, `schemeGroup`, `portalsOverview`, `portalPageUi`, `phoneAndUssd`, `servicesOverview`, `servicePageUi`, `audiencePageUi`, `lifeMoment`, `impactOverview`, `investmentHub`, `portfolioPage`, `howWeInvest`, `keyFiguresPage`, `storiesHub`, `impactPageUi`, `project`, `ceoMessage`, `aboutPage`, `historyPage`, `leadershipPage`, `governancePage`, `privacyPage`, `careersPage`, `newsPage`, `publicationsPage`, `law`, `lawsPage`, `helpPage`, `contactPage`, `searchPage`, `notFoundPage`, `resourcesPageUi` (34 types), plus the interface strings in `content/ui/`, which stay in code.

## What migrating takes

1. **Schemas.** For each seed-only type, and for the `page`, `hub` and `article` objects of the mirrored ones, write a `defineType` that follows its type in `content/types.ts` field by field. Rules that hold everywhere: every visible text is `localeString` or `localeText`; every figure-like value carries `asAt`, `source` and `check` (a `stamp` object: `{ asAt, source, check }`); paths are plain strings checked against `lib/routes.ts`; images are `{ src, width, height, alt, credit }` (or Sanity image assets with the same fields). Reuse shared objects (`step`, `faqItem`, `featureItem`, `rateTable`, `productScreen`, `stamp`) instead of redefining them per page. Estimate: two to three days.
2. **Import.** Write a one-off script that walks `content/seed/index.ts` and writes NDJSON (`_type` from the getter's query, `_id` from each item's `id` or `slug`), then `sanity dataset import`. The seed already has the right shape, so the import is mechanical. Half a day.
3. **Images.** Upload `public/images`, `public/screens`, `public/posters` and `public/pictograms` as assets, keep the credit lines from `public/images/CREDITS.md`, and map `src` to the asset URL (or keep the files in `public/` and store the path, the simpler first step).
4. **Check.** Run the site with the project id set and compare every page with the seed build (the T8 script `.claude/orchestration/2026-12-03-site-build/t8/site.mjs measure` and the screenshots make that a diff). Then remove the seed fallback per type.
5. **Editors.** Decide who owns news, figures and vacancies (CONTENT-TODO: C-40, Q-84, Q-91), and set review rules: a figure cannot be published with `check: true` unless an editor accepts it.
