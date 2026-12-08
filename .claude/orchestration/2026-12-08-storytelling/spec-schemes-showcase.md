# Spec: schemes showcase, storytelling with gradients and pictograms

Branch `feat/framer-direction` in `/Users/ariga/Documents/rssb-web`. Commit on that branch when done. **Never push.**

## Why

The owner (8 Dec 2026, late) said the site is good, but the pages and sections are repetitive. Every scheme page uses the same template: a heading on the left, then grey cells or cards. What he likes in Framer:
- **Variety.** Each page approaches its subject differently.
- **Sections that tell a story** and slide into each other.
- **Gradients and pictograms used in the right place at the right time.**

He asked us to explain the schemes properly (what they are and how they help), to remove or replace any picture that does not earn its place, and to "make something beautiful". This spec is the showcase: the **schemes overview** and the **pension page**. The other five scheme pages stay on the current template for now and must render exactly as before. Once the owner has seen this, each of them gets its own story.

## Read first

1. `CLAUDE.md`, `docs/BRIEF.md` (especially "Design language, 8 Dec 2026") and `AGENTS.md`.
2. Framer reference: `~/Documents/rssb-web-research/reference/framer/2026-12-08/`.
   - `LANGUAGE.md` (measured rules).
   - `SECTION-LIBRARY.md`, plus the crops in `library/`. **Open every crop named below before building its section.**
   - The full-page captures for the gradient and pictogram moments:
     - `extract/startups/screenshots/desktop-full.png`: glass icons in the hero; pictogram cells.
     - `extract/stack-score/screenshots/desktop-full.png`: glass crystals growing per tier; the facts bar; the closing band with floating objects.
     - `extract/switch/screenshots/desktop-full.png`: the glowing hero card; "50K credits" fading into a glow; pictogram cells.
     - `extract/state-of-sites-2026/screenshots/desktop-full.png`: grainy colour-field number cards.
     - `extract/convert/screenshots/desktop-full.png`: small line pictograms above titles.
