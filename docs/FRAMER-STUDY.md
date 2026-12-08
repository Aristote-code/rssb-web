# Framer study: structure, grouping and presentation for the whole site

> **Superseded in part, 8 Dec 2026.** The surfaces described below (hairline frames on white, ruled rows inside cards, framed screenshots, pictograms on tiles, group labels, outline buttons and text-link section actions, visible source-stamp blocks) were rejected by the owner. Framer's lines are 1.2:1 on black and are never seen; drawn on white they read as boxes. Follow [BRIEF.md › Design language, 8 Dec 2026](BRIEF.md#design-language-8-dec-2026) for how things look: picture, ink and tint cards, the whole card as the link, one quiet action per section, numbers on photographs, product screens as cropped vignettes on the dark stage. This study still holds for page structure, grouping, rhythm and copy length. Measured reference: `~/Documents/rssb-web-research/reference/framer/2026-12-08/LANGUAGE.md`.

8 Dec 2026. The owner asked: "study how Framer approaches things and groups things and presents things, and learn and push towards that", for the whole site. framer.com/agents is the page they like most.

We take Framer's structure, grouping, rhythm and presentation. We do not take its identity. Already taken: the mega-menu grouping and the hero's two-row media carousel. These stay as decided: Selawik, the Ishema navy-to-purple hero fade, the Harvey-style header bar, RSSB design-system components, no invented facts, no machine-translated Kinyarwanda, and the source stamp under every figure.

## How this was measured

- `extract-site` (headed Chromium) on seven pages: /agents, /, /design, /cms, /enterprise, /pricing, /academy. Each run captured DOM, computed styles, screenshots at 1440, 768 and 390, tokens, entrance states and CDP animations. Every run hit a 7-minute cap in its last phase (hover capture or finalising), after the captures used here were written. Its section detector found only 1 to 3 sections on /agents, /pricing and /academy, so for those pages the section facts come from the fallback below.
- Fallback for exact geometry: a headed Playwright probe at 1440 × 900 and 390 × 844 that records every text block (size, line height, weight, tracking, colour), every box (size, radius, padding, fill, border), every image and video (size, ratio, autoplay, loop), sticky elements, transitions, and viewport-by-viewport screenshots. Framer's full-page screenshots repeat blocks on sticky layouts, so the viewport shots are the reliable ones.
- Section lists and word counts come from the live pages' text.
- Captures are outside the repository on purpose: `/private/tmp/claude-501/s/427275932207/scratchpad/framer-study/` (`ref/<page>/` for extract-site, `probe/<page>-<width>-*` for the probe). They are temporary; the facts that matter are copied into this file.

All sizes are CSS pixels at 1440 wide unless marked "phone" (390 wide).

---

## 1. What Framer does

### 1.1 Page frame (every page)

| Thing | Desktop | Phone | Source |
|---|---|---|---|
| Container | 1200 wide, left edge x120 (120 margins at 1440) | 350 wide, 20 margins | all seven pages |
| Bar | 64 tall, fixed | 64 tall, fixed | all |
| Page title (H1) top | y164, always (100 below the bar) | y124 to y164 | all seven pages |
| Section padding | 120 top and bottom, so 240 between the content of two sections | 60 top and bottom | home section boxes |
| Section title to its content | 40 (60 on the home agents section) | 40 | home |
| Closing band padding | 120 top, 150 bottom | 60 | /agents, home |
| Page background | one colour, #000, no bands | same | all |

The whole site is one surface. Sections are separated by space alone: no rules, no colour bands.

### 1.2 Type scale (identical on every page)

| Role | Desktop size / line / weight / tracking | Phone | Colour | Where |
|---|---|---|---|---|
| Page title H1 | 54 / 54 / 500 / −2.16 (−0.04em), GT Walsheim | 36 / 36 / −1.44 | white | all seven |
| Section title H2 | 44 / 48.4 / 500 / −1.76 (−0.04em) | 28 / 30.8 (24 / 26.4 on /agents) | white | all |
| Chapter title (sticky card on /agents) | 34 / 37.4 / 500 / −1.36 | 24 / 26.4 | white | /agents |
| Closing band H2 | 54 / 54, centred | 36 / 36 | white | /agents, home, /design, /cms |
| Card title | 18 / 24.3 / 400, Inter | same | white | home, /enterprise, /pricing, /academy |
| Card text | 18 / 24.3 / 400 | same | white 60% | home feature cards, /enterprise |
| Small title and its line | 15 / 20.25 / 400 | same | white, then 60% | /agents grids, cross-link grid |
| Group label | 15 / 20.25 / 400 | same | white | /agents group cards |
| List item | 14 / 19.6 / 400 | same, clamped to 2 lines | white 60% | /agents prompt rows |
| Nav, footer, buttons | 14 / 19.6 (buttons 14 / 14) | same | 80% nav, 60% footer links | all |
| Featured card title | 24 / 28.8 / 400 | — | white | /academy |

Facts that matter more than the sizes:
- Two weights in the page copy: 500 for display, 400 for everything else (500 appears only inside product mock-ups).
- Section titles are always set to two lines. Their boxes measure 270 to 530 wide on a 1200 container (/design H2s: 300, 320, 358, 358, 447, 529).
- Below the display sizes there are only three text sizes on a page: 18, 15 and 14.
- Emphasis is colour, not weight: a white lead-in followed by 60% text in the same sentence ("**Shaders.** Drop in gradients, glass…", /design; "**Skills.** Turn the way you work…", /agents).

### 1.3 Colour, borders, radii

| Thing | Value | Where |
|---|---|---|
| Page | #000 | all |
| Raised surfaces | #111, #171717, #1a1a1a, #1f1f1f (four steps) | home, /agents |
| Card edge | a 1px inset shadow in #1a1a1a (not a border) | /agents group cards |
| Hairline between rows and cells | 1px, white at 10% | /agents rows, every cell grid |
| Text | white, 80% (nav), 60% (secondary) | all |
| Accent | #0099ff, only on the one recommended plan button, toggles and inline links | /pricing, /academy |
| Radius | buttons 8, inputs 10, small inner cards 15, cell grids 16 to 18, large cards 25 | all |

