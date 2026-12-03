# rssb.rw (new public website)

Next.js (App Router, React 19, TypeScript) and Tailwind CSS 3.4 on the RSSB design system. Local only: nothing is pushed or deployed. Direction: `docs/BRIEF.md`.

## Run

Needs Node 22 or later, and the design system checked out beside this folder at `../rb-design-system`.

```sh
npm install
npm run dev        # http://localhost:3320 (port 3320 only)
npm run build      # production build
npx tsc --noEmit   # types
```

`/` redirects to `/en`. The foundation check page is `/en/styleguide`. Add `?review=1` to any address to see review mode: every figure or item that still needs checking shows a small "Check" marker beside its source stamp, and a corner badge counts them.

## Structure

| Path | What it is |
|---|---|
| `app/[lang]/` | Every page, once per language (`/en/...`, `/rw/...`). The layout sets `<html lang>` and loads the fonts |
| `app/studio/` | The Sanity Studio, embedded at `/studio` |
| `app/globals.css` | Loads `tokens.css` before Tailwind; the motion values, layout measures and the dark band (`.site-tone-dark`) |
| `app/tokens.css`, `rssb-preset.cjs`, `rssb-preset.d.cts`, `lib/cn.ts`, `AGENTS.md` | Copied by `npx rssb init`. Never edit; refresh with `npx rssb init --force` |
| `components/ui/` | Design-system components, copied with `npx rssb add <id>`. Never edit |
| `components/site/` | The site's own primitives: `Container`, `Section`, `SourceStamp`, `Figure`, review mode |
| `tailwind.config.ts` | The RSSB preset (the only preset) plus the marketing layer from BRIEF §5: `font-serif`, `font-mono`, `text-site-*`, the motion keys. Nowhere else |
| `content/types.ts` | The content model, shared by the seed, the Sanity schemas and the pages |
| `content/seed/` | The content until Sanity is connected |
| `content/ui/` | Interface strings per language |
| `lib/content.ts` | The only way pages get content |
| `lib/i18n.ts` | The language list and helpers |
| `sanity/` | Schemas, client and environment for Sanity |
| `docs/UNBUILT.md` | Linked routes that do not exist yet |
| `TRANSLATION.md` | Which Kinyarwanda text exists and what falls back to English |

## Content

Pages never hold copy or facts. They call the async getters in `lib/content.ts` (`getSiteSettings(lang)`, `getFigures(lang, ids)`, `getSchemes(lang)` ...), which return the content for one language with every `{ en, rw }` text resolved to a string.

- Facts come only from `~/Documents/rssb-web-research/content/topics/**`. Every figure is `{ id, value, label, asAt, source, check }`, where `id` is its row in `fact-sheet.md`. `check: true` marks anything not audited or official, or flagged there for a check; review mode shows it.
- Collections not filled yet (schemes, portals, audiences, services, stories, news, investment, leadership, publications, help topics) are typed and empty, with a TODO naming the task that fills them.

## Languages

`lib/i18n.ts` holds the language list. English is required everywhere; any other language may be missing and then shows the English text. Kinyarwanda is used only where RSSB's own text exists (see `TRANSLATION.md`); never machine-translate.

To add French: add `{ code: "fr", htmlLang: "fr", name: "Français" }` to `languages`, add `content/ui/fr.ts`, and add `fr` text to the seed. The routes, the Sanity text fields and the fallback follow from the list.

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
