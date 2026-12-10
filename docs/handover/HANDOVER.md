# Handover: the new rssb.rw

Read this first if you are picking this project up, whether you are a person or Claude. It says what the project is, where it stands on 4 Dec 2026, what was decided, and where everything lives. The full record of what the owner asked for and what Claude answered is in [CONVERSATION.md](CONVERSATION.md).

## What this is

A ground-up rebuild of the public website of the Rwanda Social Security Board (rssb.rw). The old site is a Webflow site that says little about what RSSB does, is broken on phones and has dead links. The owner, Aristote (RSSB digital team), wants one site that tells everything RSSB does, each thing on its own page and in context, presented the way Framer presents its features, customers and teams. RSSB is an institution, not a software product: borrow Framer's presentation, never its tone.

## Where it stands

| | |
|---|---|
| Live (public link, not indexed) | https://rssb-web.vercel.app |
| Code | https://github.com/Aristote-code/rssb-web (private). Every push to `main` deploys to production on Vercel |
| Built | 74 pages in English (`/en`) and the same in Kinyarwanda (`/rw`, English where no Kinyarwanda text exists) |
| Not built | 34 linked pages, listed in [`../UNBUILT.md`](../UNBUILT.md) |
| Waiting on | The owner's review of the first build. Nothing after the first build has been reviewed by a person |

It is a first build. Three things lower its quality most: product screens are design-system examples with made-up data (Kwivuza has no real screen); few real people (two pensioner videos, stand-in photos without consent from the people shown); and a slow first paint on phones because of the headline font.

## How the work was done

1. **Content first** (2 Dec). Everything RSSB does was collected from RSSB's Notion, rssb.rw, the four portals, official documents and laws, press and social media, then checked and corrected. Every fact keeps its source and date. Conflicts between sources and corrections were logged.
2. **Sitemap.** The content was mapped onto 112 proposed pages built from 17 templates, modelled on Framer, Harvey, Legora, Mistral and Wabi.
3. **Build** (3 Dec, overnight, the owner asleep and Claude making the decisions). An orchestrator wrote a brief and a plan, ran one builder at a time, reviewed screenshots of each wave and sent work back until it met the bar.
4. **Push and deploy** (4 Dec).

## Standing instructions from the owner

- Act as a senior brand strategist and senior product, UI/UX and web designer. Make decisions; don't ask a string of questions. The bar is "best of the best".
- Framer is the model for how things are presented. Also on the inspiration list: Harvey, Legora, Mistral, Wabi, Rox, and a 3D pictogram reference.
- To take anything from another website, use the `extract-site` tool (github.com/stephenhungg/extract-site).
- Apply the `unslop` rules to everything: no odd colours, no sloppy spacing.
- Use Mobbin and awwwards.com for references.
- Tell the story well. Use images (a wrong image is fine; it will be swapped) and place RSSB's videos where they help.
- Go step by step. It is a long project; don't rush.
- Never invent a fact, number, quote or name. Never machine-translate Kinyarwanda.

## Decisions already made

The full list with reasons is in [`../BRIEF.md`](../BRIEF.md) §3 and the review log at the end of `.claude/orchestration/2026-12-03-site-build/plan.md`. The main ones:

