# Site build — plan (2026-12-03)

Supersedes `../2026-12-02-phase1-shell-hero/plan.md`.

## Goal

A locally running, reviewable build of the new rssb.rw in `~/Documents/rssb-web`: the shell, the homepage and every P1 page from `~/Documents/rssb-web-research/sitemap/SITEMAP.md`, filled with real content from the content library, to the bar in `docs/BRIEF.md`. The user is away; the orchestrator makes the decisions and reviews each wave. Nothing is pushed or deployed.

## Inputs every worker reads first

1. `~/Documents/rssb-web/docs/BRIEF.md` (direction, type, space, motion, copy rules)
2. `~/Documents/rb-design-system/AGENTS.md` and `DESIGN.md` (design-system rules; `rssb init`, `rssb add`, checks)
3. `~/Documents/rssb-web-research/sitemap/SITEMAP.md` and `sitemap.json` (pages, templates, section anatomy, which content fills each section)
4. `~/Documents/rssb-web-research/content/topics/**` (the only source of facts)
5. `~/Documents/rssb-web-research/reference/PATTERNS.md` (measured layout and motion from the reference sites), when it exists
6. `~/.claude/skills/unslop/SKILL.md` and its `references/signs.md`, `tokens.md` (the craft rules; treat them as acceptance criteria)

## Rules for every task

- One builder at a time. Commit locally at the end of the task (`git add` named paths; never push).
- Never invent facts. Content lives in `content/seed/**` as typed data; pages contain no copy.
- Design-system tokens and components only; the marketing layer in BRIEF §5 is the only extension. A missing component gets an `RSSB-GAP` comment and a line in the report, not a hand-made substitute that breaks the rules.
- Dev server: port 3320 (`npm run dev -- --port 3320`). Stop it before reporting.
- Verify in a real browser at 390, 768, 1024, 1440 and save screenshots to `.claude/orchestration/2026-12-03-site-build/shots/<task>/`.
- Report in the worker format, plus the list of `RSSB-GAP`s and any content you could not place.

## Tasks

### T1 — Scaffold, design-system setup, content layer, languages
Spec: as T1 in `../2026-12-02-phase1-shell-hero/plan.md`, with these changes:
- Marketing type layer exactly as BRIEF §5 (fonts via `next/font/google`: DM Sans 400/500, Newsreader variable with `opsz`, JetBrains Mono 400; `font-serif`, `font-mono`, and the `text-site-*` sizes in `theme.extend`). Container and section utilities as small components (`<Container>`, `<Section tone="light|dark">`), where `tone="dark"` sets `data-theme="dark"` and the indigo gradient token as background.
- Content layer: `lib/content.ts` + `content/seed/` typed data for: site settings (nav from `sitemap.json` with the menu renamed "Portals" and paths `/portals/...`, footer, contacts), figures (`{ value, label, asAt, source, check }` from `topics/fact-sheet.md`), schemes, portals, audiences, services, stories, news, investment, leadership, publications, help topics. In T1 create the types and fill site settings and figures; later tasks fill the rest.
- `<Figure>` component rendering a number with its source stamp (BRIEF signature); `<SourceStamp>`; review mode: with `?review=1` any item with `check: true` shows a small marker and a count in a corner badge.
- Sanity: schemas under `sanity/schemas/` mirroring the types, Studio at `/studio`, used only when `NEXT_PUBLIC_SANITY_PROJECT_ID` is set. If embedding the Studio breaks the build, keep the schemas, drop the route, and report it.
- A catch-all "coming soon" is NOT allowed. Routes that are not built yet simply don't exist; nav links to them are rendered but marked `aria-disabled` and listed in `docs/UNBUILT.md`.
Acceptance: as the old T1, plus: `text-site-*` classes render at the BRIEF sizes at 390 and 1440 on a `/en/styleguide` page that shows type, colours on light and dark, buttons, Figure with stamp, and spacing; the design-system `lint:usage` passes on `app/**` and `components/**`.

### T2 — Shell and homepage
Spec: build the shell (top bar, main nav with mega-menus per `sitemap.json` nav incl. one-line descriptions and the featured dated item, mobile drawer, sign-in menu listing the four portals, search field UI, footer as full sitemap with big serif wordmark) and the homepage (T1 anatomy in SITEMAP.md, in this order):
1. Hero (dark): source-of-truth headline "With you at every stage of life", one-line sub, task search ("What do you need to do today?"), five popular-task chips, pictogram composition on the right.
2. Proof strip: four figures with stamps (assets, members, Mutuelle coverage, years).
3. Audience switch: Individuals / Employers / Health facilities tabs; six top tasks each; portal link.
4. Schemes: six pictogram cards grouped Retirement and savings / Health / Family and work.
5. Lifeline (dark): six life moments on one horizontal line (scrolls sideways on phones), each naming the schemes that apply.
6. Portals: four alternating feature rows, each with a product screen in a frame, 20–30 words, one stamped number, link.
7. Stories: one large story (video poster if a video exists) + two smaller cards.
8. Investment (dark): one large photograph, three stamped figures, six portfolio cards, link.
9. Trust: CEO message (portrait, quote, name), clean audit opinion, link to governance.
10. News: three dated items.
11. Help (dark, runs into the footer): 4044, branches, help centre.
Uses assets from `public/images/**` and `public/screens/**` (from task A1); where an asset is missing use the closest real image and log it in `docs/ASSETS-TODO.md`.
Acceptance: BRIEF §8; hero + nav fit 1440×900 with the proof strip peeking; every section differs in shape from its neighbours; all states (hover, focus-visible, open menus by keyboard, Escape, drawer focus trap); Lighthouse accessibility ≥ 95; the unslop checklist passes; screenshots of every section at 390 and 1440.

