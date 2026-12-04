# RSSB pattern book

The visual rules the site builders follow. Every number here was measured on a live reference page on 3 December 2026 at 1440 × 900, then rounded to the nearest 4px step for RSSB. Where the reference value is not on the 4px grid, the measured value is in brackets.

**How the numbers were taken**

- `extract-site` (headed) on 12 pages: motion (entrance states, hover, scroll-linked), tokens, section screenshots at three widths. Folders: `framer/`, `harvey/`, `legora/`, `mistral/`.
- A desktop probe using the same Playwright install (`_tools/measure.mjs`, `_tools/rhythm.mjs`, `_tools/menu.mjs`) for exact desktop geometry, because `extract-site` captures its layout tree at phone width. Raw output: `_measure/*.json`, `_rhythm/*.txt`, `_menus/*.json`.
- Mobbin's live search was not available (its sign-in token has expired; run `npx mobbin-mcp auth`). The pattern library references below come from Refero and from the live sites measured here.
- Source tags: **[F]** Framer, **[H]** Harvey, **[L]** Legora, **[M]** Mistral, **[S]** Stripe, **[N]** NBIM, **[AS]** AustralianSuper, **[LAPL]** Los Angeles Public Library.

**How to use it.** The layout, rhythm and motion come from Framer. RSSB's own choices stay as decided: dark indigo hero and footer from the design system's dark theme, a serif for headlines, DM Sans for everything else, one accent. Framer's numbers tell you *how big, how far apart and how fast*. They do not set RSSB's colours or fonts.

---

## 1. Base system

### 1.1 Grid and containers

| Thing | Framer measured | Others | RSSB value |
|---|---|---|---|
| Content container | 1200 wide, 120 gutters at 1440 [F] | 1376 with 32 gutters [H]; 1280 with 80 [N]; 1360 [M]; 1392 [L] | **1200**, centred |
| Reading column (stories, articles, legal) | 650 [F] | 675 [H] | **648** |
| Wide media inside a reading page | 900 × 600 [F] | 1376 × 774 [H] | **896** wide, 3:2 |
| Narrow text block beside media | 480 [F about] | 608 [N] | **480** |
| Page gutter, phone (390) | 20 [F] | — | **20** |
| Column gap, two-column text | 20 between 590 columns [F]; 130 between text and media [F about] | 64 [N] | **24** between cards, **128** between a text column and its media |

Common grids on a 1200 container [F]: 2 × 600, 3 × 400, 4 × 300, 5 × 240, 6 × 200 (footer). Cells in a ruled grid touch (gap 0) and are divided by hairlines; separate cards use a 10 gap, RSSB **12**.

### 1.2 Vertical rhythm

| Thing | Measured | RSSB value |
|---|---|---|
| Section padding, top and bottom | 120 / 120 [F]; 128 and 160 offsets [H]; 80–120 [N] | **120** desktop, **80** tablet, **64** phone |
| Compact band (logo strip, proof strip) | 100 / 100, band 336 tall [F] | **96** / **96** |
| Nav bottom to page H1 | 100 [F: nav 64, H1 at y164] | **100** |
| H1 to sub-headline | 15 [F] | **16** |
| Sub-headline to buttons | 25 [F: sub ends y311, button top y336] | **24** |
| Buttons to hero media | 60 [F: 370 → 430] | **60** |
| Section H2 to first content | 40 [F: H2 bottom 1657 → card 1697] | **40** |
| Card title to card body | 0–4 (title and body are the same size, colour differs) [F] | **4** |
| Paragraph to paragraph in an article | 20 [F story] | **20** |
| Article H3: space above / below | 40 / 20 [F story] | **40** / **20** |
| Media inside an article: space above / below | 20 / 20 [F story] | **20** / **20** |

Section headers follow one shape everywhere [F]: H2 on the left, at most two lines, 330–520 wide; one small button on the right, bottom-aligned to the H2's last line.

### 1.3 Type scale

Framer sets headlines in GT Walsheim at weight 400 with tight tracking (−0.04em) and line-height 1.0–1.1; body is Inter. Harvey sets headlines in a serif at 400 with −0.0125em. RSSB uses its serif for the display and heading rows and DM Sans for the rest.

| Role | Framer | Harvey | RSSB desktop | RSSB phone |
|---|---|---|---|---|
| Display (home hero only) | — | 72 / 76, −0.9px, serif | **72 / 76**, −1px | **40 / 44** |
| H1 (page title) | 54 / 54, −2.16px | 48 / 50, −0.48px | **56 / 56**, −1.5px (serif: −1px) | **36 / 36** [F phone: 36 / 36] |
| H1, compact (story, about, legal) | 44 / 48, −1.76px | 48 / 50 | **44 / 48** | **32 / 36** |
| H2 (section) | 44 / 48, −1.76px | 48 / 50 serif; 32 / 35 sans 500 | **44 / 48** | **28 / 32** [F phone: 28 / 31] |
| H3 (article sub-head, big card title) | 24 / 29, −0.2 to −0.96px | 24 / 31, 500 | **24 / 28** | **20 / 24** |
| Card or feature title | 18 / 24 [24.3] | 20 / 26 | **18 / 24** | 18 / 24 |
| Lead paragraph | 18 / 29 [28.8] | 20 / 32 | **18 / 28** | 18 / 28 |
| Body | 16 / 24 (articles); 15 / 20 and 14 / 20 (UI copy) | 20 / 32; 16 / 21 | **16 / 24** | 16 / 24 |
| Small, meta, footer links | 14 / 20 [19.6] | 14 / 18 | **14 / 20** | 14 / 20 |
| Breadcrumb, caption | 12 / 17 [16.8] | 14 / 18 | **12 / 16** | 12 / 16 |
| Big figure (stats) | 54 / 43, weight 500 | 72 / 76 serif | **72 / 76** serif | **44 / 48** |
| Giant year (timeline) | 235 / 195, weight 500, −9.4px | — | **232 / 196** | **96 / 88** |

Rules that hold across all five sites:

- Two weights only: 400 and 500. No bold headlines [F, H, L, S].
- Hierarchy comes from size and from colour, not weight. Titles are full-strength text; the sentence under them is the same size at 60% [F: `rgba(255,255,255,0.6)`; H: `rgb(112,109,102)` on `rgb(250,250,249)`].
- Framer's UI copy is 14–15px. RSSB keeps **16** as the smallest body size (older readers, phones in sunlight) and uses 14 only for meta.
- Headlines are short: 4–10 words, two lines at most. H1 width 460–780 on a 1200 container [F].