### 1.4 Motion

| What moves | How | Where |
|---|---|---|
| Section cards on /agents | `position: sticky; top: 120` on every title card and group card. The title card stays while its group cards scroll up and stack over each other | /agents (every card in the nine chapters) |
| Inactive stacked cards | dimmed to 30% opacity while the next card covers them | /design |
| Hero headline | word by word from `opacity: 0.001; filter: blur(10px)` (25 elements) | home |
| Blocks | from `opacity: 0.001; translateY(10px)` (129 elements) | /cms |
| Menus, tabs | 400 ms spring, measured as a `linear()` curve that overshoots by 1.5% | /agents (14 animations) |
| Hover | 0.3 s `ease-in-out`; fills and shadows 0.3 s `cubic-bezier(0.44, 0, 0.56, 1)` | all |
| Looping | site gallery and customer outcomes drift sideways; small text shimmer (5 s, linear, infinite) | home, /enterprise |
| Video | `autoplay muted loop` previews, a play button opens the full film | /agents (8 videos), home hero |

/agents itself has almost no entrance animation. Its motion is the sticky stack.

### 1.5 Blocks, by type

Each block below names the page it was measured on.

**A. Page head** (all seven pages)
- H1 at y164, left, two lines, 420 to 780 wide.
- Optional lead: 18 / 24, 60%, about 20 words, under the H1 (/academy). Most pages have none.
- Buttons 25 below the H1: one white (34 tall, radius 8, padding 10 × 14), one quiet (10% white). On phones the second button is hidden (/agents).
- The first visual starts 50 to 160 below the buttons: an index grid (/agents, y381), a product screen 1200 wide (/cms), a 1200 × 674 16:9 looping video (home, y430), plan cards (/pricing), a featured card (/academy).

**B. Index grid** (/agents hero; the same anatomy closes /agents, /design and /cms as the cross-link grid, item F)
- One frame 1200 × 228, radius 18. Five columns of 240, two rows of 114, hairlines between cells, no gaps.
- Cell: padding 20, a 20 line icon, then 20 below it a two-line label, 15 / 18 white, 128 wide.
- Ten cells, one per section below. They jump to the page's sections.
- Phone: two columns × five rows, 175 × 114 cells.

**C. Chapter stack** (/agents, nine times)
- Left: a sticky title card 393 × 480, radius 25. An abstract still (ratio 0.82), the chapter title 34 / 37.4 at the bottom left, then 2 to 3 lines of 15 / 20.25 at 60% (18 to 20 words).
- Right, 10 to the right of it: a column of 796 × 480 cards, 10 apart, each sticky at top 120:
  1. a film card: a 16:10 muted looping video of a person explaining the feature, with a play button;
  2. three or four group cards: padding 30 / 30 / 10, a group label top left (15 white), empty space, then three ruled rows at the bottom (14 / 19.6, 60%, rows 60 tall for one line and 80 for two, hairline at 10% white), each with a copy action on the right.
- Twenty pixels between chapters. The page is one continuous deck with no large gaps.
- Phone: no sticky. The title card appears as a 350 × 311 image card, then the film (350 × 218) and the group cards (350 × 310, padding 20), all 10 apart. Rows clamp to two lines; one item in a group of four is dropped.

**D. Feature stack** (home "Build your website together with agents")
- Three rows, 700 apart. Each: a media card 930 × 640 (radius 25, padding 10) holding a product screen (910 × 478, radius 15), with the caption inside the card at the bottom left: title 18 / 24.3 white, then three lines of 18 / 24.3 at 60% (20 to 35 words). Beside it a 260 × 640 panel (radius 25) showing the agent's side of the same task.
- One button per section, at the right end of the H2 line ("Start with agents").

**E. Ruled bento** (home "Not just vibes, a full platform"; /design "Details worth obsessing over"; /agents toolkit)
- One frame 1200 wide, radius 18, cells split by hairlines. Columns of 400; cells 240 or 480 tall; some span two columns.
- Each cell is a live-looking product detail (a chart, a table, a settings panel) with its name and an arrow at the bottom left (home: 18 / 24.3), or a "**Name.** one line" caption (/design: 10 to 15 words).
- Nine cells on home and on /design. The H2 has a one-line lead (16 words) on home.

**F. Cross-link grid** ("Everything your site needs, built into Framer": the last content block on /agents, /design and /cms)
- Same frame as B: 1200 wide, radius 18, five columns of 240, two rows 138 tall.
- Cell: icon, title 15 / 20.25 white, one line 15 / 20.25 at 60% (6 to 8 words).
- Ten cells: the same set of product pages on every feature page, with the current page left out and another put in its place (/agents shows Design and AI; /design shows AI and Agents).
- Phone: one column, cells 118 apart.

**G. Compact list grid** ("The list goes on", /cms; "All the features you need…", /enterprise)
- Frame 1200 wide, radius 16. Five columns × three rows; cells 240 × 60; icon plus a name of 1 to 4 words. 15 items (/cms), 25 (/enterprise).
- /design has the same idea without a frame: 30 names in a plain list.

**H. Paragraph grid** ("Security built into every layer", /enterprise)
- Frame 1200, two columns of 600, three rows about 202 tall, hairlines.
- Cell: padding 30, icon, title 18 white with an arrow, three lines 18 / 24.3 at 60% (16 to 25 words).

**I. Proof: logos and outcomes**
- Story cards (home, /enterprise): cards 360 × 460, radius 18, padding 40, 10 apart, in a row that runs past both edges. A white logo (280 × 40) in the middle, "Read story →" at the bottom. No quote, no number. Eight cards. The H2 has "Read stories" at the right end of its line.
- Outcome row (/enterprise, under the hero): six columns 240 apart, each a logo then one sentence 15 / 20.25 at 60% (5 to 8 words), for example "Marketing team owns 90% of the site changes". It drifts sideways. No source is shown.
- Site gallery (home, /enterprise): tiles 700 × 450, radius 15, two rows drifting in opposite directions, eight logos over the lower row.

**J. Featured split card** (/academy)
- Frame 1200 × 450, radius 18. Left half: a still from the film. Right: duration, title 24 / 28.8 (8 words), four lines of 16 (27 words), "Watch video →".