- **Story:** "With you at every stage of life". A lifeline from first job to retirement ties the homepage and the six life-moment pages together.
- **Signature:** every number shows its date and source in small type under it.
- **Look:** dark indigo hero, menus and footer; light sections between; one accent colour; one family, Selawik (the licensed twin of Segoe UI, as on RSSB's Ishema portal), Semibold headlines (since 7 Dec 2026; before that Newsreader and DM Sans).
- **Menu:** Schemes · Services · Portals · Impact · Resources · About. "Portals" means Imisanzu, Ishema, Kwivuza and EjoHeza.
- **Mega-menu panels** follow framer.com (owner, 8 Dec 2026); the bar stays Harvey's.
- **Page structure** follows framer.com (8 Dec 2026, [`../FRAMER-STUDY.md`](../FRAMER-STUDY.md)): block kit in `components/site/blocks/`, homepage below the hero rebuilt as its §6 (branch `feat/framer-direction`); sections 120 apart, two-line titles.
- **Design language** (8 Dec 2026, after the owner rejected the hairline-frame homepage as mediocre): [`../BRIEF.md` › Design language, 8 Dec 2026](../BRIEF.md#design-language-8-dec-2026). Every card is a picture, ink or tint and is one link; no drawn outlines below the hero; one quiet action per section; numbers on photographs; portal screens as cropped vignettes on the one dark stage; card radius 24. The homepage below the hero was rebuilt in it (branch `feat/framer-direction`, not yet seen by the owner). Other pages still use the older framed look.
- **Inner pages in the 8 Dec language** (8 Dec 2026, rollout A, branch `feat/framer-direction`, not yet seen by the owner): every page's furniture (stage hero with breadcrumb and at most one white and one quiet button, tint notice bar, section header, quiet stamp, help band of three soft cards, footer with one 8% rule) and all 43 section components now use the homepage's surfaces: tint rows and cells, ink number cards, striped borderless tables, FAQ as tint cells, quiet-chip filters, picture doors, the featured-story object. The schemes overview and the six scheme pages were composed to the bar. The other areas (services, portals, life, impact, stories, news, about, careers, contact, help, publications, privacy, search) inherit the new library but still need a page-by-page composition pass. Rules in [`../BRIEF.md` › Design language, 8 Dec 2026](../BRIEF.md#design-language-8-dec-2026) ("Inner pages").
- **Stack:** Next.js (App Router), Tailwind CSS 3.4 on the RSSB design system, typed content files shaped for Sanity (the CMS is only partly wired: see [`../CMS.md`](../CMS.md)).
- **Scope at launch:** 17 single-task service pages; portfolio companies as cards, not pages; trust and governance under About; diaspora, French, tenders and terms later.
- **Services, portals, life moments and audience hubs to the 8 Dec bar** (8 Dec 2026, rollout B, branch `feat/framer-direction`, not yet seen by the owner): product screens in every well are clipped by the well with no fade (a white screen faded on navy turned into a grey band; `ScreenWell`, also used by `PageHero` and the service hero); dated milestones as cells (`MilestoneLine variant="cells"`: soft cards on the stage, tint cells on white); portal cards and the hub portal block are one link each with a "Sign in →" text link, no buttons; the services index puts each audience's name above its grid with its quiet button, live tasks first and the rest in one quieter "Not yet online here" block (`TaskList pendingLabel`), odd last cells span the row (`site-fill-row`); phone codes as one ink object (`SupportLines variant="board"`) and as large ink cards on the phone page (`DialTiles`); contacts as ink cards (`variant="cards"`); before/after as one tint-and-ink object (`BeforeAfter layout="pair"`); portal features as a two-column grid of ink cards (the soft RSSB promotional mock-ups are left out of feature cards); rights and duties as one tint-and-ink object; life-moment stories on white and the stage before/after as picture doors. The rest (impact, stories, news, about, careers, contact, help, publications, privacy, search) still needs its composition pass.
- **Storytelling pages to the 8 Dec bar** (8 Dec 2026, rollout C, branch `feat/framer-direction`, not yet seen by the owner): Impact, Investment (with portfolio and how we invest), key figures, the four project pages, stories (index and five story pages), news (index and five articles), About, history, leadership and governance rebuilt section by section from the Framer library (`.claude/orchestration/2026-12-08-framer-revamp/section-map.md`). Every hero is the stage; story and article heads are Framer's S07 (centred 648 column, title, one line, "date · source", film or photo 896 wide off the foot). New shared pieces: `BigFigure` (S57/S23 number on a photo or ink), `RiseIn` (the one entrance: cards fade and rise 16 once, 400ms, 60ms apart, only below the fold, none under reduced motion; this overrides BRIEF §5 "no scroll entrances" on the section map's instruction), `PlaceTiles` (S11: a photo tile only for a place with its own photo, tint cells with the headline number for the rest, so no stock photo stands in for a named project), `LogoWall` (S17), `PageHero` `layout="story"`/`meta`/`visual`/`titleMark`, `SeriesChart table="stamp"` (on the investment page the chart keeps its own "View as table" and a quiet line of years and sources; the full stamped tables stay on key figures), `StoryList variant="cards"`, and `Timeline` rebuilt as S33 (giant sticky years, no line). News: the newest article leads (photo or key number) with four beside it, rows below, "Show older updates" a quiet button. Photo leads per figure live in the seeds (`outcomes.photos`, `numbers.photos`, `FigureGroup.leads`, `mission.photos`); all are existing credited or RSSB images.
- **Whole site in the 8 Dec language** (8 Dec 2026, rollout D, branch `feat/framer-direction`, not yet seen by the owner): help (S55 topic cells that open one group's questions in two columns of tint cells; the two free lines as ink number cards; audience picture doors), contact (the numbers on the stage, S51 ways to write, the head office on ink, complaints and social channels as tint cells), careers (the staff collage off the stage, perks beside a photo), publications (S53 ink feature with the audit opinion and a side list by kind; S54 library rows), laws (S54 rows with scheme chips), privacy (S43 column with a sticky contents list), search (S54 rows with kind chips; start and empty states as a tint panel of popular chips), image credits (S42 tint rows with radius-8 thumbnails) and the not-found page (S50, full first screen) were rebuilt; no page has a light hero any more. Internal working-note sources ("Notion (confirm still current)" on the benefits and investments emails) are hidden publicly and kept in review mode. Rules added in [`../BRIEF.md`](../BRIEF.md#design-language-8-dec-2026) ("Reference pages"). Still open: the footer help band's soft cards keep the 8% ring (BRIEF rule 1 allows it on the stage); duplicate rows on image credits where one photo has two files; the careers perks photo also appears on About; the styleguide is left as an internal, unindexed page in the old look; the owner has not seen any of rollouts A–D.
- **Schemes, services, portals, life moments and hubs rebuilt from the Framer library** (8 Dec 2026, rollout E, branch `feat/framer-direction`, not yet seen by the owner): the pages rollout B had composed from written rules were rebuilt section by section from the section map. Scheme pages: numbers as S57 big cards stepping down, half on photographs (`numbers.photos` in the scheme seed, existing credited images); who it covers as S27 paragraph cells; the benefits as the S19 feature stack (new `FeatureStack` + `FeatureStackNav`: a photo or diagram well per benefit, up to three rules under the words, one "… →" link, a sticky list at the right from 1024, tint cards out of focus dim to 50% under no-preference motion); rates as the S38 comparison table with a sticky header beside the S58 chart card (`RatesTable variant="comparison"`, `Bars variant="tracks"`); the how-to as S18 (new `StepsCanvas`: one portal screen or photo over the step cells; `howTo.visual` in the seed); answers open as S39 (`Faq open`: the first six open, the rest stay an accordion). Schemes overview: the six schemes as S21 cards with the pictogram large in a white well; moments as the S26 strip. Services index and hubs: tasks as the S26 compact list with one line icon each (`TaskList variant="compact"`, icons in `lib/task-icons.ts`, presentation only); tasks without a page follow as a plain list, not cells. Service pages: one way of doing it is S18 (`StepsCanvas`); answers open; every band on white. Portal pages: features as the S19 stack on ink cards with the screen clipped by the well (Framer's fade was tried again and still turns a white screen into a grey band, so it stays out; ink cards never dim, a dimmed navy card on white reads grey); answers open. Portals overview: what changed (S57) before the timeline (S33), answers open. Life moments: what RSSB does as S21 cards (the figure large in an ink well, the caption under it); steps as S18 without a visual; good to know as S27. Hubs: S14 outcome cells under the hero (each scheme's own outcome line, the cell the link), the scheme rows now say who each scheme covers, every band on white except the proof on the stage. `RiseIn` on every page in scope. Stand-in photos on benefit rows (a nurse vaccinating for invalidity, tea pickers for survivors, a family planting for EjoHeza family savings, a pharmacist for digital prescriptions, a surgical team for the 2026 Mutuelle additions, a nurse for permanent work injury) are existing credited images of the right subject; none names a person. Not yet to the bar: life-moment steps have no visual; portal films are still the rollout B picture cards (S41's fading covers not built); the hub outcome cells repeat each scheme's outcome rather than a measured result; the services index has no photo or screen in its first two screens.
- **Each scheme told as its own story** (8–9 Dec 2026, rollout F, branch `feat/framer-direction`). The owner said the sections and pages were repetitive and asked for Framer's variety, sections that tell a story, and gradients and pictograms "in the right place at the right time".
  - **Gradients** live only inside visuals: glows under 3D objects, grain colour fields in ink cards, fading numerals, and glowing lines and bars. They never go on surfaces or buttons, and at most two show per viewport. Rules are in [`../BRIEF.md`](../BRIEF.md) ("Storytelling, gradients and pictograms").
  - **Mechanism:** `SchemePage.story` is a union keyed by `kind`. Each scheme has its own composition in `components/site/schemes/<slug>-story.tsx`, built from shared, content-agnostic pieces in `components/site/story/`.
  - **Rule:** sibling pages share pieces, never their running order or their key device.
  - **Key devices:**
    - schemes overview: 3D hero cluster, life journey path, bento of headline numerals;
    - pension: sticky chapter stage with evidence, growing tiers, "1962 / 43 → almost 70" band with rate bars;
    - RAMA: a bill that splits 85/15, and 1,152 dots for partner facilities;
    - Mutuelle: household tokens, a premium staircase (horizontal bars on phones), and the 7% → 88.3% coverage line with the ISSA quote;
    - maternity: a 14-week track with the special cases, and 63 → 30 days;
    - occupational hazards: a scroll-filled incident timeline, an incapacity scale and the survivors' family map;
    - EjoHeza: a phone typing *506# in the hero, a savings area curve, and a goal picker (S31).
  - **Photos removed:** every number-card and benefit-stack photo that did not tell its section's story.
  - **Specs:** `.claude/orchestration/2026-12-08-storytelling/` (`spec-schemes-showcase.md`, `spec-scheme-stories.md`).
  - **Open:**
    - The Mutuelle hero (`rssb-family-planting.webp`) may be a stock photo; confirm RSSB's right to use it.
    - New strings are English only on `/rw`.
    - Stamps on white measure about 4.2:1.
- **Pictograms:** sixteen frosted-glass and indigo objects rendered in Blender (`research/pictograms/build_all.py`). The nine scheme and audience objects, plus salary, calendar, family, shield, briefcase, house and book (8–9 Dec 2026), are used at story moments. They stand bare with a glow on every surface, never on a tile.
- **Left off on purpose:** targets shown as results, unsourced claims, stale job adverts, unconfirmed branch addresses, member stories without consent.

## Where everything lives

In this repository:

| Path | What it is |
|---|---|
| `docs/BRIEF.md` | The design direction. Binding for anyone building |
| `docs/REVIEW.md` | How to run and review the build; what is real and what is a stand-in |
| `docs/UNBUILT.md`, `docs/CONTENT-TODO.md`, `docs/ASSETS-TODO.md` | What is not built, and what RSSB teams must supply |
| `docs/AUDIT-T8.md`, `docs/CMS.md`, `docs/ASSETS.md`, `docs/VIDEOS.md` | The final audit, the CMS state, the asset map, the video list |
| `.claude/orchestration/2026-12-03-site-build/plan.md` | The build plan and the review log of every wave |
| `content/seed/**` | All site content, typed. Pages hold no copy |
| `components/site/sections/**` | The kit of reusable page sections, shown at `/en/styleguide` |
| `README.md` | Structure, content model, how to add a page, a figure or a language |
| `research/` | The content library (**the source of every fact on the site**), the proposed sitemap, the pattern book and the pictogram scripts. Start with `research/README.md` |

Outside this repository:

| Where | What it is |
|---|---|
| Notion, workspace `rssb-digital`, page "RSSB Website Redesign" | The owner's brief and inspiration list, the **RSSB content library** (one page per topic, open questions by team, conflicts, corrections) and the **Proposed sitemap** |
| https://claude.ai/artifact/KXTEDxuCfWveeoWXwSiUfX | The owner's review page for the first build (private to the owner) |
| https://claude.ai/artifact/TJPG13L5JPGVE4DQfySvCg | The interactive sitemap (private to the owner) |
| The owner's Mac, `~/Documents/rssb-web-research/` | The working folder the research was done in. Its content, sitemap, pattern book and pictogram scripts are now in `research/` in this repository. Only the extracted reference sites (about 685 MB), the Blender scene files and the screenshots remain there alone |
| The owner's Mac, `~/Documents/rb-design-system/` and github.com/Aristote-code/rssb-design-system | The RSSB design system this site is built on |

## Run it

```sh
npm install
npm run dev -- --port 3320
```

Open http://localhost:3320/en. Add `?review=1` to any address to see which facts RSSB still has to confirm (412 across 60 pages).

## What comes next

Nothing is decided beyond the owner's review. The likely next steps, in order of how much they lift the site:

1. Real signed-in screenshots of the four portals.
2. Consent for member stories, and RSSB's own photographs.
3. Trim the headline font to fix the slow first paint on phones.
4. Answers from RSSB teams to the open questions (`docs/CONTENT-TODO.md`; the full list by team is in `research/content/OPEN-QUESTIONS.md` and in Notion).
5. The 34 unbuilt pages.
6. Finish the Sanity CMS wiring and move content into it.
7. Professional Kinyarwanda copy.

## Things that will trip you up

- The design system's dark theme is blue-grey and clashes with the indigo brand. Dark bands use the one solid indigo `bg-site-dark` (no gradient since the 7 Dec unslop pass), `on-brand` buttons and no neutral fills. The design-system lint still flags `on-brand` Buttons off a `bg-gradient-*` surface (an RSSB-GAP).
- The design-system checker is not a dependency (hosted builds can't reach it). See "Design-system checker" in the README.
- The Notion API integration called "Antigravity" cannot see the `rssb-digital` workspace; use a Notion connector signed in as the owner.
- The link is public to anyone who has it, and the build still carries unverified facts, sample screens and stand-in photos. Be careful who it is sent to.