### 1.4 Surfaces, borders, radius

| Thing | Framer | Harvey | RSSB value |
|---|---|---|---|
| Page on dark | `#000` | `rgb(15,14,13)` | DS dark page token |
| Raised card on dark | `#111` → `#171717` → `#1f1f1f` (three steps) | — | DS `bg-surface` → `bg-raised` |
| Hairline | 1px `rgba(255,255,255,0.07)` to `0.1` | 1–2px `rgb(204,202,198)` on light | DS border token; never heavier than 1px, 2px only for the stats rows |
| Card radius | 18 (most), 25 (large panels), 15 (media), 10 (inputs, chips) | 8 everywhere | **16** cards and media, **24** large panels, **8** inputs and buttons |
| Card padding | 40 (story cards), 30 (ruled cells), 10 (media wrappers) | 32 | **40**, **32**, **8** |
| Shadows | none on cards; `0 10px 20px rgba(0,0,0,0.1)` only on floating UI | none | none on cards; DS elevation for menus only |
| Image inside a card | radius = card radius − padding | same | nested radius rule |

Buttons [F]: 34 tall, padding 10 × 14, radius 8, 14px text. Primary is white with black text on dark; secondary is `rgba(255,255,255,0.1)`. Harvey: 48 tall (hero) and 32 tall (nav), radius 4. RSSB: use the DS Button sizes closest to **36** (inline, nav) and **48** (hero, forms); one primary and at most one secondary per section.

### 1.5 Media ratios

| Use | Measured | RSSB |
|---|---|---|
| Hero product visual | 1200 × 674 (16:9), radius 18 [F]; 1376 × 750 [H] | **16:9**, full container width |
| Story card | 360 × 460 (0.78) [F] | **360 × 460** |
| Gallery tiles | 700 × 450 and 220 × 450 mixed, radius 15, gap 10 [F] | **700 × 448** and **220 × 448** |
| Story hero image | 900 × 600 (3:2), radius 20 [F] | **896 × 596** |
| Article images | 650 × 375–410, radius 15, 1px border `rgba(255,255,255,0.1)` [F] | **648** wide, 16:10 |
| Featured story video | 600 × 600 (1:1) [F] | **1:1** |
| Portraits | 285 × 319 (0.89), radius 20 [F about] | **284 × 320** |
| Product page feature image | 688 × 516 (4:3) [H] | **4:3** |
| Customer tile | 448 × 448 [H] | **1:1** |
| News entry media | 800 × 450 (16:9) [F updates] | **16:9** |

---

## 2. Motion

From `motion/appear-effects.json`, `hover-thorough.json`, `scroll-motion.json` and `motion-specs.md` in each Framer folder.

| Behaviour | Measured on Framer | RSSB rule |
|---|---|---|
| Entrance, blocks | from `opacity: 0.001; transform: translateY(10px)` to rest; spring that settles in ~1000ms (CMS page: 258 animations at 1000ms); captured as a `linear()` spring curve with no overshoot | fade + rise **8px**, **600ms**, `cubic-bezier(0.16, 1, 0.3, 1)`; once per element |
| Entrance, hero headline | from `filter: blur(10px); opacity: 0.001`, ~400ms per word (25 elements on the home hero) | fade + rise only. No blur: it stutters on low-end phones |
| Entrance, plain | `opacity: 0 → 1` (the most common: 33–66 per page) | **400ms** fade |
| Stagger | children of a grid enter one after another | **60ms** between siblings, max 6 |
| Icons and dots | `scale(0) → 1` | keep, **300ms** |
| Link hover | colour `rgba(255,255,255,0.6)` → `#fff`, no movement (94+ per page) | colour only, **150ms** |
| Row hover (lists, menus) | background `transparent` → `rgba(255,255,255,0.05)` | same, **150ms** |
| Sibling hover | hovered group dims the others to `opacity: 0.6` | optional on logo and card rows |
| Inline link in an article | underline `rgba(255,255,255,0.3)` → `#fff` | same |
| Menu open | 300ms and 150ms, `cubic-bezier(0.45, 0, 0.1, 1)`; panel fades and the page behind dims to ~50% [F]. Stripe: `clip-path` 200ms `cubic-bezier(0.45, 0.05, 0.55, 0.95)`. Harvey blurs the page behind | **200ms** open, **150ms** close, `cubic-bezier(0.45, 0, 0.1, 1)`; dim the page, no blur |
| Nav | `position: fixed`, 64 tall, transparent over the hero [F]; Harvey 72 fixed; Mistral 49 solid | fixed, **64**; transparent over the hero, solid DS dark surface after 80px of scroll |
| Sticky side panel | on feature pages a 260-wide panel stays fixed while 930-wide cards scroll past; cards not in focus are dimmed [F cms] | use on platform pages only (T5) |
| Marquee | logo strips and galleries move at constant speed (`linear`, 1000ms steps) | only for logo strips; pause on hover and when reduced motion is set |
| Footer reveal | footer sits under the page and is uncovered as the last section scrolls away (slope −0.91) [F home] | skip: costs paint on phones |
| Section background flips | none: 0 background flips across 5 section boundaries [F] | sections change by content, not by animated colour |
| Harvey, for comparison | entrance from `opacity: 0; transform: translateY(20px)`; durations 300ms (184 uses), 150ms (52), 400ms (41); easings `cubic-bezier(0.7, 0, 0.3, 1)`, `cubic-bezier(0.3, 0.3, 0.3, 1)`, `cubic-bezier(0, 0.7, 0.3, 1)`; link colour changes over 300ms | confirms the range: 150ms for small state changes, 300–400ms for entrances, rises of 10–20px |
| Legora, for comparison | entrance from `opacity: 0; transform: translateY(5px) scale(0.9)`; 500ms `cubic-bezier(0.625, 0.05, 0, 1)`; links underline on hover; cards grow to `scale(1.025)` | the easing is a good fit for RSSB's calm tone; skip the card scale |
| Mistral, for comparison | 300ms (141 uses) and 150ms (105) on `cubic-bezier(0.4, 0, 0.2, 1)`; menu rows change background over 150ms; sections alternate two near-identical tints, `rgb(251,251,248)` and `rgb(245,244,239)` | on RSSB's light sections, alternate two DS surface tints the same way instead of drawing boxes |