### A1 — Assets (runs before T2)
Photos, product screens, video list, logo, test pictogram. See the orchestrator's prompt.

### T3 — Scheme pages
Schemes overview (T16) + six scheme pages (T2 anatomy): hero with pictogram and two actions, by the numbers (stamped), who it's for, what you get, rates table, how to (steps linking to service pages), documents, FAQs (Accordion), proof (story or video), related schemes, help band. Content from `topics/schemes/*.md`.

### T4 — Portal pages
Portals overview (T16) + Imisanzu, Ishema, Kwivuza, EjoHeza (T5 anatomy: promise, product screen, by the numbers, before and after, feature rows with screens, who uses it, videos, sign-in and help) + Phone and USSD. Content from `topics/digital/*.md`.

### T5 — Audiences and services
Three audience hubs (individuals, employers, health facilities; T4), services overview (T16), the single-task service template (T3) and every P1 service page in `sitemap.json`.

### T6 — Impact
Impact overview, investment hub, portfolio (cards, filter by sector), how we invest, key figures (T17, every figure stamped, by year), stories hub + story template with the public stories.

### T7 — About, resources, help
About, leadership and board, governance and trust, history (timeline); news feed + article template with the dated items from `topics/news-timeline.md`; publications and laws libraries (filterable); help centre, contact, search page; careers; privacy.

### T8 — Unslop pass, QA, report
Whole-site audit against `signs.md`; fix; checker run (build, types, lint, link check with no dead internal links, a11y, screenshots of every page at 390 and 1440); `docs/REVIEW.md` for the user: what exists, what to look at first, decisions made, assets and content still needed.

## Waves (strictly one agent at a time)
R1 reference study (running) → T1 → A1 → T2 → review → T3 → T4 → T5 → T6 → T7 → T8.
After each build task the orchestrator looks at the screenshots and either approves or sends back a numbered fix list (max 3 rounds).