**K. Media card grid and the "two big, rest small" index** (/academy)
- Small section label 18 / 24.3 (not an H2) on the left; "All basics →" on the right of the same line.
- 2 × 2 cards, 590 wide: still (about 16:9), then a tags line (muted), the title and the duration on one line. Four items.
- "Topics": two large cards (590 wide, a still, a category name, one line, a count), then the other eight topics in a framed 4 × 2 table (cells 300 × 60: name left, lesson count right).
- "Recently added": ten rows, each a small thumbnail beside tags, title and duration, two columns.
- A filter row under the H1: ten tabs (the active one filled) and a search field on the right ("Search all 109 lessons…").

**L. Comparison and plans** (/pricing)
- Plan cards: four columns of 300 inside one frame with hairlines. Each: name 18 white + a 3-word line at 60%, a rule, the price, a credits selector, a rule, 5 to 10 ticked lines, the button at the foot.
- Table: frame 1200, radius 16; a header row 64 tall that sticks while you scroll (plan name and price); one ungrouped row, then four labelled groups (14, 2, 6 and 3 rows); each row label is 14 white with a 14 muted line under it; rows about 80 apart.
- FAQ: H2 "FAQ" centred, then a 420-wide centred column of 11 questions (18 / 24.3) with their answers shown, not folded.

**M. Closing band** (/agents, home, /design, /cms)
- Centred H2 54 / 54 "Your next idea starts here" (5 words), 40 below it one input panel 586 × 186 (radius 12), four suggestion chips under it, and one quiet text link ("Start without AI →").
- The same band, word for word, on /agents, home, /design and /cms. /enterprise ends with a contact band; /pricing and /academy end on their content.

**N. Footer** (all)
- Six columns 207 apart (x120, 327, 533, 740, 947, 1153). Column title 14 white; links 14 at 60%, 27 apart. Two columns hold a second group lower down ("Business", "By Framer"). 96 links.
- Bottom bar: language, social marks, compliance marks, a live status line ("All services online"), copyright.
- Phone: two columns.

### 1.6 Media

| Page | Media | Ratio | Behaviour |
|---|---|---|---|
| /agents | 9 abstract gradient stills on the chapter cards; 8 films of a person at a desk | 0.82; 1.6 to 1.66 | films autoplay muted and loop as previews; a play button opens the full film |
| home | hero film 1200 × 674; product screens in cards; site gallery tiles 700 × 450; logos | 16:9; 1.56 | hero autoplays muted, loops; gallery drifts |
| /design, /cms | product UI built in HTML inside cards (tables, panels, charts) | — | small loops inside cells |
| /academy | film stills with duration | about 16:9 | film plays on click |
| /pricing | none | — | — |

There are almost no photographs. The visual is either the product itself, a person explaining it on film, or an abstract still that only marks a chapter.

### 1.7 Section order, page by page

| Page | Sections in order (what each is for) |
|---|---|
| /agents | Head + index grid of 10 (map of the page) → 9 chapter stacks (each: title card, film, 3 or 4 groups of 3 examples) → MCP chapter (5 examples) → toolkit bento (8 cells) → cross-link grid (10) → closing band → footer |
| home | Head + hero film → logo band → "how it works" (one big product visual, three steps) → feature stack (3) → ruled bento (9) → site gallery → story cards (8) → marketplace panel → closing band → footer |
| /design | Head → canvas visual → 4 sticky feature cards → 4 feature cards → ruled bento (9) → plain list (30 names) → cross-link grid → closing band → footer |
| /cms | Head + product screen → 12 customer links → "create, update, import" (5 steps, each a visual) → 5 team features → 8 details → compact list grid (15) → cross-link grid → closing band → footer |
| /enterprise | Head with 4 benefits + contact form → outcome row (6) → site gallery → "design to deploy" (3 features) → compact list grid (25) → paragraph grid (6) → story cards (8) → closing contact band (4 benefits) → footer |
| /pricing | Head + billing toggle → 4 plan cards → comparison table (26 rows in 4 groups) → note → FAQ (11) → footer |
| /academy | Head + lead + 10 filter tabs + search → featured film → "More basics" (4) → Topics (2 big + 8 in a table) → Recently added (10) → footer |

### 1.8 What changes on phones

- Margins drop from 120 to 20; section padding from 120 to 60.
- H1 54 → 36, H2 44 → 28 (24 on /agents), the closing H2 54 → 36. Body sizes do not change.
- Grids fold: index grid 5 → 2 columns; cross-link grid 5 → 1; paragraph grid 2 → 1; footer 6 → 2.
- Sticky behaviour is switched off on /agents; the deck becomes a plain column of cards 10 apart.
- Secondary buttons are hidden; list rows clamp to two lines; one item is dropped from groups of four.
- Sideways rows (story cards, gallery) stay sideways and swipe.

---

## 2. How Framer groups, presents and repeats

### 2.1 Grouping

- **A page is a set of named chapters.** /agents has nine, named by task ("Update your existing site", "Style your site"). The index grid under the H1 lists them, so the page's table of contents is its first visual.
- **Each chapter splits into two to four labelled groups.** /agents: 9 chapters, 29 groups. Labels are two or three plain words ("Content updates", "Layout changes", "New sections").
- **Each group holds three items.** 26 of the 29 groups on /agents hold exactly three (two hold four, one holds five). On phones the fourth item is dropped.
- **Breadth gets a grid of ten; depth gets a stack.** "Everything your site needs" is 10 cells (5 × 2). Bentos have 9 cells. Long lists (15, 25, 30 names) go into a compact grid with no descriptions.
- **Two big, the rest small.** /academy Topics: two featured cards, then the other eight as a table. Home: three deep feature cards, then nine bento cells.

### 2.2 Presentation