Always: honour `prefers-reduced-motion` (no movement, fades only), animate only `opacity`, `transform`, `color`, `background-color`. Nothing loops except the logo marquee.

---

## 3. Shell

### 3.1 Navigation bar

Reference: `framer/home/screenshots/sections/01-hero-desktop.png`, `_menus/harvey-products.png`.

- Height **64** [F] (Harvey 72). Logo at the container's left edge. Links start 28 after the logo; link text 14 / 20 at 80% white, 36 between labels [F: x 219, 310, 407, 512, 602]. A small chevron marks items with a menu.
- Right side: a quiet text link (60% white) and one 30-tall white button [F: "Log in", "Sign up"]. RSSB: Search, Help 4044, EN / RW, Sign in.
- Above it RSSB adds the thin government bar (not in Framer). Legora's announcement bar plus nav measures 116 total; keep the RSSB top bar at **36** so the two together are **100**.
- Phone: logo left, one menu button right, bar 64 tall, pinned [F scroll-motion: "Mobile Nav" pinned for the whole page].

### 3.2 Mega-menu

References: `_menus/framer-platform.png` (+ `.json`), `_menus/harvey-products.png` (+ `.json`), `_menus/stripe-products.png`, and `../sitemaps/framer-menu-*.jpg`.

| | Framer | Harvey | Stripe |
|---|---|---|---|
| Panel | full width, same colour as the nav, starts at the nav's bottom edge, 197 tall, one hairline under it | full width, 364 tall, starts at y72 | 1262 wide card, radius 0 0 6 6, soft shadow |
| Columns | 4 groups at x 120, 285, 450, 615 (165 apart) + one "Updates" card at the right edge (226 × 127, radius 15) | 3 groups split by vertical hairlines at 50% and 75% | 4 columns, 243 apart |
| Group label | 14px, 60% white, 12 above the first link | 14px muted | uppercase label |
| Item | title only, 18 / 24, white; rows 34 apart | title 14 / 18 weight 500 + one-line description 14 / 18 muted; rows 56 apart; yellow "NEW" tag | icon + title + description, row 42 |
| Behind | page dims | page blurs | page untouched |

**RSSB recipe** (Harvey's content in Framer's frame): full-width panel on the DS dark surface, starting at the nav's bottom edge, one hairline under it. Inside the 1200 container: 3 or 4 groups, **264** apart, group label 14 / 20 muted with **12** below it; each item is a title (16 / 24) with a one-line description (14 / 20, muted), rows **56** apart, hover = row background 5% white. Right edge: one featured card, **280 × 160**, radius 16, with a date. Panel padding **32** top, **40** bottom. Open on click and on hover with a 100ms intent delay; Escape closes; arrow keys move between items.

Phone: the menu is a full-screen sheet; each top item is an accordion row 56 tall; descriptions are hidden; the featured card goes last.

### 3.3 Footer

Reference: `_crops/framer-story-zapier-04.jpg`, `_rhythm/framer-home-foot.txt`.

- Closing call-to-action above the footer [F]: H2 54 / 54 centred, then one 586 × 186 input panel (radius 15). RSSB: H2 **56 / 56** centred + the help row (4044, branches, questions).
- Link grid [F]: 6 columns, 207 apart (x 120, 327, 533, 740, 947, 1153). Column title 14 / 20 white; links 14 / 20 at 60% white; rows 27 apart (20 line + 7 gap); small "NEW" tags beside new items; 109 links in total. Footer block 638 tall.
- Bottom bar [F]: logo mark, language picker, four social icons, compliance badges, a live "All services online" status with a blue dot, copyright. One row, 14px.
- Harvey: 836 tall, 46 links at 14 / 18 weight 500, on its dark surface.
- **RSSB**: 6 columns × **200**, titles 14 / 20, links 14 / 20 muted, rows **28** apart, padding **80** top / **40** bottom; bottom bar **64** tall with logo, EN / RW, social, 4044, and the legal line. The giant serif wordmark sits between grid and bar. On phone each column becomes an accordion row.

---

## 4. Templates

Each entry gives the reference to follow, the section order from `sitemap/SITEMAP.md`, and the measured layout for each section.

### T1 Homepage

References: `framer/home/` (sections 01–06, `_crops/framer-home-01…07.jpg`), `_shots/harvey-customers-full.jpg`, `_shots/nbim-home-top.jpg`, LAPL task search (`_shots/aww-lapl-top.jpg`).