## Review log
- **T1 — Approved** (commit 1f3b55a). Build and types pass; type sizes measured at 390 and 1440 match the brief; dark-band contrast 4.8:1 or better. Decisions: load DM Sans 700 for design-system Button labels only; `on-brand` / `on-brand-ghost` Buttons on dark Sections; add `text-site-lead` 18/28; lint findings for the marketing layer (`font-serif`, `text-site-*`, `ease-site`, `duration-site-*`) are accepted. These three code changes go into T2.
- **A1 — Approved** (commit 32b09cb). 143 files, 20 MB, all credited. Orchestrator looked at the hero pictogram, Convention Centre aerial, Ishema and Imisanzu screens, CEO portrait and the pensioner video poster: all usable. Decisions: the Blender pictogram style is accepted for dark surfaces only, so every pictogram sits on an indigo tile; the remaining five scheme pictograms and three audience pictograms are rendered after T2 (task A2) from `rssb-web-research/pictograms/pension/build.py`. Open for the user: real signed-in portal screenshots, consent for people in photos, licences of rssb.rw stock images, leadership name check.
- **T2 — Round 1: sent back** (commit 5099567). Passes: build, types, Lighthouse a11y 100, keyboard behaviours, stamps, real assets, no layout shift. Faults: (A) design-system dark neutrals (blue-grey) on indigo for nav, mega-menu, top bar, sheet, hero input, chips, Sign in and Search buttons: two different darks; (B) timid proof figures, small pictogram tiles, sparse featured story, empty Inyange plate, jargon "Unqualified", cluttered EjoHeza screen; (C) clipped footer wordmark, unbalanced lead, focus rings on indigo. 12-item fix list sent to the same worker.
- **T2 — Round 2: approved** (commit 7f48c30). All 12 fixes verified by the orchestrator in the after-shots: one indigo across shell surfaces (`bg-gradient-guide`), `on-brand` Search, ghost Sign in, hairline chips, proof figures at 40, 96 pictogram tiles, composed story cards, plain-language audit card, single clean portal screens, wordmark fits. Accepted leftovers: three lint findings (two `on-brand-surface` false positives where the gradient class is on an ancestor, one native search input: RSSB-GAP "SearchField on a brand gradient"); interim icon pictograms scaled 3× until A2. Polish items for T8: featured story left column still has a gap between summary and name; "Rwf 3.9 trillion" wraps at 1024 in the proof strip.
- **T3 — Round 1: sent back** (commit 1f9f8c9). Seven pages and 13 reusable sections; build, types, a11y 100, stamps, corrected pension rates all pass. Faults: FeatureRows without an image leave an empty left column; the compare table is clipped at 1440; pension hero photo doesn't show a retiree. Three-item fix list sent to the same worker.
- **T3 — Round 2: approved** (commit 44cd486). Orchestrator checked the r1 shots: text-only feature rows fill both columns, tables wrap and fit from 1024 with a frozen first column on phones, pension and Mutuelle heroes show the person the scheme is for. Sections in `components/site/sections/` are the kit for T4–T7.
- **T4 — Approved, no fix round** (commit 5c67566). Orchestrator checked the Ishema page end to end: promise + large screen, stamped figures, before/after, sticky ScreenShowcase with legible crops, roles. Six new sections added to the kit. Polish for T8: phone-and-USSD page has no product moment (show the codes as large mono "dial" tiles); Kwivuza has only two feature screens (needs real screenshots from RSSB); EjoHeza English h1 uses the Kinyarwanda headline (write an English one, keep the Kinyarwanda for /rw); Ishema registration crop shows unconfirmed sample hours text (re-crop).
- **T5 — Approved, no fix round** (commit 1cb0230). 27 pages: 3 audience hubs, services overview with filter, 17 P1 service pages, 6 life-moment pages. Orchestrator checked employers hub, apply-old-age-pension and retiring: task, place and action above the fold; lifeline hero; no padding of thin pages (five thinnest listed in docs/CONTENT-TODO.md). Link crawl clean. Polish for T8: `/health-facilities` has 6 of 8 tasks unbuilt; sample patient name "Sheldon Cooper" in the Kwivuza screen (crop it out); T4 Ishema dashboard crop still shows a sample due-date banner; life pages reuse a few photos.
- **T6 — Approved, no fix round** (commit dd683be). 15 pages: impact overview, investment hub, portfolio (27 cards), how we invest, key figures, stories hub + 5 stories, 4 reform pages. Orchestrator checked the investment hub and key figures: one main chart with stamped table, ranked returns, single-hue allocation bar, credited photos, every figure stamped. Polish for T8: the two pensioner story pages read alike (shorten to video + facts); portfolio name plates without logos (keep, quiet); commit trailer on dd683be says Opus 5.5 (left as is).
- **T7 — Approved, no fix round** (commit ccd3b4b). About, history, leadership, governance, news (41 entries, 5 articles), publications (42) and laws (27) libraries, help, contact, search (build-time index), careers, privacy, 404, sitemap, robots. 74 built routes per language. Orchestrator checked about, leadership and news. Polish for T8: news articles have no photo and thin onward links; publications rows repeat "File to be supplied by RSSB" (say it once above the list).
- **A2 — Approved** (commit b90d7f9). Eight more pictograms rendered in Blender from one script (`rssb-web-research/pictograms/build_all.py`), all swapped into `lib/pictograms.ts`. Orchestrator checked the contact sheet: one family, all read at 64px. Known limits: thick glass pieces (medical tile, person card, employer wing) render flat white; the cradle is the weakest read; lifeline nodes still use icons.
- **T8 — Approved** (commits bc750b1, 0f03cad). Audit (30 findings: 20 fixed, 1 partly, 4 left with reasons, 5 recorded decisions), nine polish items, QA over 592 page loads clean, Lighthouse a11y 100 on ten pages, mobile performance 80–88 (headline font). Orchestrator ran the site in the preview: home and schemes load with no console errors. Owner's review page published as a private Artifact (source: `~/Documents/rssb-web-research/review/`).

## Status at hand-over (2026-12-03)
74 routes per language built and committed locally on `main` (12 commits, no remote). Next, after the owner's review: real portal screenshots, consented stories and photos, font subsetting for mobile performance, the 34 unbuilt pages, Sanity migration (`docs/CMS.md`), Kinyarwanda copy.

## Unslop full run (2026-12-07, branch `unslop`)
- **Approved by the orchestrator, awaiting the owner** (commits 845d9f7, b4dc9a9, bb8b530; pushed to `origin/unslop`, preview https://rssb-web-git-unslop-aristote-codes-projects.vercel.app, not merged). Audit: docs/AUDIT-UNSLOP.md (21 findings + 10 found during the pass). One solid indigo (#1c1364, `bg-site-dark`), no gradients, no scroll reveal, mono only for stamps and codes, pills and decorative icons removed, lists as ruled rows, pictograms in four places only, 17 headings/placeholders rewritten. QA: 592 loads clean, keyboard 17/17, a11y 96–97 (the faint footer wordmark now fails contrast). Carry into the beautify phase: empty band in the homepage hero between the links and the notice; scheme rows misaligned across columns when a title wraps; footer wordmark; weakest pages /services, /news, /impact/key-figures.