3. The pages as they are now (dev server already running on http://localhost:3320): `/en/schemes`, `/en/schemes/pension`. Before/after shots of the current state are in `/private/tmp/claude-501/s/427275932207/scratchpad/now/`.

## Hard rules

- **Facts.** Every fact, number and name comes from the content library (`research/content/topics/schemes/*.md`) or is already in `content/seed/*`.
  - Put the copy below into the seed (`content/seed/schemes.ts`), typed in `content/types.ts`. No page or component may hard-code words.
  - Every figure carries its date and source stamp, as now.
  - The copy in this spec is checked against the library. Use it word for word. If you need a word that is not here, take it from the library file, never from memory.
- **Kinyarwanda.** English only (`{ en }`) for new strings; the resolver falls back. Never machine-translate.
- **Off limits:**
  - Do not edit `components/ui/*`.
  - Do not push.
  - Do not start a second dev server: use the one on port 3320. A headed Chromium is running a Framer capture queue in the background; leave it alone.
  - Do not start other agents.
- **The other five scheme pages are unchanged** (pixel check at 1440 before/after, see Acceptance).

## Design system additions (shared, used by both pages)

Framer's rule, measured: the **surfaces stay flat**, and **the gradients live inside the visuals**. That means glows behind glass objects, colour fields inside number cards, and numerals that fade. Translate it the same way:
- No section band, page background or button gets a gradient.
- A gradient appears only inside an ink card, inside a numeral, behind a pictogram, or as a drawn line.
- At most two gradient devices visible in one viewport.

Add a block "Storytelling (8 Dec 2026)" in `app/globals.css` with tokens and utilities. Use what exists first: `--site-ishema-navy` #051322, `--site-ishema-purple` #2c2551, the indigo of the pictograms #4023ff / #3520ee, pale #a59cee, the pictogram glow #7fc4ff, and the hero gold #f8c06b (already a documented exception in `globals.css`).

1. **Glow under a pictogram** (`.site-glow`, Framer startups hero, stack-score tiers).
   - A radial gradient pseudo-element behind and slightly below the object: indigo core fading to transparent, with a faint cyan rim.
   - Strength set by a custom property, so tiers can grow it.
   - On white it reads as a soft indigo light pool, not a grey shadow.
2. **Colour field with grain** (`.site-field` + modifiers `-indigo`, `-violet`, `-cyan`, `-gold`). Framer N05 / S57 report cards (`library/N05-report-big-numbers-1440.jpg`, `library/S57-big-number-cards-1440.jpg`).
   - Inside an ink card (#051322), one or two soft radial colour blooms bleed in from an edge or corner.
   - A film-grain overlay on top: inline SVG `feTurbulence` as a data URI, low opacity, `mix-blend-mode: soft-light` or `overlay`.
   - The bloom never sits behind the text block. Text stays on near-solid ink and keeps 7:1.
3. **Numeral** (`.site-numeral` + `-on-ink`, `-on-white`). Framer N02 "99.99% uptime", switch "50K credits".
   - Large figures set with `background-clip: text`.
   - On ink: white to about 35% white, top to bottom.
   - On white: Ishema navy to indigo #4023ff, with the lowest third reaching the pale violet.
   - Use the site's display face, weight 600, tight tracking (about −0.04em). Sizes 72 / 96 / 128 / 160 at 1440 by role, scaled down on phones.
   - The accessible text is the plain figure (`aria-label` or an sr-only copy). Never colour a numeral flat indigo or blue.
4. **Glowing line** (journey path and rate bars): SVG strokes and bar fills with a linear gradient, indigo → violet → cyan, with gold reserved for the single "now" or "next" marker.
5. **Pictograms, two kinds** (this replaces BRIEF §7 "four places only"; I will update the BRIEF myself):
   - **3D pictograms** (the Blender glass-and-indigo objects in `public/pictograms/`) appear at story moments: heroes, chapter visuals, tiers, journey stops. They stand bare with `.site-glow`, never on a tile.
   - **Five new objects are rendered:** `salary.webp`, `calendar.webp`, `family.webp`, `shield.webp`, `briefcase.webp` (800×800). Add them to `PictogramName` (`content/types.ts`) and `lib/pictograms.ts`.
   - **Small line pictograms** (design-system line icons, 20px, `text-secondary`, as Framer's convert and startups cells) sit above the title in rule or benefit cells. Map them in a `lib/` file as presentation, like `lib/task-icons.ts`.
6. **Motion** (Framer: spring rise 400ms; "sections slide into each other").
   - Use `--site-ease-rise` and the existing `RiseIn`.
   - New motion is listed per section below. All of it is off under `prefers-reduced-motion`: everything visible and still.

Put new pieces in `components/site/story/` (for example `numeral.tsx`, `glow-pictogram.tsx`, `field-card.tsx`, `chapters.tsx`, `journey.tsx`, `tiers.tsx`, `rate-climb.tsx`, `phone-dial.tsx`). Keep them content-agnostic so the other scheme pages can use them next.

## Page 1: `/[lang]/schemes` (overview)

New order. Every section names its Framer source; open the crop.

1. **Hero on the stage, with the six pictograms as a 3D cluster.** Framer S65 (`library/S65-hero-3d-icons-1440.jpg`; `extract/startups` hero).
   - Keep the H1, lead and breadcrumb.
   - Replace the row of small pictograms under the lead with the six scheme objects floating at the right half of the hero, in a loose cluster of mixed sizes (roughly 200 / 160 / 140 / 120px). Each has its own `.site-glow`.
   - Text stays on the left half at 1440. Below 1024 the cluster becomes one row of six under the lead (64px).
   - Entrance: the objects rise in with 60ms stagger. No looping motion.
2. **Notice bar**: keep it as it is.
3. **NEW "Where the schemes meet your life": a journey on white.** Framer S33 giant-number timeline (`library/S33-giant-number-timeline-1440.jpg`) crossed with S65's glass objects, drawn as a path.
   - H2 "Where the schemes meet your life". Lead "Six moments, and the schemes that help in each".
   - **Desktop.** A single SVG path with a gentle wave runs across the full 1200 width. Its stroke is the glowing-line gradient, 2px, with a soft blurred copy under it.
   - Six stops sit on the path. At each stop:
     - a 3D pictogram, 120px, with a glow;
     - the moment name in 18px, as "Name →";
     - one 15px line at 60% listing the schemes that apply.
   - The stops, in this order, with their pictograms:
     - Starting work: `briefcase`
     - Having a baby: `maternity-leave`
     - Hurt at work: `occupational-hazards`
     - Saving on your own: `ejoheza`
     - Retiring: `pension`
     - Losing a loved one: `family`
   - Take names, links and scheme lists from `getLifeMoments` via `overview.guide.moments` (as the current moments strip does).
   - Map each moment to its pictogram in a `lib/` presentation map. Each stop is a link to its life page; the whole stop is the hit area.
   - Motion: the path draws itself (stroke-dashoffset, about 1.4s) when the section enters, and the stops rise in with 80ms stagger after the line passes them.
   - **Phones.** The path turns vertical down the left (a gradient line), with the stops as rows: pictogram 72px, name, line.
   - The old moments strip is removed from the page (the journey replaces it).
4. **The six schemes: a bento of numerals on ink.** Framer N02 big-number cell + S22 ruled bento + S57 fields (`library/N02-uptime-cell-1440.jpg`, `library/S22-ruled-bento-1440.jpg`, `library/S57-big-number-cards-1440.jpg`).
   - H2 "The six schemes". Lead "What each one gives you, at a glance".
   - **Layout at 1440** (8px page-white gaps, r24 outer corners, cells clipped as one object):
     - Row 1: Pension, 2/3 wide; RAMA, 1/3.
     - Row 2: Mutuelle, Maternity leave, Occupational hazards, 1/3 each.
     - Row 3: EjoHeza, full width.
   - **Each cell:**
     - an ink card with one `.site-field` bloom (vary the hue: pension indigo, RAMA cyan, Mutuelle violet, maternity gold, OH indigo, EjoHeza violet + cyan);
     - the scheme's 3D pictogram 72px top-right with a small glow;
     - the headline numeral large (`.site-numeral-on-ink`), with its label under it in 18px at 70% white;
     - the caption bottom-left: scheme name "Name →" 18px white plus a quiet stamp line;
     - the whole cell is the link to the scheme page; hover follows the existing ink-card hover.
   - **The headline per scheme.** Add `headline: { value, label, stamp }` to each scheme in the seed:
     - Pension: **60** · "the age your monthly pension starts" · stamp of the pension rules (Imisanzu).
     - Medical scheme (RAMA): **85%** · "of your care and medicines, paid by RSSB" · Law 24/2001 stamp (`ramaLaw`).
     - Mutuelle de Santé: **Rwf 200** · "a visit at a public health centre" · rssb.rw stamp.
     - Maternity leave: **14 weeks** · "of leave on full salary" · `maternityLaw`.
     - Occupational hazards: **2%** · "of salary, paid by your employer only" · rssb.rw stamp.
     - EjoHeza: **\*506#** · "save any amount, any time, by phone" · ejoheza.rssb.rw stamp.
   - **The EjoHeza cell** (full width) carries a product vignette on its right half: a phone screen built in the DOM, the Framer way (`library/UI04-terminal-window-fade-1440.jpg` for the offset-and-bleed crop).
     - It shows only a dial screen with "*506#" typed and a call button. Invent no menu text.
     - It is offset into the card and cut off by the card's bottom edge.
   - **Phones:** one column; the numeral at 72.
   - The current `SchemeCards` S21 cards are replaced on this page. Keep the component, because the homepage may use it; check with grep.
5. **Side by side**: keep the comparison table as it is (S38).
6. **"Not sure which applies to you?"**: keep the three picture doors. Remove the "Or start from a moment in life" strip (now the journey).

## Page 2: `/[lang]/schemes/pension`, the pension as a story

**Mechanism.**
- Add an optional `story` object to `SchemePage` in `content/types.ts`. Fill it only for pension in the seed.
- In `app/[lang]/schemes/[slug]/page.tsx`: if `page.story` exists, render a new composition `components/site/schemes/pension-story.tsx`, otherwise the current template untouched.
- Reuse the existing seed data (rates, figures, how-to, proof, FAQ, documents, related) wherever the section is the same.

**Pictures.** The four photo wells of the old benefit stack (men at a board game, a nurse vaccinating, tea pickers, the moto rider) and the two photos in the number cards **go**: they do not tell the pension story. Keep:
- the hero portrait;
- the moto-taxi photo, moved to the voluntary section, where it belongs;
- the film poster.

Order:

1. **Hero**: as now (stage, pictogram, H1, lead, white button "Check my contributions", quiet "How to apply", portrait hanging off the foot). The notice bar stays under it.
2. **NEW "How your pension builds up": chapters with a sticky stage.** Framer S20 sticky chapter stack and S19 feature stack with side panel (`library/S20-sticky-chapter-stack-1440.jpg`, `library/S19-feature-stack-side-chat-1440.jpg`).
   - H2 "How your pension builds up". Lead "From your first payslip to the family you leave behind".
   - **At 1024 and up:** two columns.
     - **Left (5/12): a sticky ink stage**, about 560px tall, r24, `top` under the header. In it:
       - the chapter's 3D pictogram, about 240px, with a strong glow;
       - the chapter's numeral (`.site-numeral-on-ink`, 128px) with a short label;
       - a small "1 / 6" progress line in 13px at 50%.
       - One `.site-field` indigo bloom from the top-left gives the card the Framer S20 "glossy purple" feel. Keep it subtle.
     - **Right (7/12): six chapters.** Each is at least 60vh, holding:
       - title in 24px;
       - body in 18px at 60%;
       - a quiet stamp line.
     - The chapter nearest the viewport centre is active (IntersectionObserver): active text at full opacity, the others at 35% (Framer uses 0.2 on black, too faint on white).
     - The stage swaps to the active chapter: old content fades out, new one rises 8px and scales .96→1 in 400ms with `--site-ease-rise`.
     - The stage is `aria-hidden`; each chapter repeats its numeral as text for screen readers.
   - **Phones:** no sticky. Each chapter shows its pictogram (120px, glow) and numeral above its title, on a small ink panel.
   - The chapters (copy checked against `research/content/topics/schemes/pension.md`; sources in brackets go in the stamp):

     | # | Pictogram | Numeral + label | Title | Body |
     |---|---|---|---|---|
     | 1 | `salary` | **12%** · "of your gross salary" | It starts with your first payslip | Every salaried worker in Rwanda is a member, public or private, whatever their nationality. Each month 12% of your gross salary goes to your pension: 6% from you, 6% from your employer. From 1 January 2027 it is 14%. [In force, Dec 2026 · Presidential Order 086/01] |
     | 2 | `individuals` | **1** · "RSSB number for life" | It follows you from job to job | Your contributions stay under one RSSB number when you change jobs. If you have more than one number, merge them with the claim button in Imisanzu. [rssb.rw] |
     | 3 | `calendar` | **15 years** · "of contributions" | Fifteen years make it a pension for life | Once you have contributed for 15 years, your savings become a monthly pension for life. With fewer years, you get your contributions back as one payment. [Imisanzu] |
     | 4 | `pension` | **60** · "the age it starts" | From 60, it pays every month | Your pension is paid on the first day of every month. Apply within 6 months of becoming eligible and it is paid from that month; apply later and it starts the month after you apply. [Imisanzu] |
     | 5 | `shield` | **Before 60** · "if illness stops you working" | If illness or disability stops you working | If an illness or disability that is not caused by your work stops you working, you get an invalidity pension based on the years you contributed. You need a certificate from a legal medical commission. [Imisanzu] |
     | 6 | `family` | **3** · "kinds of family member protected" | And it protects the family you leave | If a member dies, the pension passes to their husband or wife, for life or until they remarry; to their children until adulthood, up to 25 if still in school and longer if disabled; and to dependent parents when there is no spouse or child. The claim can start in Imisanzu without signing in. [Imisanzu] |

3. **"How much you get": tiers.** Framer stack-score "How your score is calculated" (`extract/stack-score` full capture, the row of five crystals growing over the table).
   - H2 "How much you get". Lead "30% of your average gross salary over your last 5 years, not counting transport allowance, for 15 years of contributions. Each extra year adds 2%."
   - **Four ink cells in a row:** 15 years → **30%**, 20 years → **40%**, 25 years → **50%**, 30 years → **60%**.
     - In each, the `pension` pictogram grows from about 96px to 180px across the four, and its glow strengthens with it.
     - The percentage is a `.site-numeral-on-ink` at 96px; "15 years" is the label above it in 15px at 60%.
     - Under the row, one quiet line: "Worked out from the rule: 30% at 15 years, plus 2% for each extra year. Imisanzu." (`check: false`)
   - **Then, on white, one wide tint cell** with the minimum pension from the existing figure (about Rwf 33,000 a month, 2026, up from Rwf 13,000 in 2018). Use the figure record already in the seed, with its stamp. Show the numeral `.site-numeral-on-white`.
   - **Then "Once you retire" as three tint cells** with small line pictograms above the titles, Framer convert cells (`extract/convert` "More ways to convert"). Copy from pension.md:
     - "Keep RAMA" · "Monthly pensioners can keep their RAMA medical cover, and their dependants', for 7.5% of the pension."
     - "Send a life certificate every year" · "Pensioners, and children over 18 still in school, send a certificate of being alive each year. It comes from Irembo."
     - "Going back to work" · "Your monthly pension stops and is worked out again when you retire again. A lump sum already received is repaid first."
   - Motion: the tier pictograms rise in with 80ms stagger and their glows fade up after them.
4. **"Why the rate is rising": the one dark band on the page.** Framer S59 giant quote on the stage + S58 survey chart (`library/S59-giant-quote-1440.jpg`, `library/S58-survey-chart-1440.jpg`).
   - A full-bleed stage band (`site-stage`). Not adjacent to the hero: section 2 and 3 sit between them.
   - **Left: the statement**, in two giant lines:
     - "Not reviewed since **1962**";
     - "Life expectancy **43 → almost 70**".
     - The figures are `.site-numeral-on-ink`, 128px or more.
     - Under them in 18px at 60%: "The rate had not been reviewed since 1962, while life expectancy rose from 43 years then to almost 70 years now. It now rises step by step to 2030." [Pension reform FAQs, 2024]
   - **Right: the climb.** Five bars for 2025–26 12%, 2027 14%, 2028 16%, 2029 18%, 2030 20% (existing `page.contributions` / trend data).
     - The fills use the glowing-line gradient; the bar "in force" carries a gold marker.
     - Values sit on top in 40px numerals, Framer N07 (`library/N07-survey-bars-1440.jpg`).
     - The bars grow from 0 on enter: 600ms, 60ms stagger.
5. **"What you and your employer pay"**, on white: the existing S38 comparison table (`RatesTable variant="comparison"`) and the three extra cells (keep RAMA when you retire; voluntary pension; work-injury cover). Each extra cell gets a small line pictogram above its title. The old bar chart card next to the table is gone (it moved into section 4).
6. **"Working on your own?": the voluntary pension.** Framer S25 external-tools split (`library/S25-external-tools-split-1440.jpg`).
   - **Left: the words.**
     - H2 "Working on your own?"; lead "Keep saving for a pension when you work on your own. You choose a monthly 'voluntary salary' and pay 12% of it." (existing seed text).
     - Four rows with small line pictograms (existing seed rows: who can join; skipping a month; changing your salary; where to join). Each row: title 15px white-equivalent on white (primary), line at 60%.
     - One quiet button to the service page `/services/join-voluntary-pension` (it exists in `content/seed/services.ts`).
   - **Right:** the moto-taxi photo as a picture card, r24, 4:5. No caption on the photo.
7. **"Pension by the numbers": report cards.** Framer S57 + N05 (`library/S57-big-number-cards-1440.jpg`, `library/N05-report-big-numbers-1440.jpg`).
   - The four existing figures (`F-14`, `F-21`, `PEN-01`, `PEN-02`) as four equal ink cards, about 300×420. Each has one `.site-field` bloom from a different corner and hue, plus grain. No photos.
   - The numeral is at 72–80px `.site-numeral-on-ink`; the label is 15px at 70%; the stamp is the quiet line at the foot.
   - Cards rise in with 60ms stagger.
8. **How to apply**: existing `StepsCanvas` (S18), unchanged.
9. **Pensioners in their own words**: existing `StoryFeature` (S13), unchanged.
10. **Questions**: existing `Faq open` (S39), unchanged.
11. **Laws behind the pension**: existing `DocumentList`, unchanged.
12. **Other schemes that may cover you**: existing `CrossLinks`, unchanged.

Remove from the pension page: the S27 "Who the pension covers" cells (now chapter 1; the seconded-workers rule moves into the FAQ as one more open answer, from the existing seed text) and the S19 benefit stack (now chapters 2–6 plus the voluntary section).

## Acceptance

- `npm run typecheck` passes. `npm run build` passes (stop nothing; if the build collides with the running dev server, report it rather than killing the server).
- Routes return 200: `/en/schemes`, `/rw/schemes`, `/en/schemes/pension`, `/rw/schemes/pension`, and every other scheme slug in both languages.
- **The five other scheme pages are pixel-identical** to before at 1440 (compare against a `git worktree` of HEAD in a NEW empty scratch folder; remove the worktree afterwards). Run the same check on `/en` (the homepage uses `SchemeCards` and the pictograms).
- **Screenshots** of both pages at 1440 and 390, full page, plus close-ups at 1440:
  - the hero cluster;
  - the journey;
  - the bento;
  - the chapters with chapter 1 active and chapter 4 active (scroll there);
  - the tiers;
  - the dark band;
  - the report cards.
  - Use `/private/tmp/claude-501/s/427275932207/scratchpad/progress/full.mjs <outDir> <width> <paths…>` for full pages (it scrolls first; the site has smooth scroll, so wait for `scrollY` 0). Write shots to `/private/tmp/claude-501/s/427275932207/scratchpad/showcase/`.
- **Reduced motion:** with `prefers-reduced-motion: reduce` everything is visible and still. Screenshot the journey and chapters that way too.
- **Contrast:** every text on ink is at least 7:1 (white or 70% white on #051322). Blooms never sit under text. Check one card per kind with computed colours.
- No console errors or hydration warnings on either page.
- **Unslop self-check against the rendered shots** (not the code): no gradient section backgrounds; no pills; no pictogram on a tile; no more than two gradient devices per viewport; spacing on the 8px grid; type sizes from the site scale.
- **Commit on `feat/framer-direction`:** one commit for the shared story pieces, one per page. Message style as recent commits. End each message with:
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`

## Report back

- Per section: what was built and the Framer id it came from, and anything adapted, with the reason.
- Every place you were unsure about a fact, and what you did about it.
- What did not reach the bar, plainly.
- Screenshot paths and the commit hashes.