| # | Section | Layout to follow |
|---|---|---|
| 1 | Hero | H1 at 100 below the nav, left-aligned, max 780 wide [F]. Sub-headline 18 / 24 muted, 16 below. Then the task search instead of Framer's button row: LAPL's panel is a label (28 / 36) over a single 845 × 74 input with the icon inside the left edge and two 56-tall shortcut buttons under it. RSSB: input **720 × 64**, radius 8, 24 below the sub-headline; chips 36 tall, 8 apart, 16 below the input. The right-hand "New:" line [F: 12px, at the container's right edge on the button row] becomes the RSSB notice link. Hero visual starts 60 below the chips |
| 2 | Proof strip | Framer's logo band: label 14 / 19 centred, band 336 tall, padding 100. For numbers use the ruled 4-cell strip from Framer Stories: one 1200-wide box, radius 25, four 300-wide cells split by hairlines, ~160 tall, padding 30; each cell = small mark + one sentence 15 / 20 where the number is white and the rest is 60%. RSSB: four dated figures, value in the serif at 44 / 48 over a 14 / 20 label |
| 3 | Audience switch | Framer About's "Explore Framer for your role": one 1200 × 403 box, radius 15; left half is a 2-column list of 300-wide cells (name 15 / 20 white, one line of description 15 / 20 muted, cells ~100 apart, 20 padding); right half is a 600 × 403 image. AustralianSuper and Nest put the audience tabs in a bar above the nav (Individuals · Employers · Advisers). RSSB: three tabs (Individuals, Employers, Health facilities), 6 tasks each in the left list, pictogram on the right |
| 4 | Schemes | Framer's cross-link grid ("Everything your site needs"): H2 left, then cells 240 apart with 200 of text: title 15 / 20 white, one line 15 / 20 muted, rows ~140 apart. RSSB: 3 × 2 cards of **384 × 280**, gap 24, pictogram top-left, title 18 / 24, one line 16 / 24 muted, arrow bottom-right |
| 5 | Platforms | Framer's feature stack: large card 930 × 640, radius 25, product screen inside (radius 15), caption bottom-left inside the card (title 18 / 24 white + two lines 18 / 24 muted, 30 from the edges); 260-wide panel beside it. RSSB: four rows, each a product screenshot card (**16:10**) with a 3-line caption; alternate sides only on desktop |
| 6 | Life moments | Framer's story cards: 360 × 460, padding 40, radius 18, gap 10, in a row that scrolls sideways past the container edge. RSSB: six cards, pictogram centred, moment name 18 / 24 at the bottom |
| 7 | Impact and investment | NBIM hero treatment for the one big number: small label with a live dot, figure at 80 / 104 weight 500, one sentence 32 / 42 light under it, one pill button; see `_shots/nbim-home-top.jpg`. Then Framer's 4-cell ruled strip |
| 8 | Story | Framer's featured story card (see T7 hub) |
| 9 | Latest updates | Three entries in Framer Updates style (see T10), or Temasek's list: category + date line under each headline |
| 10 | Help | Closing call-to-action: H2 56 / 56 centred, three ruled cells (4044, branches, questions) in one 1200 box |

### T2 Scheme page

References: `framer/cms/` (`_crops/framer-cms-01…07.jpg`, `_rhythm/framer-cms.txt`), `_shots/harvey-platform-vault-full.jpg`.

1. **Hero.** H1 56 / 56 left, max 736 wide; button row 24 below (primary + secondary, 36 tall); scheme visual 1200 wide at 16:9 or 3:2 starting 70 below the buttons [F: H1 y164, buttons y297, visual y391, 1200 × 786, radius 19]. Harvey's version: H1 left, 680-wide intro paragraph (20 / 26) and button on the right half, image below.
2. **By the numbers.** Harvey's ruled rows: each row has a 2px top rule, 32 padding, label 20 / 26 at the left edge, figure 72 / 76 serif starting at the container's midpoint; rows 142 tall. 3–4 rows. Every figure carries its date.
3. **Who it's for.** Framer's "What marketers launch" grid: 3 columns × 400, title 18 / 24 + three lines 18 / 24 muted, 30 inside each cell, rows 250 apart.
4. **What you get.** Harvey Vault's feature rows: a full-width 1px rule, H3 32 / 35 at the left, a 550-wide paragraph (20 / 26) starting at x858, then a 688 × 516 image left and three ruled sub-points (486 wide, 87–108 tall, 16 top padding) right.
5. **Contributions.** A table inside one rounded box (radius 16), hairline rows 56 tall, numbers right-aligned with tabular figures. Pattern follows Framer's ruled stories list (rows 100 apart, text inset 30).
6. **How to.** Framer's 3-up ruled strip: 1200 × 181 box, radius 18, three 400-wide cells, icon, title 15 / 20, two lines muted, 30 padding. Each cell links to a service page (T3).
7. **Proof.** One featured story card (T7), or two metric cards 320 × 110 (radius 18).
8. **Legal basis and documents.** Document rows: title, issuer, date, download; same ruled list.
9. **FAQ.** Accordion, rows 64 tall, question 18 / 24, answer 16 / 24 in a 648 column. Framer's hosting page uses 6 questions.
10. **Keep exploring.** Framer's cross-link grid: 5 columns × 240, title + one line, every other scheme.

### T3 Service (one task) page

References: `_crops/framer-story-zapier-01.jpg` (reading column), `_rhythm/harvey-dentsu.txt` (Key highlights list), Wise help centre (Refero `5d1e94ce-5c2f-4669-8bd3-e5303fd96a62`).

- Reading-column page: breadcrumb 12 / 16 muted at y120, H1 44 / 48 at y157, one-sentence summary 18 / 24 muted 20 below, primary action 20 below that [F story: breadcrumb y120, H1 y157, summary y274, link y342].
- Fact bar under the hero, as on a Framer story: one 648 × 60 box, radius 18, with the platform's mark and three chips (14 / 20, 60%): where it is done, how long it takes, what it costs.
- **Before you start**: Harvey's "Key highlights" list, 643 wide, items 20 / 26, 59 apart.
- **Steps**: numbered rows, each a ruled row with the step title 18 / 24 and body 16 / 24; a screenshot (648 × 400, radius 16, 1px border) after the steps that need one.
- **Other ways** (branch, USSD, Irembo): 3-up ruled strip. **Timing and cost**: two metric cards 320 × 110.
- **FAQ**, then **Related**: "Explore more" row of three cards [F story ends with "Explore more stories", 18 / 24 heading].
- The whole page sits in the 648 column; only the related row uses the 1200 container.

### T4 Audience hub

References: `framer/solutions-marketers/`, `_rhythm/framer-solutions-marketers.txt`, AustralianSuper home (`_shots/australiansuper-home-full.jpg`).

1. **Hero.** H1 56 / 56, max 620 wide, left. No sub-headline needed.
2. **Highlights.** The featured quote card straight under the hero (Framer puts a customer quote first on every audience page): 1200 box; left 600 = quote 24 / 29 at 60% white, 40 padding, name and role 15 / 20 at the bottom; right = 520 × 520 video or photo.
3. **Top tasks.** AustralianSuper's quick-link row: five equal tiles 237 × 130 in one row, icon over label. RSSB: six tiles 184 × 128, gap 20.
4. **Schemes that cover you.** 3-column grid as T2 section 3.
5. **Your platform.** One product card (930 × 640 pattern) with a "Sign in" button.
6. **Proof**, **Updates for you** (three entries), **FAQ**.
7. **Other audiences.** The role switcher box from T1 section 3.

### T5 Platform (product) page

References: `framer/cms/` and `_crops/framer-cms-02.jpg` (sticky feature stack), `_shots/harvey-platform-vault-full.jpg`.

1. **Hero.** As T2, with two buttons: "Sign in" and "How it works". Product screenshot 1200 × 786 in a frame with a 1px `rgba(255,255,255,0.15)` edge and radius 19.
2. **By the numbers.** Harvey rows (label left, 72px figure at mid-line).
3. **Before and after.** Two columns 590 wide, gap 20 [F about: rows of 2 × 590]; left "before" in muted text, right "after" in full strength.
4. **Features.** The sticky stack [F cms]: H2 44 / 48, 674 wide; then cards 930 × 640 (radius 25, 10 padding, inner screen radius 15) stacked 10 apart, with a 260 × 640 panel pinned at x1060. Caption inside each card: title 18 / 24 white + 18 / 24 muted, at 30 from left and bottom. Cards out of focus drop to ~25% opacity. Follow with "The list goes on": 5 columns × 240, plain 15 / 20 labels, rows 60 apart, for the long tail of small features.
5. **How people use it.** Harvey's accordion list: rows with a 2px top rule, title 24 / 31; the open row shows 16 / 21 text and a "Learn more" link; a 688 × 517 image on the right changes with the open row.
6. **Channels and integrations.** Ruled grid of marks, 6 per row.
7. **Timeline.** As T13.
8. **Proof.** Story cards 360 × 460.
9. **Help and tutorials.** Video cards 16:9 in a 3-column grid.
10. **FAQ and other platforms.** Accordion, then the cross-link grid.

### T6 Life-moment page

References: Wabi home (`../inspiration/wabi-chip-marquee.jpg`), Framer story column.

Reading-column page (648) with a pictogram hero: H1 44 / 48, one sentence, pictogram 320 × 320 to the right of the column on desktop and above the H1 on phone. "What RSSB covers" = 3-up ruled strip of schemes. "What to do, in order" = numbered ruled rows linking to service pages. One story pull-quote (see T7). "Next moments" = three 360 × 460 cards.

### T7 Story page and stories hub

References: `framer/stories/` (`_crops/framer-stories-01…05.jpg`, `_rhythm/framer-stories.txt`), `framer/story-zapier/` (`_crops/framer-story-zapier-01…04.jpg`, `_rhythm/framer-story-zapier.txt`), `harvey/customer-dentsu/`, `_shots/harvey-customers-full.jpg`. See section 5 for the full recipes.

**Hub:** H1 → featured story card → "How … " ruled list with a filter → wall of work → 4-cell proof strip.
**Story:** breadcrumb → H1 44 / 48 → summary → link → hero image 896 × 596 → fact bar → lead → body with H3s, images and one pull-quote → metric cards → "Explore more stories".

### T8 Project / initiative page

References: `framer/updates/` (`_rhythm/framer-updates.txt`), Framer story column, Legora reports.

Hero as T7 story (H1 44 / 48 in the 648 column, date and status chip in the fact bar). **Why** = lead paragraph 18 / 28. **What changes for you** = 3-up ruled strip, one cell per audience. **Timeline** = T13 timeline with dates instead of years. **Figures** = two or four metric cards 320 × 110. **Legal basis and documents** = document rows. **In the news** = three update entries. **FAQ**.

### T9 Investment hub and company page

References: `_shots/nbim-home-full.jpg` and `_crops/nbim-home-01.jpg`, `_shots/harvey-customers-full.jpg`, Temasek and CPP home (`_shots/temasek-home-top.jpg`, `_shots/cpp-home-top.jpg`).

1. **Hero.** NBIM: label + live dot, the fund value at 80 / 104 weight 500, one sentence 32 / 42 weight 300 centred in 725, one pill button. RSSB: assets under management with its "as at" date directly under the figure (CPP prints "Fund at September 30, 2026" under its number).
2. **By the numbers.** CPP's three-figure row (value, net increase, return), each with period; or Harvey rows.
3. **Growth story.** NBIM's two-column text: H2 40 / 52 in the left 608, paragraph 20 / 32 in the right 608, 64 between, link under the paragraph.
4. **Where the money is.** NBIM's four asset-class cards: 330 × 385, 32 padding, 32 apart, short looping video or pictogram on top (264 × 185), H3 32 / 42, paragraph 20 / 32. RSSB: one card per asset class with its share.
5. **Portfolio.** Harvey's customer pages: a top grid of 448 × 448 tiles, 16 apart, logo top-left and title 20 / 26 at the bottom of the tile; below it a filter row (search about 300 wide + three selects about 340 wide, about 60 tall) and a wall of 448 × 336 tiles with the logo centred and the title under the tile. NBIM lists its 15 largest holdings as a ranked list with values; use that for the top holdings.
6. **Landmark projects.** Framer gallery tiles 700 × 448 and 220 × 448.
7. **How we invest**, **Governance and trust**: two-column text rows.
8. **Latest investment news.** Temasek's list: headline, then "Category – date" in 14px.
9. **Company page.** A T7 story page with a fact bar (sector, stake if public, since).

### T10 Updates / news feed and article

References: `framer/updates/`, `_rhythm/framer-updates.txt`; Anthropic newsroom (Refero `c4b484e0-c69d-4a7c-8987-340f832cb0e2`): one large featured card beside a contacts card, then a 2-column grid.

- **Feed** [F]: page title 24 / 29 with a muted second line ("Updates / What's new"). Each entry is a two-column row: left column at x120 holds the title (16 / 24, link) and a relative date (16 / 24, 60%) and stays in view while the entry scrolls; right column at x520 is 800 wide: media 800 × 450, then the text 18 / 29 at 80% white, 30 below the media. Entries are ~730 apart with no boxes around them.
- RSSB: same two-column row; left = date, category chip, title; right = media + two-sentence summary + "Read more". Filters (scheme, audience, year) sit in a 48-tall row above the feed.
- **Article**: the T7 story reading column.

### T11 Publications and laws library

References: Harvey customers filters row (`_crops/harvey-customers-02.jpg`), Framer stories list (`_crops/framer-stories-02.jpg`), DocuSign resources (Refero `b7c36fbd-6460-4f1f-9f6f-ddf5879fe727`), Ripple content library (Refero `a063f9d7-9be3-4e58-a56b-21e9a0ed6b2d`).

- **Featured**: one wide card (latest financial statements) in the featured-story layout, cover image on the right.
- **Library**: filters row 48 tall (search + type, scheme, year). Results as Framer's ruled list inside one rounded box: rows 100 apart, text inset 30; columns = title and one-line description (550 wide) · type · year · "Download" with file size. "Load more" row closes the box.
- **Laws view**: same list, columns = law number and title · what it governs · scheme · gazette date.

### T12 Help centre and contact

References: Wise help (Refero `5d1e94ce-…`: "Hi, how can we help?" + search + topic cards), Revolut help (Refero `df447a9e-3c8d-4516-adf6-c2f0b66fa5db`), LAPL search panel.

- **Search**: H1 44 / 48 centred, input 720 × 64 under it (LAPL: 845 × 74, 1px border, icon inset).
- **Topics**: Wise's 3-column cards: icon in a 40 circle, title 18 / 24, two lines muted, centred; RSSB uses left-aligned 384 × 200 cards, one per scheme and audience.
- **Top questions**: accordion in the 648 column.
- **Contact**: 3-up ruled strip: 4044, branches (with a list page), written enquiries. Phone numbers are text that can be selected.

### T13 About

References: `framer/about/` (`_rhythm/framer-about.txt`), Navan about (Refero `334db2d1-4c2e-4edc-a048-264777906dd5`), Unsplash history (Refero `456f8c8e-78d6-4913-921e-5690ec7ed640`), Revolut leadership and governance (Refero `aa92df81-3702-4e72-bf11-18694097ee26`), Apple leadership (Refero `28cfe0ef-d947-461f-b49a-68b9347d010f`).

1. **Hero** [F]: H1 44 / 48, 610 wide, left. On the same line at the right edge: three facts as value (14 / 20 white) over label (14 / 20 muted), ~100 apart. RSSB: 1962 Founded · 6 Schemes · members figure with date.
2. **Mission, vision, values**: left 480 column: statement 24 / 29, then paragraphs 18 / 24 muted, 20 apart.
3. **What we do (in law)**: two-column text row (NBIM pattern).
4. **By the numbers**: Harvey rows.
5. **Timeline** [F]: the year is set at 235 / 195 in the left half ("20" fixed, the last two digits change as you scroll: 14 → 22 → 26); each milestone sits at x730, 285 wide: title 18 / 24 white, paragraph 18 / 24 muted; milestones ~300 apart; a small 220 × 140 image card may sit at the right edge. RSSB: 1962 · 1974 · 2001 · 2010 · 2021 · 2026.
6. **Leadership and board** [F]: portraits 285 × 319, radius 20, 20 apart; name 18 / 24 white 15 below the photo, role 18 / 24 muted. For the full board use a 4-column grid of the same card; Apple and Revolut both use photo, name, title and nothing else. Bios open on the person's own row or page.
7. **Strategy**: 3-up ruled strip of goals, link to the document.

### T14 Listing (careers, tenders)

References: `_shots/framer-careers-full.jpg`, `_rhythm/framer-careers.txt`, Framer stories list.

- **Hero**: H1 56 / 56 on up to three lines, 607 wide. Careers adds Framer's photo wall: 500 × 280 tiles (16:9), two rows, no gap, moving slowly. RSSB: 6 real workplace photos, static on phone.
- **Open items**: ruled list in one rounded box; columns = title · department or category · closing date · "View". A closed item is removed, not greyed. Empty state: one sentence and a link to past notices.
- **How it works**: 3-up ruled strip (apply, assessment, decision). **FAQ**.

### T15 Trust / legal

References: Framer Enterprise (`framer/enterprise/`, `_rhythm/framer-enterprise.txt`), Harvey Security, Legora security block (`../inspiration/legora-ceo-vision.jpg`).

- **Hero**: H1 56 / 56, 464 wide. **Proof**: Framer's badge tiles: 176 × 152 boxes, radius 18, 30 padding, a mark over a 18 / 23 label (SOC 2 in green). RSSB: audit opinion, data-protection registration, ISSA recognition; each tile links to its document.
- **Topics**: 2 × 2 grid, cells 300 apart: title 18 / 24, three lines 18 / 24 muted, rows 300 apart [F enterprise].
- **Documents**: document rows. Legal text pages use the 648 column with H3 24 / 28.

### T16 Section overview

References: `_menus/harvey-products.png` (the menu as a page), Framer cross-link grid (`_rhythm/framer-cms-end.txt`), Harvey home audience split.

- **Hero**: H1 56 / 56 + one sentence.
- **Everything here**: the section's menu laid out as a page: groups with a 14 / 20 muted label, items as 384-wide cells with title 18 / 24 and one line 16 / 24 muted, in 3 columns, rows 140 apart.
- **Featured**: Harvey's split: two 680 × 688 panels side by side, 16 apart, H3 32 / 34 and a 300-wide paragraph at 32 from the top-left, image filling the panel, a text link at the bottom.
- **Keep exploring**: three cards to the other sections.

### T17 Figures page

References: `_crops/harvey-customers-02.jpg` (ruled figure rows), `_crops/nbim-home-01.jpg`, CPP fund overview.

- **Headline figures**: Harvey rows: 2px top rule, 32 padding, label 20 / 26 left, figure 72 / 76 serif from the midpoint, 142 tall. Add under each label a 14 / 20 muted line: "as at <date> · <source>".
- **Over time**: one chart per figure in a 1200 box (radius 16), one accent line, muted grid, table view toggle for screen readers and low bandwidth.
- **Download**: document rows (CSV and PDF).

---

## 5. How Framer presents customers, testimonials and teams

These are the layouts the user asked for by name. All measured on the live pages.

### 5.1 Featured story card (stories hub hero, and first thing on every audience page)

`_crops/framer-stories-01.jpg`

- One 1200-wide box, radius 25, hairline edge, 60 below the H1.
- Top row, 600 tall, two halves. Left half: customer logo top-left at 40 from the edges; quote 24 / 29 at 60% white, 420 wide, vertically centred; name 15 / 20 white and role 15 / 20 muted at the bottom, 40 from the edge. Right half: 600 × 600 video with a small round play button in the centre.
- Bottom row: four cells, 300 wide, ~160 tall, hairlines between; each has a logo and one sentence 15 / 20 in which the number is white and the rest 60% ("Launched the whole site with **0 developers**").
- Why it works: one human voice, then four numbers. Nothing else competes.

### 5.2 Ruled story list ("How teams win")

`_crops/framer-stories-02.jpg`

- Header: H2 44 / 48 left, a filter select (about 180 wide) right.
- One rounded box. Rows 100 apart, hairline between. Columns: outcome sentence (15 / 20 muted, 550 wide, inset 30) · logo at about x790 · industry (15 / 20 muted, x989) · "Read story →" (x1185).
- The row's sentence is the result, not the company name: "Reached 5M+ visitors since launch, shipped 40+ website updates every week…". Hover: row background 5% white.
- Ends with a centred "Load more stories" row.

### 5.3 Story cards row (home and about)

`framer/home/screenshots/sections/05-stories-desktop.png`

- Header: H2 left ("Trusted by teams shipping big sites"), "Read stories" button right.
- Cards 360 × 460, radius 18, padding 40, 10 apart, the row runs past both container edges. Logo centred in the card; "Read story →" 18 / 24 bottom-left.

### 5.4 Wall of work (galleries)

`_crops/framer-home-05.jpg`

- Two rows of site screenshots, each 450 tall, widths alternate 700 and 220, radius 15, 10 apart; the second row is offset; rows drift sideways.
- Under the wall on the stories hub: the 4-cell ruled strip again (logo + one metric sentence).

### 5.5 Customer story page

`_crops/framer-story-zapier-01…03.jpg`

- Breadcrumb 12 / 17 at 40% white. H1 44 / 48, 650 wide. Summary 18 / 24 muted with the two key numbers in the sentence. "Visit site →" 18 / 24.
- Hero image 900 × 600, radius 20, 40 below the link, wider than the text column.
- Fact bar 40 below the image: 650-wide box, about 60 tall, logo and name left; chips right: industry, size, founded.
- Lead paragraph 18 / 29 white. Body 16 / 24 at 60% white, with linked phrases in white.
- H3 24 / 29 white, 40 above, 20 below.
- Pull-quote: 18 / 29 white, a thin rule at the left, inset 15; name (white, underlined) and role (muted) 14 / 17 under it.
- Images 650 wide, radius 15, 1px edge at 10% white, 20 above and below.
- Ends with two metric cards 320 × 110, radius 18, 10 apart (figure + label), one wide note card 650 × 101, then "Explore more stories".
- Harvey's version: quote first, 32 / 34 serif, 964 wide, centred, name bold 16 / 21; then "Key Highlights" as four 20 / 26 lines; body 20 / 32 in a 675 column; full-width photos 1376 × 775 with a 14px caption.

### 5.6 Teams and people (about and careers)

`_rhythm/framer-about.txt`, `_shots/framer-careers-full.jpg`

- Founders: two portraits 285 × 319, radius 20, 20 apart, to the right of a 480-wide story column; name 18 / 24 white and role 18 / 24 muted under each.
- Facts sit in the hero's top-right corner as value over label, 14 / 20.
- Company history is the giant-year timeline (T13 section 5).
- Careers opens with a photo wall of the team at work (500 × 280 tiles, two rows) rather than a headshot grid.
- "Explore Framer for your role or team": the role switcher box (T1 section 3).

### 5.7 What to copy for RSSB

- Lead every proof block with one person's words, then numbers.
- Write each list row as an outcome with a number in it.
- Give the same four-cell proof strip one job across the site: logo or pictogram + one sentence, number in full-strength text.
- Stories get their own reading page with a fact bar, one pull-quote and two closing figures. Use real, consented people only (open question Q-03).

---

## 6. Pattern library references

Refero screens and live sites checked for each pattern. Mobbin's live search could be used to extend this once it is signed in again.

| Pattern | Strongest references | Why |
|---|---|---|
| Mega-menu navigation | Harvey (measured, `_menus/harvey-products.png`); Stripe (Refero `7bb9483b-e54f-4f72-8583-2f83797aad7a`, measured `_menus/stripe-products.png`); Framer (measured) | Harvey: title + description, groups split by rules. Stripe: icon + title + description in 3 labelled columns. Framer: titles only + one update card |
| Hero with search / task input | LAPL (`_shots/aww-lapl-top.jpg`, measured); Wise help (Refero `5d1e94ce-5c2f-4669-8bd3-e5303fd96a62`); Framer closing prompt box (586 × 186) | LAPL's "What can we help you find?" panel overlaps the hero and offers two shortcuts |
| Stats / numbers band | Harvey customers (`_crops/harvey-customers-02.jpg`); NBIM hero figure; CPP fund overview; Framer 4-cell strip | Ruled rows read as a statement of record; each figure has room for a date |
| Customer story / testimonial | Framer stories + Zapier story; Harvey Dentsu; Linear customers/brex (Refero `4026b960-93ac-4856-abb5-cf91da6b8dba`); Intercom customers (Refero `93acf337-e69b-48ed-a748-1b70b223bfe1`); Attio customers/june (Refero `60be969b-dda6-438c-bf67-752b1c7f5912`) | Section 5 |
| Feature rows with product screenshot | Framer CMS stack; Harvey Vault rows; Harvey home accordion list | Screenshot is the largest thing on the row; copy is two or three lines |
| Audience / solutions switcher | AustralianSuper top tabs (`_shots/australiansuper-home-top.jpg`); Nest top tabs (`_shots/nest-home-top.jpg`); Framer role box; Harvey split panels | Pension funds put the audience choice above the nav and keep it on every page |
| Timeline / history | Framer about (giant year); Navan about (Refero `334db2d1-…`); Unsplash history (Refero `456f8c8e-…`) | One year in view at a time |
| Leadership / team grid | Apple leadership (Refero `28cfe0ef-…`); Revolut leadership and governance (Refero `aa92df81-…`); Asana leadership (Refero `3e124e64-932b-4cc9-9cfc-c8d153a01224`) | Photo, name, title; governance documents on the same page |
| News / updates feed | Framer updates (measured); Anthropic newsroom (Refero `c4b484e0-…`); Wise newsroom (Refero `7ad918b5-42f4-4e36-bfe3-ad7617c1bf76`); Temasek home list | Dated, filterable, one featured item |
| Publications / resources library | Harvey customers filter row; DocuSign resources (Refero `b7c36fbd-…`); Ripple content library (Refero `a063f9d7-…`) | Filters above a plain list beat a card wall for documents |
| FAQ / help centre | Wise help; Revolut help article (Refero `df447a9e-…`); Framer hosting FAQ | Search first, topics second, questions third |
| Large footer | Framer (109 links, 6 columns, measured); Harvey (46 links); Stripe (89 links, 16 / 20) | The footer is the sitemap; the top menu stays small |

---

## 7. Awwwards and peer benchmark

### 7.1 Awwwards

Awwwards has no connector, so these were found on awwwards.com (Institutions and finance listings) and then opened. Awards and dates are as shown on each Awwwards page.

| Site | Award | What it does well | Take for RSSB |
|---|---|---|---|
| Los Angeles Public Library (lapl.org) | Nominee | Utility bar (My account, Quick links, Languages, two search buttons) above a calm nav; a "What can we help you find?" panel overlapping the hero photo; colour-coded 432 × 162 topic tiles; skip links first in the page | The task search hero and the utility bar |
| Family Service Lincoln (familyservicelincoln.org) | Nominee | Many programmes made findable; rounded nav bar floating over a full photo; an accessibility control and a language switch in the bar; one yellow action | A service organisation with many offers, kept warm and plain |
| AltaMed Foundation (altamedfoundation.org) | Nominee | Four microsites merged into one on Sanity + Next.js; mission sentence as the hero; photo collage of real community members | Same stack as RSSB's plan; real people, no stock |
| Possible Finance (possiblefinance.com) | Honorable Mention, 28 Aug 2025 | Plain-spoken headline; member photo with name and "member since"; a four-cell strip of benefits under the hero, each with a link | Named, dated member proof; the four-cell strip |
| Woonpact (woonpact.gent) | Honorable Mention, 6 Oct 2026 | A city housing programme with one bold type idea and a single "menu" button; showcases projects | A public programme can have a strong voice |
| Moto (moto-card.com) | Site of the Day, 24 Sep 2026 | One rendered object on a black stage; everything else is quiet | Same idea as RSSB's pictograms: one rich object, quiet chrome. Too slow and too dark to copy otherwise |
| Future of Finance (futureoffinance.peachweb.io) | Honorable Mention, 27 Jun 2026 | Immersive scroll piece (not opened here) | Nothing: heavy WebGL does not suit low bandwidth |
| Smithsonian (si.edu) | Nominee | One design system across 100+ subdomains (per its Awwwards entry). The site showed a bot check here, so it was not inspected | The principle only |

Europace (europace.de, Nominee) was on the list but did not load in time.

### 7.2 Peers

| Peer | How it presents itself | Measured | Take for RSSB |
|---|---|---|---|
| NBIM (nbim.no) | Opens with the fund's live value in kroner, ticking, over a photograph; then "About the fund", "How the fund is invested" with four asset-class cards, and the 15 largest holdings as a ranked list. Nav is three items: Search, language, Menu | Container 1280; H2 40 / 52 weight 500; body 20 / 32; figure 80 / 104; cards 330 × 385 with 32 padding; pill buttons 54 tall | Lead Investment with one dated number; explain allocation as four cards; list top holdings plainly |
| CPP Investments (cppinvestments.com) | Hero is a CEO article; "Fund overview" shows three figures, each with its period ("Fund at September 30, 2026"); annual report card; insights tabs "For Canadians" | — (measurement blocked) | Always print the "as at" date under a figure; a "For members" tab in news |
| Temasek (temasek.com.sg) | Scam-alert bar at the very top; purpose sentence over a city film; news list with category and date; the site map printed in the footer | Container 1360; H2 34 / 34 weight 700; body 16 / 26 | A scam and fraud notice bar; footer as site map |
| Nest Pensions (nestpensions.org.uk) | Member · Employer · Adviser tabs above the nav; hero "Together we'll build you a bigger pension"; task blocks: transfer, log in for the first time, check how you're saving; fraud warning block | Container 1100; H1 36 / 46 weight 700; body 18 / 24; pill buttons 40 tall | Audience tabs above the nav; task blocks written as things to do; fraud block |
| AustralianSuper (australiansuper.com) | Individuals · Employers · Advisers · Global investors tabs; five quick-link tiles under the hero (fees, help, how to join, performance, upload a document); "Reasons to join" with dated returns and footnotes | Container 1180; H1 40 / 52; H2 40 / 48; body 16 / 24; quick tiles 237 × 130; pill buttons 48 tall; footer 818 tall | Quick-link tiles; every claim footnoted and dated |

Shared by all five peers: audience choice before anything else, one headline number with a date, tasks ahead of news, and a fraud or scam notice. None uses a video hero with autoplay sound, and none hides the phone number.

---

## 8. Do and don't for RSSB

**Trust**

- Do print the date and source under every figure (CPP, AustralianSuper).
- Do use real, consented members and staff; name them and say since when (Possible Finance, Framer stories).
- Do give governance, audit and data protection a page of their own with documents (T15).
- Do add a fraud and scam notice (Temasek, Nest).
- Don't show a target as a result, and don't use a figure without its year.
- Don't use logo walls of companies RSSB merely invests in as endorsements.

**Mobile first**

- Do design at 390 first: gutters 20, H1 36 / 36, H2 28 / 32, body 16 / 24, section padding 64 (Framer's phone values).
- Do stack every grid to one column; ruled strips become stacked rows with hairlines; the 6-column footer becomes accordions.
- Do keep the task search and the top three tasks above the fold on a phone.
- Do make every tap target at least 44 tall (Framer's 34-tall buttons are too small for RSSB).
- Don't use side-scrolling card rows as the only way to reach content; add a "see all" link.
- Don't pin side panels or use the sticky feature stack below 1024.

**Low bandwidth**

- Do ship pictograms as SVG or AVIF under 30 KB each and photos as AVIF with a width set; lazy-load everything below the first screen.
- Do use posters for video and load the video only on tap. No autoplay video heroes (Rox, Legora, Temasek all use them; RSSB should not).
- Do keep motion to opacity and an 8px rise; no blur, no parallax, no scroll-jacked sections, no WebGL.
- Do load two font files at most for first paint (DM Sans regular, the serif regular), with `font-display: swap`.
- Don't use a moving gallery where a static grid of three says the same.

**Bilingual (English and Kinyarwanda)**

- Do leave room: Kinyarwanda runs longer. Keep H1 to two lines at 780 wide in English so three lines still fit; let buttons grow in width; never fix a nav label's width.
- Do set `lang` on the page and on any inline text in the other language.
- Do keep numbers, dates and currency in one format per language and use tabular figures.
- Do keep the language switch in the top bar on every page and return the reader to the same page in the other language.
- Don't put text inside images or pictograms.
- Don't use letter-by-letter or word-by-word headline animation (Wabi, Framer hero): it breaks with longer words and screen readers.

**Craft**

- Do keep to two weights, one accent, hairlines instead of boxes-in-boxes, and one rich visual per screen.
- Do end every page with links onward (cross-link grid, other audiences, more stories).
- Don't centre long headlines; left-align everything except the closing call-to-action and the help search.
