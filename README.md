# rssb.rw (new public website)

New to this project? Start with [`docs/handover/HANDOVER.md`](docs/handover/HANDOVER.md). The full prompt-and-answer record is in [`docs/handover/CONVERSATION.md`](docs/handover/CONVERSATION.md). The research the site is built from is in [`research/`](research/README.md).

Next.js (App Router, React 19, TypeScript) and Tailwind CSS 3.4 on the RSSB design system. Code: github.com/Aristote-code/rssb-web (private). Live: https://rssb-web.vercel.app; every push to `main` deploys there. Direction: `docs/BRIEF.md`.

## Run

Needs Node 22 or later, and the design system checked out beside this folder at `../rb-design-system`.

```sh
npm install
npm run dev        # http://localhost:3320 (port 3320 only)
npm run build      # production build
npx tsc --noEmit   # types
```

The site audit scripts used in T8 (screenshots, measurements, link and accessibility checks) are in `.claude/orchestration/2026-12-03-site-build/t8/`; run them against a server on port 3320.

`/` redirects to `/en`. The foundation check page is `/en/styleguide`. Add `?review=1` to any address to see review mode: every figure or item that still needs checking shows a small "Check" marker beside its source stamp, and a corner badge counts them.

## Structure

| Path | What it is |
|---|---|
| `app/[lang]/` | Every page, once per language (`/en/...`, `/rw/...`): home, schemes, portals, services (`services/[audience]/[slug]`), audience hubs, life moments (`life/[slug]`), impact (investment, portfolio, key figures, stories, projects), about, news (`news/[slug]`), publications and laws, help, contact, search, careers, privacy, styleguide. The layout sets `<html lang>`, loads the fonts and draws the shell |
| `app/studio/` | The Sanity Studio, embedded at `/studio` |
| `app/globals.css` | Loads `tokens.css` before Tailwind; motion values, layout measures and the few drawn details |
| `app/tokens.css`, `rssb-preset.cjs`, `rssb-preset.d.cts`, `lib/cn.ts`, `AGENTS.md` | Copied by `npx rssb init`. Never edit; refresh with `npx rssb init --force` |
| `components/ui/` | Design-system components, copied with `npx rssb add <id>`. Never edit |
| `components/site/` | The site's own parts: `Container`, `Section`, `SourceStamp`, `Figure`, `Pictogram`, `SiteLink`, review mode; `shell/` (header, menus, phone sheet, footer, language marks); `home/`; `sections/` (the reusable page sections every template is built from); `schemes/`, `portals/`, `services/`, `audiences/`, `life/`, `media/` (screen frames, video poster) |
| `tailwind.config.ts` | The RSSB preset plus the marketing layer from BRIEF §5: `font-serif`, `font-mono`, `text-site-*`, the motion keys. Nowhere else |
| `content/types.ts` | The content model, shared by the seed, the Sanity schemas and the pages |
| `content/seed/` | The content until Sanity is connected, one file per area |
| `content/ui/` | Interface strings per language |
| `lib/content.ts` | The only way pages get content |
| `lib/routes.ts` | `builtPaths`: which internal paths have a page |
| `lib/pictograms.ts` | The one pictogram map |
| `lib/i18n.ts` | The language list and helpers |
| `sanity/` | Schemas, client and environment for Sanity (`docs/CMS.md` says what is mirrored) |
| `public/` | `images/` (credited in `images/CREDITS.md`), `screens/`, `posters/`, `pictograms/`, `brand/` |
| `docs/` | `BRIEF.md` (direction), `REVIEW.md` (for the owner), `AUDIT-T8.md`, `UNBUILT.md`, `CONTENT-TODO.md`, `ASSETS-TODO.md`, `ASSETS.md`, `VIDEOS.md`, `CMS.md` |
| `TRANSLATION.md` | Which Kinyarwanda text exists and what falls back to English |

## Content model

Pages never hold copy or facts. They call the async getters in `lib/content.ts` (`getSchemes(lang)`, `getService(lang, audience, slug)`, `getFigures(lang, ids)` ...), which return the content for one language with every `{ en, rw }` text resolved to a string.