- **Headline first, two lines, under ten words.** H1s are 5 to 11 words; H2s 2 to 12 words, set on two lines. No eyebrow labels anywhere.
- **Very little text per section.** A chapter has one line of 18 to 20 words. A feature card has 20 to 35 words. A cell has 6 to 8. Pages with no lead under the H1 are the norm.
- **Media carries the meaning.** On /agents each chapter is about 20 words of prose against a 480-tall film and three 480-tall cards. On home the visual is about 80% of each section's height.
- **One action per section, at the right end of the title line** ("Start with agents", "Read stories", "See Framer sites", "All basics →"). Hero: one strong button and one quiet one.
- **Captions sit inside the media, at the bottom left.** Title cards, feature cards, bento cells and the gallery all put their words at the bottom left of the box.
- **Lists are rows under hairlines, inside one frame.** The frame belongs to the group, not to each item.

### 2.3 Consistency across pages

These repeat on every product page, in the same place:
1. The page head (H1 at y164, buttons 25 below).
2. The same type scale and the same 1200 container.
3. The cross-link grid (the same ten product pages, minus the current one) as the last content block.
4. The closing band, word for word.
5. The footer.

Between pages only the middle changes, and the middle is built from the same dozen blocks (B to L).

---

## 3. Principles for RSSB

1. **Put the map first.** Under a hub or catalogue page's title, show a grid of its sections or items as links. Evidence: /agents index grid, ten cells, y381.
2. **Group in threes, label each group in two or three words.** Evidence: 26 of 29 groups on /agents hold three items.
3. **Breadth in a grid of up to ten, depth in a stack.** Evidence: cross-link grid (10), bentos (9), chapter stack (/agents), feature stack (home).
4. **Two big, the rest small.** Feature two items large; list the rest compactly. Evidence: /academy Topics, home feature stack then bento.
5. **Titles on two lines, nothing above them.** No eyebrows. Section titles 480 wide at most. Evidence: every H2 measured is 270 to 530 wide.
6. **One line of text per section, then media.** A section's own words: 20 to 30. Evidence: /agents chapters (18 to 20 words), home feature cards (20 to 35).
7. **Words at the bottom left of the media they describe.** Evidence: /agents title cards, home feature cards, bento cells.
8. **One action per section, on the title line.** Evidence: home, /enterprise, /academy.
9. **A list is hairline rows in one frame.** Never a card per item. Evidence: /agents group cards, cell grids, /pricing table.
10. **Every page ends the same way:** cross-links, then the closing band, then the footer. Evidence: /agents, /design, /cms.
11. **Same rhythm everywhere:** 1200 container, the page title at the same height, one section spacing, three text sizes below the headlines. Evidence: all seven pages.
12. **Phones get the same structure, folded.** Grids fold to one or two columns, extras drop, nothing new is added. Evidence: §1.8.

---

## 4. Block kit for RSSB

Twelve blocks. Sizes are Framer's measurements translated to RSSB tokens (`app/globals.css`, `tailwind.config.ts`, the design-system preset). Spacing tokens available: 2, 4, 8, 12, 16, 24, 32, 40, 48, 64. Radius tokens: sm 4, md 8, lg 12, xl 16. Type: `text-site-*` (BRIEF §5) and the design system's `highlight-medium` 18 / 24, `content-regular` 16 / 24, `caption-regular` 14 / 20.

Common translations used below:

| Framer | RSSB |
|---|---|
| Container 1200, margins 120 / phone 20 | `--site-container-content` 1200; gutters 24, 16 below 640 (brief) |
| Section padding 120 / phone 60 | 120 = `calc(var(--rssb-space-48) * 2 + var(--rssb-space-24))`; phone 64 (`--rssb-space-64`). See Conflicts 6 |
| Title to content 40 | `gap-40` |
| Card gap 10 | `gap-8` (10 is off the 4px grid) |
| Card padding 30 / phone 20 | `p-32` / `p-24` |
| Cell padding 20 | `p-24` |
| Radius 15 to 25 | `rounded-xl` 16 for every frame and card (one radius; the design system has no 24) |
| H1 54 / 54 | `text-site-h1` 56 / 60 (40 / 44 on phones) |
| H2 44 / 48.4 | `text-site-h2` 40 / 44 (32 / 36), `max-w` 480 |
| Chapter title 34 / 37.4 | `text-site-h3` 28 / 32 |
| Card title 18 / 24.3 | `text-highlight-medium` 18 / 24 (renders Semibold) |
| Small title and line 15 / 20.25 | `text-content-regular` 16 / 24 (RSSB's smallest body size stays 16) |
| Muted 60% | `text-secondary` (light) / the dark theme's secondary on `bg-site-dark` |
| Hairline 10% white | `border-default` (light) / `border-guide-divider` (dark) |
| Accent #0099ff | `primary` indigo, on the one primary action only |

### K1. Page head
- **Anatomy.** H1 (two lines), optional lead `text-site-lead` (one sentence, about 20 words, 640 wide at most), at most one primary and one secondary button 24 below. The first visual 48 below the buttons. On phones the secondary button moves under the first visual or drops.
- **Sizes.** H1 starts at the same height on every page (one value for the top padding under the bar). `gap-24` H1 → buttons, `gap-48` → visual.
- **Holds.** Every page. Scheme pages: name + outcome (`schemes.ts` `outcome`); portals: name + summary; services: the task title + one line.

### K2. Index grid (the map)
- **Anatomy.** One hairline frame, `rounded-xl`, 1200 wide. Cells in columns of 240 (5 across) or 400 (3 across), `p-24`. Cell: name `text-content-regular` primary + one line `text-secondary`. No icons (see Conflicts 2). Each cell links to a section on the page or to a child page.
- **Phone.** 2 columns; at 10 items, 2 × 5.
- **Holds.** Schemes overview (6 schemes, 3 × 2, pictograms allowed here: it is one of their four places); services hub (the three audiences' top tasks); life-moment pages (six moments); help centre (topics); impact (its five areas). Lines come from `site-settings.ts` menu descriptions ("A monthly income from 60", "14 weeks of paid leave", …).

### K3. Chapter stack
- **Anatomy.** Desktop ≥1024: left column 392 wide holding a title card (`rounded-xl`, 480 tall): a photo or, on a scheme or audience hub, its pictogram on flat indigo; the chapter title `text-site-h3` and one line (≤ 25 words) at the bottom left. The title card sticks at `top: calc(var(--site-header-height) + var(--rssb-space-48))` while the right column scrolls. Right column 800 wide: an optional film card (poster, plays on click), then group cards (`rounded-xl`, `p-32`): a group label `text-highlight-medium`, then three ruled rows (56 tall for one line, 80 for two), each a link with an arrow. Cards `gap-8`. Chapters `gap-24`. No stacking overlap, no dimming.
- **Phone.** No sticky. Title (as an image card, 4:3), then the groups, one column.
- **Holds.** Audience hubs (Individuals: "Contributions", "Pension", "Health", "Savings" chapters, each with its tasks from `services.ts`); the services hub; a scheme's "What you get" (benefits grouped in threes from `schemes.ts`).

### K4. Feature row with media card
- **Anatomy.** One media card 928 × 640 (`rounded-xl`, `p-8`) holding a product screen in a hairline frame, with the caption inside at the bottom left: name `text-highlight-medium`, then two or three lines `text-content-regular` muted (20 to 30 words). Beside it a 264 × 640 panel: who it is for, one dated figure with its stamp, and "Sign in to …" as the one action. Rows `gap-64`. Phone: media 4:3, then the caption, then the panel as rows.
- **Holds.** The four portals (`portals.ts`: name, summary, url) on the homepage and the portals overview. Figures: Ishema F-18 (21,846 employers, Dec 2025) and IMP-ISH (23 → 2 steps, May 2025); Kwivuza F-19 (23 days, FY2024/25); EjoHeza F-16 (4.7 million registered, 11 Dec 2025); Imisanzu has no dated figure in the content (flag).
- **Gap.** Real signed-in portal screens do not exist yet; today's screens are design-system examples with made-up data (HANDOVER).

### K5. Ruled bento
- **Anatomy.** One hairline frame 1200, `rounded-xl`, columns of 400, cells 240 or 480 tall, some spanning two columns. Each cell: a visual (a figure, a photo, a chart from the existing chart components) and a caption at the bottom left in the "**Name.** one line" pattern: the name primary, the line secondary, 10 to 15 words. A figure cell shows the value `text-site-figure`, its label, and the source stamp under it.
- **Phone.** One column, cells keep their order.
- **Holds.** Investment on the homepage and the investment hub (F-01, F-02, F-09, the KCC photo, the portfolio logos); a scheme page's "In numbers" (e.g. pension: PEN-01, PEN-02, F-21); key figures by area (`impact.ts`).

### K6. Cross-link grid (page foot)
- **Anatomy.** Same frame as K2: five columns of 240, rows about 136 tall, name + one line. Ten cells. The same ten on every page of a section family; the current page's own cell is left out and replaced by its parent.
- **Phone.** One column.
- **Holds.** The site's ten doors: Schemes, Services, Portals, Life moments, Impact, Investment, Stories, News, Publications, Help. One-liners from `site-settings.ts` and section leads. Replaces today's `CrossLinks` block on every page.

### K7. Compact list grid
- **Anatomy.** Hairline frame, five columns × n rows, cells 240 × 56, a name of 1 to 6 words, no description, each a link. Phone: one column of 56-tall rows.
- **Holds.** "All services for employers" (14 tasks in `services.ts`), "All services for health facilities" (8), the full list on the services hub (41), the laws list on publications (names only).

### K8. Proof row
- **Anatomy.** Four columns of 300 under one hairline (no frame, no drift). Each: the figure `text-site-figure`, a label `text-content-regular` (≤ 10 words), and the source stamp `font-mono text-site-stamp` under it. Phone: 2 × 2, then 1 × 4 below 390 if labels wrap past three lines.
- **Holds.** Homepage proof (F-01, F-13, F-10, F-24), scheme "by the numbers", portal impact (IMP-ISH, F-19, MAT-01), investment.
- This is Framer's outcome row with RSSB's stamp added. It never moves.

### K9. Featured split card
- **Anatomy.** Frame 1200 × 448, `rounded-xl`. Left 600: a photo or video poster (play button; YouTube loads on click). Right, `p-48`: date and topic (caption muted), title `text-site-h3`, up to four lines, one link. Phone: media on top, 16:9.
- **Holds.** The featured story (S-11 Pierre Celestin, RSSB video `wY-q77l9OB4`, 11 Feb 2025); the latest annual report on publications; the CEO message in Trust; a project page's top news.

### K10. Media card grid with a section label
- **Anatomy.** A small label `text-highlight-medium` on the left and "All … →" on the right of the same line (this replaces an H2 on resource pages). Cards in two columns of 592: still (16:9, `rounded-xl` on the image only), then a muted line (topic · date), the title, and for films the language. Phone: one column.
- **Holds.** Stories hub (S-10, S-11, S-13, I-01, I-02), the RSSB video list (`docs/VIDEOS.md`: Ishema tutorials, RSSB Connect EP1, EjoHeza EP1, the two pensioner films), news.

### K11. Comparison table
- **Anatomy.** Frame 1200, `rounded-xl`, a header row 64 tall that sticks while the table scrolls, rows in labelled groups, each row a label + a muted line, values right-aligned and tabular. Phone: the first column sticks and the table scrolls sideways, or each column becomes its own list.
- **Holds.** Schemes compared (who it covers, who pays, rate, portal) from `schemes.ts` rate tables (`pension-rates` etc.) and `contribution-rates`.

### K12. Closing band
- **Anatomy.** Centred `text-site-h2` (≤ 6 words), 40 below one search field (the design system's), then one quiet line "Popular" with four text links, then one quiet link to the free line. On `bg-site-dark`. Padding 120 top, 144 bottom (`calc(var(--rssb-space-48) * 3)`); phone 64.
- **Holds.** "What do you need to do today?" (`homepage.ts` `hero.searchLabel`, no longer used by the hero), the five popular tasks in `homepage.ts` `hero.tasks`, the toll-free 4044 from `site-settings.ts`. The same band on every page, before the footer; it replaces the help band's three cells.

Not new blocks: the footer already follows Framer's six-column link grid in spirit; keep it and its bottom bar (government line, language, legal).

---

## 5. Page by page

Each line: block (from §4) → content. "Gap" marks what we do not have. Nothing below needs a new fact.

### Homepage
See §6.

### Schemes overview (`/schemes`)
1. K1 head: `schemes.ts` overview heading and its lead (line 1285).
2. K2 index grid, 3 × 2: the six schemes, pictogram, name, outcome, grouped under three column labels: Retirement and savings (Pension, EjoHeza), Health (RAMA, Mutuelle de Santé), Family and work (Maternity leave, Occupational hazards).
3. K11 comparison: who each covers, who pays, the rate, the portal ("Who each scheme covers, who pays, and where to start", line 1301).
4. K3 one chapter: "Start from who you are, or from what is happening in your life" (line 1398): three audiences and six life moments as groups of three.
5. K6, K12, footer.

### Scheme page (`/schemes/[slug]`, six)
1. K1 head: name + outcome; actions: the main task (e.g. "Check my contributions") + "How to join".
2. K8 proof row: the scheme's dated figures (pension PEN-01, PEN-02, F-21; RAMA MED-01 to MED-04; Mutuelle F-10, MUT-01, MUT-2003; maternity MAT-01, MAT-02; EjoHeza F-16, F-17).
3. K3 chapter stack "What you get": the benefits already in `schemes.ts` (pension: old-age, invalidity, survivors), each a group of three rows. Title card: the scheme's hero photo (stand-in, CREDITS.md).
4. K11 rates table (`pension-rates` and the other rate tables).
5. K9 proof: the scheme's film (pension: Pierre Celestin; RAMA: RSSB Connect EP1; EjoHeza: Iteganyirize EP1). Gap: maternity, occupational hazards and Mutuelle have no consented story; Mutuelle shows the coverage trend (MUT-2003 → F-10) instead.
6. Documents and FAQ (existing blocks, inside one frame each).
7. K6, K12.

### Service page (`/services/[audience]/[slug]`, 41)
Reading-column page; Framer's /academy lesson page is the model, not /agents.
1. K1 head: task title, one line, one action (the portal), the at-a-glance facts (where, how long, cost) as one row under it.
2. Steps (existing numbered list: real instructions keep numbers).
3. K10 the tutorial film where one exists (Ishema: `kattH7K9e1s`, `YPPpCRcZI7I`, `i2Hpie09WIQ`; Kinyarwanda only, flag).
4. FAQ, then K7 "Other services for employers" (the audience's list), K12.

### Services hub (`/services`)
1. K1 head + the existing task filter.
2. K2 index: the three audiences, each a cell with its top three tasks.
3. K3 one chapter per audience: Individuals 19 tasks, Employers 14, Health facilities 8, in groups of three to five. Proposed group labels, made from the existing task titles (no new facts): Individuals: Your number and details · Contributions · Pension · Health cover · Savings. Employers: Register · Declare and pay · Certificates and compliance · Claims · Ishema users. Health facilities: Partnership · Patients and care · Getting paid.
4. K6, K12.

### Portal page (`/portals/[slug]`, four)
1. K1 head: name, summary, "Sign in" + "How it works".
2. K4 one media card: the portal's screen. Gap: real signed-in screens.
3. K8 proof: IMP-ISH, F-18 (Ishema); F-19 (Kwivuza); F-16, F-17 (EjoHeza); Imisanzu: none dated (gap).
4. K3 chapter stack "What you can do": the portal's tasks from `services.ts`, three per group, the tutorial film as the chapter's film card (Ishema has three).
5. Existing before/after and support lines; K6, K12.

### Portals overview and phone page
- Overview: K1 → K4 × 4 (the homepage portals block at full size) → existing milestone line ("Each portal took one paper process online") → K6, K12.
- Phone and USSD: K1 → K7 of codes (four tasks and their codes; mono for codes only) → K12.

### Life-moment page (`/life/[slug]`, six)
1. K1 head with the moment's photo.
2. K2 index: the six moments, the current one marked (replaces the moment nav).
3. "What covers you": three schemes as ruled rows (existing cover rows).
4. "What to do, in order": numbered steps (real steps).
5. K9 a story where one exists (Retiring: Kankindi, Pierre Celestin). Gap: no consented stories for having a baby, hurt at work, saving on your own, losing a loved one.
6. K6, K12.

### Audience hub (`/individuals`, `/employers`, `/health-facilities`)
1. K1 head with the audience pictogram (one of the four places).
2. K2 index of its chapters.
3. K3 chapter stack: "What members come to do" / "Everything you do for your staff" / "What your staff do in Kwivuza" (`audiences.ts`), in groups of three.
4. K4 "Your portal is …" (one card).
5. "What's changing for you": the dated items already in `audiences.ts`.
6. K9 video band (Employers: "One declaration instead of one per scheme"; Individuals: "A pension paid every month"; Facilities: "Paid in weeks, not months").
7. Rights and duties (two columns of ruled rows), FAQ, K6, K12.

### Impact, investment, key figures, projects
- Impact hub: K1 → K8 (four headline figures) → K2 index of its areas (investment, key figures, projects, stories) → K5 bento of one figure per area → K6, K12.
- Investment: K1 → K8 (F-01, F-02, F-09, F-07) → K5 bento: allocation (F-08 stacked bar), growth chart, KCC photo, landmark projects → company logos as a K7-style frame (logos, no grey tiles) → "How we invest" and governance as two text columns → K6, K12. Gap: RSSB's own photographs of Vision City, Heza Estate, Kigali Golf, Inyange, Ruliba.
- Key figures: K1 → K2 index of the figure areas (`impact.ts`) → one K8 row per area, every figure stamped → series tables → K6, K12.
- Project (`/impact/projects/[slug]`, four): K1 with a notice → K8 (PEN-RATE for the pension reform) → "What changes for you" as three columns (one per audience) → timeline → documents, FAQ → K6, K12.

### Stories and story
- Hub: K1 → K9 featured (S-11) → K10 the other stories (S-10, S-13, I-01, I-02) → K8 proof strip → K6, K12. Gap: only five stories; no consented member stories beyond the two pensioner films.
- Story: reading column (existing), with a K9-style poster for the film and K8 for its figures; ends with K10 "More stories", K12.

### News and article
- News: K1 → K9 the latest item → K10 two-column list (date · topic, title) with the existing filters → K12.
- Article: reading column; ends with K10 "More news", K12. Gap: only two news items have a photo.

### Publications
K1 → K9 the latest financial statements (news: "Financial statements for 2024/25 are published", Sep 2026) → library in one frame with hairline rows (existing) → K7 laws → K6, K12. Gap: documents behind rssb.rw sign-in; hosted PDFs needed (ASSETS-TODO).

### About, history, leadership, governance, careers
- About: K1 → mission, vision and values as three columns → K5 bento (history milestone, leadership photo, audit F-23, governance) → K2 index of About pages → K6, K12.
- Leadership: K1 → portrait grid (existing) → K12.
- Governance and trust: K1 → K8 (F-23) → K3 chapters: board, audit, data, complaints, fraud → K12.
- History: K1 → the existing giant-year timeline → K12.
- Careers: K1 → K3 "How we hire" (four steps already in `about.ts`) → K12.

### Help centre and contact
- Help: K1 with the search → K2 index of help topics (the two biggest as K9-size cards, the rest as a table: Framer's "two big, rest small") → FAQ → contact block in one frame → K12 is the page itself, so it is left out.
- Contact: K1 → three columns: call (4044), visit (head office, Gasabo service centre), write → K12 left out. Gap: branch list and opening hours (Q-02).

---

## 6. Homepage below the hero

The hero stays as built (owner's design). Today the page runs: proof strip → audience switch → schemes → lifeline → portals → stories → investment → trust → news → help band. Framer's home runs: hero film → proof (logos) → how it works in three → deep features (3) → breadth bento (9) → proof (sites, stories) → catalogue → closing band → footer. The proposal keeps RSSB's content and order of ideas and rebuilds each section from the kit, so the page alternates map, depth, proof and breadth.

| # | Section | Block | Real content | Notes and gaps |
|---|---|---|---|---|
| 1 | RSSB in four figures (title hidden) | K8 proof row, 4 across, on the light surface right under the hero fade | F-01 Rwf 3.9 trillion, assets under management, 30 Jun 2026 · RSSB. F-13 12 million+, members across all schemes, Undated · rssb.rw. F-10 88.3%, population covered by Mutuelle, FY2024/25 · RSSB. F-24 62+, years of social protection, 2026 · RSSB | Framer puts proof straight after the hero. **Gap:** F-13 has no date; its stamp reads "Undated". Ask RSSB for a dated member count or swap in F-14 (853,000 pension and occupational hazards members, FY2024/25) |
| 2 | Start with who you are | K2 index grid, 3 columns of 400, one per audience, each cell: name, one line, then three ruled task links and "All services for …" | Individuals: Check my contributions · Get an RSSB number · Pay for Mutuelle. Employers: Declare and pay · Create RSSB numbers for new employees · Get a clearance certificate. Health facilities: Check patient eligibility · Invoice RSSB · Become an RSSB partner facility (all from `services.ts`) | Replaces the audience switch's tabs with one view of all three: Framer shows the map, not a switch. Groups of three |
| 3 | The six schemes RSSB runs | K5 ruled bento, 3 columns × 2 rows, each column under its group label | Retirement and savings: Pension ("A monthly pension for life from 60…"), EjoHeza. Health: RAMA, Mutuelle de Santé ("Care from Rwf 200 a visit…"). Family and work: Maternity leave, Occupational hazards. Pictogram, name, `outcome` from `schemes.ts`. Action on the title line: "Compare the schemes" | Pictograms stay (one of their four places). Same content as today, now one framed object with hairlines |
| 4 | RSSB at every stage of life | The lifeline (kept: it is this template's own shape, AUDIT 21), cards 360 × 460 in a sideways row like Framer's story cards | Six moments from `life-moments.ts`: Starting work, Having a baby, Hurt at work, Saving on your own, Retiring, Losing a loved one; each with "What covers you" | The brief's organising story. No change of content |
| 5 | RSSB's four online portals | K4 feature rows, four, each a media card with the caption inside and a side panel | Imisanzu, Ishema, Kwivuza, EjoHeza: `portals.ts` summaries; panel figures IMP-ISH 23 → 2 (May 2025), F-19 23 days (FY2024/25), F-16 4.7 million registered savers (11 Dec 2025); "Sign in to …" | **Gap:** real signed-in screens; Imisanzu has no dated figure. Media today: the hero's screen recordings of design-system examples (made-up data) |
| 6 | Members, pensioners and the companies RSSB invests in | K9 featured split card + two K10 cards | Featured: S-11 Pierre Celestin, retired NGO worker, RSSB video `wY-q77l9OB4`, 11 Feb 2025, with F-21 (~Rwf 33,000 minimum pension, 2026). Cards: S-10 Kankindi, retired teacher (`ztOBk10428I`); S-13 Inyange Industries, revenue Rwf 68.9 billion in 2025 (IGIHE), up from Rwf 28 billion in 2021 | **Gap:** no consented stories for maternity, work injury, an EjoHeza saver or a facility (Q-03). The two portraits are stand-ins without consent (HANDOVER) |
| 7 | Where members' contributions are invested | K5 ruled bento: one large cell (F-01 with the KCC aerial photo), two figure cells (F-02 12.8% return, FY2025/26; F-09 ~90% invested in Rwanda, Sep 2025), one row of six portfolio logos (Inyange, Bank of Kigali, MTN Rwanda, Zipline, Katapult, TDB) | Lead from `homepage.ts` (investment). Action on the title line: "How RSSB invests" | Every figure keeps its stamp. **Gap:** RSSB's own landmark photos; confirmed current portfolio list (Q-20) |
| 8 | Who leads RSSB, and who checks its accounts | K9 split: left the CEO portrait, right the audit figure F-23 "Unqualified", RSSB's first, FY2024/25 · RSSB results, the line "RSSB's accounts are audited by the Office of the Auditor General", link "Governance and trust" | `homepage.ts` trust, `about.ts` CEO | **Gap:** a plain CEO portrait without the baked-in arc, confirmed current |
| 9 | Latest from RSSB | K10, three rows with date and topic | "Employers now declare pension and work-injury cover separately" (Nov 2026); "Financial statements for 2024/25 are published" (Sep 2026); "RSSB buys BK General Insurance" (1 Sep 2026). "All news →" on the title line | Upcoming items (1 Jan 2027 rate rise) stay out of this list, as today; it is the menu's dated "Latest" |
| 10 | Everything RSSB does | K6 cross-link grid, ten cells | Schemes, Services, Portals, Life moments, Impact, Investment, Stories, News, Publications, Help, with the one-liners in `site-settings.ts` | New on the homepage; the same grid ends every page |
| 11 | What do you need to do today? | K12 closing band on `bg-site-dark` | Search; Popular: Check my contributions · Get an RSSB number · Pay for Mutuelle · Apply for a pension · Declare and pay; "Call 4044 for free" | Replaces the help band's three cells. Then the footer |

Rhythm: map (2) → breadth (3) → story (4) → depth (5) → proof (6, 7, 8) → news (9) → map (10) → action (11). No two neighbouring sections share a shape. Text stays at one line per section; the visuals carry the rest.

---

## 7. Conflicts with BRIEF.md and AUDIT-UNSLOP.md

| # | Framer does | The brief or audit says | Recommendation |
|---|---|---|---|
| 1 | Lists and grids sit inside one hairline frame with rounded corners (index grid, cross-links, compact list, plans, table) | BRIEF §5 Boxes: lists are ruled rows or plain columns; boxed card only for a separate object. AUDIT 3, 24 | Allow **one frame around a whole grid of cells** when the grid is one object (K2 index, K6 cross-links, K7 compact list, K11 table, K5 bento). Never a card per item; inside, hairlines only. Ruled lists in running text (steps, documents, FAQ) stay unframed. Needs the owner's yes |
| 2 | A line icon in every cell | BRIEF §5: icons only where they do something. AUDIT 8 | No icons in cells. Name + one line. Pictograms only in their four places |
| 3 | Abstract gradient stills on chapter cards; glowing UI art | BRIEF §5: no gradient on the site's own surfaces except the hero; no glows | Chapter cards use a real photo, or the pictogram on flat indigo on hubs. No gradient art |
| 4 | Autoplay looping films, drifting galleries and outcome rows, shimmer, word-by-word blur, fade-and-rise on scroll | BRIEF §5 Motion: nothing loops (hero excepted), no scroll entrances; §7 video is a poster that loads on click. AUDIT 18 | Keep the brief. Films: poster + play. Proof rows: static. No entrance animations. Hover stays a quick colour change |
| 5 | Sticky chapter title cards on /agents, cards stacking over each other | Brief is silent on sticky; it bans parallax and scroll entrances | Allow the sticky title card at ≥1024 only (positioning, not animation). No overlap, no dimming. Off on phones, as Framer does. Owner to confirm |
| 6 | Section padding 120 (240 between contents); phone 60 | BRIEF §5 Space: 96 (64 below 768) | Move to 120 desktop, keep 64 on phones, as one token (`--site-section-space`). The extra air is most of Framer's calm. Needs the brief changed |
| 7 | Outcome lines with numbers and no source ("Homepage conversions increased by 35%") | BRIEF §2 Signature: every figure carries its date and source | **Source stamps stay under every figure.** K8 and K5 figure cells always show the stamp. No figure without one |
| 8 | Suggestion chips in the closing band; filter tabs | BRIEF §5: pills only for real controls; AUDIT 10, 15 | Closing band: "Popular" + text links, not chips. Filters that toggle (news, services, publications) may keep the pill |
| 9 | The same chapter shape nine times in a row (/agents) | BRIEF §5 Layout habits: vary section shapes; never three identical card grids in a row. AUDIT 11 | Allow a repeated chapter on catalogue pages (services hub, audience hubs) because it is one block listing one kind of thing. Everywhere else keep the rule |
| 10 | Equal cells in the cross-link grid | AUDIT 11: no grids of equal cards | K6 is a framed table at the page foot, not a card grid; allowed once per page, last |
| 11 | H1 and H2 at weight 500 with −0.04em tracking | BRIEF §5 Type: Selawik Semibold, tracking −0.01em at most | Keep the brief. Take the two-line headline width, not the tracking |
| 12 | Body 14 and 15 | PATTERNS: RSSB's smallest body is 16 | Keep 16; 14 for captions and meta only |
| 13 | Radii 8 / 10 / 15 / 18 / 25 | BRIEF §5 Shape: controls 8, cards 16, large media 24 | Use 16 (`rounded-xl`) for every frame and card, 8 for controls. The design system has no 24 token; drop it from the brief rather than add an arbitrary value |
| 14 | One dark page, no light sections | BRIEF §5: light sections with solid indigo bands | Keep RSSB's light and indigo. Framer's continuity comes from rhythm, which we copy |
| 15 | "NEW" tags in the footer and menus; uppercase | BRIEF §5: no badges, sentence case | Leave them out. The menu's dated "Latest" item already shows what is new |
| 16 | FAQ answers shown open in a centred 420 column | Brief silent; the design-system accordion is in use | Keep the accordion on long FAQs (pension has many); show answers open when there are four or fewer |
| 17 | Section titles with no lead; prose of 20 words per chapter | BRIEF §4: feature blocks 20–30 words | No conflict. Trim leads that repeat the title |

---

## 8. What not to copy

- Framer's black page and its grey surface steps. RSSB stays light with solid indigo bands, and the Ishema fade in the hero only.
- GT Walsheim, Inter, −0.04em tracking, weight 500 headlines. RSSB is Selawik, Semibold, −0.01em at most.
- The blue accent #0099ff.
- Abstract gradient and glow imagery, presenter films shot at a desk, AI chat mock-ups, prompt rows with copy buttons, the "Ask the agent" input.
- Marquees, autoplay loops, blur-in headlines, scroll entrances, stacking decks.
- "NEW" badges, uppercase labels, cookie-banner styling, the compliance-badge row.
- Product-sales tone: "world-class", "standout", "Not just vibes". RSSB's voice is steady, generous and exact.

We take: the page as named chapters, the map under the title, groups of three with short labels, breadth in a ten-cell grid, two big and the rest small, two-line titles with nothing above them, one line of text per section, words at the bottom left of the media, one action on the title line, hairline rows inside one frame, the same page foot everywhere, one rhythm, and phones that fold the same structure.