- Every visible text is `Localized` (`{ en, rw? }`); English is required.
- Facts come only from `~/Documents/rssb-web-research/content/topics/**`. Every number carries a stamp: `asAt` (the date or period it is true for, written `30 Jun 2026`, `FY2025/26` or `2026`), `source` and `check`.
- `check: true` marks anything not audited or official, or flagged "needs check" in the library. Review mode (`?review=1`) shows a marker beside it and counts them; the markers and the count work on every template.
- Collections: schemes, portals, audiences, services (each with an optional `page`), life moments, stories, projects, news (with an optional `article`), investment, leadership, publications and laws, and one object per hub or overview page. `content/seed/index.ts` lists them.

## How to

**Add a service page.** Every task is already an entry in `content/seed/services.ts`. Give it a `page` (copy the shape of a built one, such as `apply-old-age-pension`: outcome, at a glance, checklist, steps per channel, what happens next, questions, related), add its path to `builtPaths` in `lib/routes.ts`, and remove its row from `docs/UNBUILT.md`. The route `services/[audience]/[slug]` renders it; the hubs and the services overview pick it up and stop listing it under "Guides on the way".

**Add a news item.** Add an entry at the top of `news` in `content/seed/news.ts`: `id`, `slug`, `title`, `summary`, `date` (as printed) and `sortDate` (ISO), `source`, `topicId`. It appears in the feed. For a full article add `article` (meta, lead, paragraphs, figures, meaning, sources, links with a one-line `line` each, an optional credited `image`) and add `/news/<slug>` to `builtPaths`.

**Add a figure with its stamp.** Add `{ id, value, label, asAt, source, check }` to `content/seed/figures.ts` (the `id` is its row in `fact-sheet.md`; `value` as printed, `Rwf 3.9 trillion`, `12.8%`). Use it by id: `getFigures(lang, ["F-01"])` and `<Figure>`, or list the id in a section's `figureIds`. The stamp renders under it; `check: true` puts it in review mode.

**Add a language.** Add `{ code: "fr", htmlLang: "fr", name: "Français" }` to `languages` in `lib/i18n.ts`, add `content/ui/fr.ts`, and add `fr` text to the seed. Routes, the language switch, the Sanity text fields and the English fallback follow from the list. Update `TRANSLATION.md`; never machine-translate. On a non-English page, English fallback lines are tagged `lang="en"` by `components/site/shell/lang-marks.tsx` (today it runs for `/rw`; extend its condition in `app/[lang]/layout.tsx`).

**Swap a pictogram or photo.** Pictograms: replace the file in `public/pictograms/` or the entry in `lib/pictograms.ts`. Photos: replace the file and its `width`, `height`, `alt` and `credit` where the seed uses it, and log it in `public/images/CREDITS.md`.

## Connect Sanity

The site works without Sanity. To connect it:

1. Create a Sanity project (sanity.io/manage) with a `production` dataset, and add `http://localhost:3320` to its CORS origins (with credentials).
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SANITY_PROJECT_ID` (and the dataset or API version if they differ). `SANITY_API_READ_TOKEN` is only needed for a private dataset.
3. Restart `npm run dev` and open `/studio`. The schemas in `sanity/schemas/` mirror `content/types.ts`; text fields hold `{ en, rw }`.
4. Create the `siteSettings`, `homepage` and `figure` documents (the seed in `content/seed/` is the starting content). Once a project id is set, `lib/content.ts` reads from Sanity and falls back to the seed only where a query returns nothing.

## Design-system checks

From `../rb-design-system/docs`:

```sh
npm run lint:usage -- "$PWD/../../rssb-web/app/**/*.tsx" "$PWD/../../rssb-web/components/**/*.tsx" "$PWD/../../rssb-web/app/**/*.css"
```

The marketing layer's classes (`font-serif`, `text-site-*`, `ease-site`, `duration-site-*`) are reported as `unknown-class`: they are the brief's one allowed extension. `app/globals.css` is skipped by the linter because of its name; it passes when linted under another name.

## Design-system checker (local tooling)

The `rssb` checker (`npx rssb init`, `add`, `check`) is not a dependency of this repo, because it lives in the design-system repository and hosted builds can't reach it. To use it on a machine that has the design system beside this folder:

```sh
npm install --no-save ../rb-design-system/checker
```

The site builds and runs without it.
