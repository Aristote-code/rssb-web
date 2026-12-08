# RSSB public website — design brief

The single source of direction for everyone building this site. Read it before any task. Where it conflicts with a task spec, the spec wins; where it conflicts with the RSSB design system, ask the orchestrator.

## 1. Why the site exists

The current rssb.rw says little about what RSSB does. RSSB runs six schemes for 12 million+ people, four digital platforms, and Rwanda's largest investment portfolio, and almost none of it is told well. The new site tells all of it, each thing on its own page and in context, and gets every visitor to their task fast.

Model: how Framer presents everything it has (features, customers, teams, stories, many page types, each with proof). RSSB is an institution, not a tool, so we borrow the presentation, never the tone of a software product.

## 2. Direction (five lines)

- **Product.** Rwanda's social security board: pension, health cover, maternity leave, work-injury cover and long-term savings for everyone in Rwanda, for life.
- **Character.** Steady, generous, exact.
- **World.** A lifetime in Rwanda: first job, family, health, work, retirement. Public record-keeping: contribution ledgers, certificates, dated statements. Kigali's built landmarks that members' money paid for.
- **Moments** (the only places with rich colour and material):
  1. Pictogram objects, one per scheme and audience (see §7).
  2. Real product screens of the four platforms, shown large.
  3. Photography of real people and RSSB-funded places.
- **Signature.** The source stamp. Every figure on the site carries its date and source in small mono text right under it ("30 Jun 2026 · audited"). No number appears without one. It is the visual form of "exact".

The idea that ties pages together: **"With you at every stage of life."** A lifeline from first job to retirement is the organising story of the homepage and the life-moment pages.

## 3. Decisions already made (do not reopen)

| Question | Decision |
|---|---|
| Stack | Next.js App Router, React 19, TypeScript, Tailwind CSS 3.4 with the RSSB preset, in `~/Documents/rssb-web` (standalone repo, design system copied in with `rssb init` / `rssb add`) |
| Content | Typed content layer (`lib/content.ts`) shaped like the Sanity schemas; seed content in the repo until a Sanity project exists |
| Languages | `/en` and `/rw`. English is complete. Kinyarwanda uses real human text where we have it and falls back to English; never machine-translate. French later; keep the routing ready for a third language |
| Theme | Darker and bolder: dark indigo hero, nav, footer and selected bands; light sections between them |
| Headlines | Serif (Newsreader) for display and section headlines only. DM Sans for everything else |
| Menu | Schemes · Services · Portals · Impact · Resources · About. "Portals" is the name for Imisanzu, Ishema, Kwivuza and EjoHeza (plain, and matches "Sign in") |
| Trust | Governance and trust lives under About and in the footer, plus a trust band on the homepage and the investment hub. Not a top-menu item |
| Service pages | Launch with the P1 single-task pages only. The rest are content entries added later on the same template |
| Portfolio | Company cards on the portfolio page at launch. No page per company yet |
| Diaspora, French | Later |
| Pictograms | One family. Interim: design-system two-tone icons in a designed tile. Target: 3D frosted-glass and indigo objects rendered in Blender, swapped in as image files when approved |
| Images | Real photographs. RSSB's own first, then free-licence photos of Rwanda. Every image is logged in `public/images/CREDITS.md`; credits are listed on /image-credits, never under the image. A wrong image is acceptable; an empty or labelled placeholder is not |
| Video | RSSB's own YouTube videos, shown as a poster that loads the player on click |
| Publishing | Local only. Local git commits as checkpoints. Nothing is pushed or deployed |

## 4. Voice and copy

- Plain words a member would use. "Check my contributions", not "Access contribution statements".
- Headlines 4–10 words, sentence case, no full stop, no exclamation marks. Feature blocks 20–30 words. Menu descriptions under 10 words.
- Say what RSSB does for the person, then how. Benefits before rules.
- Every figure has a date and a source (the signature). A change says what it compares to.
- No hype words (seamless, unlock, world-class, revolutionise). No claims we can't source. Never present a target as a result.
- Facts come only from `~/Documents/rssb-web-research/content/topics/**`. Never invent a fact, a quote, a name or a number. Items marked "needs check" there are marked `check: true` in the content and show a small marker in review mode (`?review=1`).
- Kinyarwanda and scheme names keep their own spelling: Mutuelle de Santé, EjoHeza, Imisanzu, Ishema, Kwivuza.

## 5. Visual system

Built on the RSSB design system (`~/Documents/rb-design-system`, rules in `AGENTS.md` and `DESIGN.md`). Semantic token classes only. No colour literals, no arbitrary values.

**Colour.** One neutral ramp (the design system's) and one accent (RSSB indigo, `primary`). Every dark surface (dark sections and heroes, help band and footer) is **one solid deep indigo**, `bg-site-dark` (`--site-dark` in `app/globals.css`, from the design-system token `bg-guide-pill`, primary-800, #1c1364), with the design system's dark theme (`data-theme="dark"`) on the same element. **No gradient on any of the site's own surfaces.** Two dark blocks that meet are set apart by a hairline. On dark the one primary action is the `on-brand` Button and quiet actions are `on-brand-ghost`. Pictogram tiles on light sections are flat in the same indigo; on dark there is no tile. The shell (the header bar once solid, its menus and the phone sheet) is the hero fade's top colour, **Ishema navy #051322** (`--site-shell`), so the bar joins the hero (owner's request, 7 Dec 2026; see Shell below). Semantic colours only carry meaning. No glows, no coloured shadows, no blobs. (The design system's own primary Button keeps its gradient: that is the design system's decision.)

**Type.** One family for the whole site: **Selawik**, Microsoft's open-source (SIL OFL 1.1) stand-in for Segoe UI, metric-compatible with it (owner's decision, 7 Dec 2026). RSSB's Ishema portal (ishema.rssb.rw) sets everything in Segoe UI, which is not licensed for websites; Selawik gives the site the same look legally. It is self-hosted from `public/fonts/selawik/` (credits and licence in `public/fonts/CREDITS.md`) and loaded by `lib/fonts.ts`; the design system's `font-sans` reads `--font-dm-sans`, which `app/globals.css` points at Selawik, so design-system components use it unchanged. Weights: **Regular 400** for body and UI, **Semibold 600** for headlines and medium emphasis (Selawik has no 500: the Semibold file is declared for 500 to 600, so every 500 renders as Semibold), **Bold 700** only where design-system components ask for it (Button labels, nav). JetBrains Mono stays for the source stamp and dial codes.

A small marketing layer on top of the design system, defined once in `tailwind.config.ts` (`theme.extend`) and nowhere else. Every size is Selawik (no family class needed):

| Class | Size / line | Use |
|---|---|---|
| `text-site-display` | 72 / 76, 600, tracking −0.01em | Homepage hero only (48 / 52 below 768) |
| `text-site-h1` | 56 / 60, 600, −0.01em | Page titles (40 / 44 below 768) |
| `text-site-h2` | 40 / 44, 600, −0.005em | Section headlines (32 / 36 below 768) |
| `text-site-h3` | 28 / 32, 600 | Card and row headlines |
| `text-site-figure` | 56 / 56, 600, −0.01em, tabular | Big numbers (Selawik has no `tnum` feature, but its Regular, Semibold and Bold digits share one width, so figures line up) |
| `text-site-lead` | 18 / 28, 400 | Lead paragraph under a headline |
| Selawik via design-system classes | 16 / 24 body, 14 / 20 small | All other text |
| `font-mono text-site-stamp` | 12 / 16 | The source stamp under a figure only |

Headline tracking stays between normal and −0.01em: Segoe-style faces look cramped any tighter.

**Mono is for the source stamp and for dial and USSD codes only** (`4044`, `*506#`). Eyebrows, audience labels, dates in feeds, captions, breadcrumbs and step numbers are Selawik in the muted role at the design-system small size (`text-caption-regular text-muted`). Numbered markers ("01 … 06") appear only on real step-by-step instructions.

Marketing text uses Regular 400 and Semibold 600 only; Bold 700 is for design-system component labels, never site copy. Sentence case. No uppercase tracked labels, no italics for emphasis. Numbers use tabular figures in one format (`Rwf 3.9 trillion`, `12.8%`, `30 Jun 2026`).

**Space.** 4px grid, design-system spacing classes. Container 1200 wide with 24 gutters (16 below 640). Section padding **120** top and bottom (64 below 768), one token, `--site-section-space` (was 96 until 8 Dec 2026). 12-column grid, 24 gap. Space inside a group is smaller than between groups. Measured reference values are in `~/Documents/rssb-web-research/reference/PATTERNS.md`; follow them where this brief is silent.

**Shape.** Design-system radii: controls 8; every frame and card 16 (`rounded-xl`). No 24: the design system has no such token (dropped 8 Dec 2026). Hairline borders from the token. Depth on dark from surface steps and hairlines, not shadows.

**Motion.** One easing and three durations, defined once. **No scroll entrances:** sections do not fade or rise as they enter. The only entrance is one short fade-and-rise of the hero (opacity and 8px translate, CSS, at load). Quick colour changes on hover; menus fade and rise 4px. Nothing loops. No parallax, no scale on hover, no layout properties animated. Everything is visible without scripts and respects reduced motion.

**Boxes and pills.** A boxed card is kept only for a separate object: a product screen, a video, a table, a chart, a search result, the featured story. A grid of cells that is one object (index grid, ruled bento, cross-link grid, compact list, comparison table) sits in **one hairline frame** with the card radius, hairlines inside, never a card per item (8 Dec 2026). Lists of schemes, tasks, steps, links and stories are ruled rows or plain columns under a hairline. A pill shape is kept only for a real control (a filter that toggles); tags (scheme, topic, status, audience, sector, integrations) are muted text. Product screens sit in a plain hairline frame with the card radius: no address bar, no grey tile behind them. Icons appear only where they do something (chevrons, search, external link, arrows, play, close, menu) and as the lifeline's nodes; never in grid cells.

**The homepage hero is the owner-designed exception** (7 Dec 2026, `docs/HERO.md`). It is the one place with a gradient and with continuous motion: one fade from Ishema's navy (#051322) through its muted purple (#2c2551) to white behind the whole hero (`--site-hero-fade`), centred words whose last word rotates in gold (life, your career, your family, your savings), and two full-bleed rows of media tiles that drift slowly in opposite directions (pausing on hover and focus, still with reduced motion; one swipeable row of stills on phones). The tile captions sit on a soft dark scrim, the only other gradient. Everything else in the hero keeps these rules: no pills, glows, badges or decorative icons, mono only for stamps, and the rest of the site stays solid indigo with nothing looping.

**Shell** (owner's request, 7 Dec 2026: "I would prefer this harvey.ai/solutions/technology header"). No top bar: the government line ("An official website of the Government of Rwanda", with the flag) is in the footer's bottom bar, the toll-free 4044 in the footer and the phone sheet, the language switch in the header. One fixed bar, **72 tall from 1024** (64 below), **full-bleed**: the logo 32 from the left edge (24 from 640, 16 on phones), the actions ending 32 from the right. The six menus are **centred in the viewport** from 1280 (between 1024 and 1280 they follow the logo, so they never meet the actions): 14px, muted at rest, white on hover and while open, 32 apart from 1440 (24 below), each with a **12px chevron 4 after the word** that turns up while its menu is open, and a 1px white rule flush with the bar's foot under the open one. On the right: search (icon), the language as a clear button with no border, the word then a globe, as on ishema.rssb.rw ("English", "EN" below 1280), opening the two languages (the page keeps its path), and **Sign in ⌄** as the one white button, opening the four portals with who each is for. The bar is clear over a dark hero until the page scrolls 80 and solid navy with a hairline otherwise and while any menu is open (the hairline is always there, clear, so nothing moves). **Mega-menus** (framer.com's, owner's request, 8 Dec 2026; the bar itself stays Harvey's): full-bleed navy panels under the bar with a hairline at the foot and no column dividers. Group columns are 220 wide, packed from the left, the first lined up with the logo: a 14px muted label, then the item names only (18/24 regular, 34 apart, no descriptions), muted on hover; a group's hub link ("All services for …") is its last row, small and muted with an arrow. On the right, ending at the bar's edge, the dated "Latest" item: the linked page's photo in a 100-tall bordered card with the title and date under it, or the title and date inside the card where there is no photo. The page behind an open menu is dimmed to black at 60%, with no blur. Menus open on click and on hover after 100ms, swap without a flash when the pointer moves to the next one, close on Escape (focus back on the trigger), on a click outside and when focus leaves; arrow keys move between triggers and inside a panel. Below 1024: the logo and Menu; the full-screen sheet holds the search, the six menus, Sign in, the language and the free line. Code: `components/site/shell/site-header.tsx`, styles under "Shell" in `app/globals.css`.

**Image credits.** No credit line under any photo. Every credited image the site uses is listed, by page, with author, licence (linked) and source on **/image-credits** (`app/[lang]/image-credits/page.tsx`, built by `lib/image-credits.ts` from `public/images/CREDITS.md` and the seeds), linked from the footer's legal line. CC BY and CC BY-SA ask for attribution: a new credited photo needs its row in CREDITS.md (the build fails if a credited image sits in a seed export the credits page has no page for). Source stamps under figures are not credits and stay.

**Section titles** (8 Dec 2026). Two lines at most, 480 wide at most, nothing above them (no eyebrow); one line of lead at most (20–30 words; drop a lead that repeats the title); the one action at the right end of the title line (under the title on phones). Captions sit inside the media, at its bottom left.

**Layout habits.** Long headlines align left. One primary and at most one secondary action. Split layouts give the visual at least half the width. Vary section shapes down a page; never three identical card grids in a row. Every page ends with onward links (no dead ends), then the footer, which lists the whole site.

## Design language, 8 Dec 2026

The owner rejected the first Framer-direction homepage (white page, grey hairline frames, outline buttons and underlined links in every card, plain stats, screenshots squeezed into frames, pictograms on tiles, group labels) as mediocre. Framer's page is black: its cells are black on black, its lines are 1.2:1 and unseen, and every cell holds a picture. RSSB's page stays white after the hero, so the language is translated as below. Binding for every page built from now on; measured reference in `~/Documents/rssb-web-research/reference/framer/2026-12-08/LANGUAGE.md`. Code: `components/site/blocks/`, styles under "Homepage blocks" in `app/globals.css`.

1. **No drawn outlines below the hero.** No border, hairline frame or ruled row on cards, cells, media or figures. Things are set apart by fill and by space. The only lines: a 1px ring of white at 8% on cards on the dark stage, and gaps. (Form fields and the design system's own controls keep theirs.)
2. **Every card is a picture.** Three surfaces only. *Picture*: a photo or a film poster fills the card; a navy mask (`--site-ishema-navy`, 88% at the foot, at least 72% for the caption's height, fading out above) carries a white caption at the bottom left. *Ink*: Ishema navy with one soft purple glow, holding a product screen, a pictogram or a big number, in white. *Tint*: the quiet grey (`bg-muted`, the nearest design-system step that reads on white) for text-only cells; a grid of tint cells is one clipped object with 2px page-white gaps, never borders.
3. **The whole card is the link.** Caption: the name and a small arrow svg ("Pension →"), 18–24px, plus at most one sentence at reduced contrast. No buttons, underlined links or link lists inside a card. Where a card holds a second control (a portal's "Sign in →", a film's play button), the main link is stretched over the card and the second control sits above it. Focus rings stay visible.
4. **One quiet action per section**, at the right end of the heading row, level with the H2: borderless, filled with the text colour at 6% (white at 10% on the dark stage), 36 tall, radius 8, a verb and a noun (`site-quiet-button`, an RSSB-GAP: the design system's Button has no such variant). No outline buttons and no arrow text links as section actions.
5. **Section head**: the H2 (two lines at most) at the left and at most one lead line in the secondary colour. No eyebrows, group labels or uppercase.
6. **Numbers are part of a picture**: large and white on a photo or ink (56 in cards, up to 104 in the numbers section), the label under them at reduced contrast. Never a plain number on white with a hairline.
7. **Source stamps stay, quiet**: one 12px line at about 60% of the text colour, "FY2024/25 · Source", under every figure. No icons, ticks or borders. It is still the signature (§2); it just stops shouting.
8. **Product screens are vignettes**: offset into their well, bleeding off one or two edges, clipped, faded with a mask at the bottom and right, with a soft deep shadow. Never shown whole, no device chrome except the existing `PhoneFrame`, which bleeds off the bottom.
9. **Radius**: cards 24 (`site-r-card`; the design system's scale stops at 16, so the marketing layer adds 24 from `--rssb-space-24`, an RSSB-GAP), inner media 16, buttons 8.
10. **Spacing**: sections keep `--site-section-space` (120 from 768, 64 below). Heading row to content 40. Card padding 24–32.
11. **Motion**: hover only. Picture cards scale their photo to 1.03 over 400ms on `--site-ease`; the arrow goes from 60% to full; tint cells step one grey darker; pictograms rise 2. Reduced motion turns it all off.
12. **Type** stays Selawik on the `text-site-*` scale. UI headings and button labels may be shortened in English; facts, numbers, names, dates and sources never change; Kinyarwanda only where the seed has it.

**What this supersedes.** §5 *Boxes and pills* (one hairline frame around a grid, ruled rows), §5 *Shape* ("no 24", hairline borders from the token), §6/§7 product screens "in a plain hairline frame", §7 pictograms "on a flat indigo tile on light" (on the homepage they now stand bare), §2's stamp "in small mono text" as a separate block (now the quiet line), and the proof row of figures under the homepage hero (its figures moved to "RSSB in numbers"). The rest of §5 stands. The dark band of the homepage is now the Ishema navy with the purple glow (`site-stage`, `site-closing`), not the flat indigo; other pages keep `bg-site-dark` until they are revamped.

**Inner pages, 8 Dec 2026 (rollout A).** The same language now runs on every page; code in `components/site/blocks/` and `components/site/sections/`, styles under "Blocks" and "Inner-page furniture" in `app/globals.css`.

- **Hero**: every page and area hero is the stage (`site-page-hero`: Ishema navy, purple glow from the top right). The breadcrumb is one quiet line with slash separators, the page's own name as its last crumb (no separate eyebrow). A scheme's or audience's pictogram stands bare above the H1; an overview's pictograms stand bare in a row under the lead. At most one white button (`site-solid-button`, the page's main task; a new-tab mark when it leaves the site) and one quiet button. A photo or a product screen hangs off the hero's foot into the white page (radius 24); a screen is a vignette in a lit well, never a long-masked white screen. Since rollout D no page uses a light hero: reference pages (contact, publications, laws, privacy, image credits, search, not found) are the stage too.
- **Notice bar**: the dated change under the hero is one tint bar (radius 16): kind and date at 14 in the secondary colour, the sentence in the primary colour, an arrow at the right, the whole bar the link.
- **Sections**: white by default. The grey `band` is only for a long reference block, and tint cells inside it turn white. Section head = the homepage's `BlockHeader` (`SectionHeader` re-exports it).
- **Tables**: one clipped radius-24 object (`DataTable`, a real `<table>` with a caption): the header row 14 in the secondary colour on the tint, body rows alternating white and a light tint, no lines; amounts right-aligned in tabular figures. A table of sentences keeps a readable width and scrolls sideways inside itself on phones with its first column held; the page never scrolls sideways. A chart sits in a tint card beside or above it, bars in brand indigo.
- **FAQ**: the design-system Accordion kept (keyboard and ARIA unchanged) and drawn as tint cells in one clipped object, 2px apart: the question at 16–18 in the primary colour, the chevron on the right, the answer in the secondary colour.
- **Lists**: steps, documents, tasks, news, stories and search results are tint rows or cells in one clipped object, each one link with "Name →" on its title, a meta line under it and the date on the right. Filters are quiet chips (`ChipFilter`, selected in ink with white text); multi-dimension libraries keep the design-system FilterBar; inputs keep the design-system field.
- **Numbers** are ink cards (`FigureCard`), 2–4 a row of equal height, value 44–56 white, label at 76%, the quiet stamp. **Doors** are picture cards with a photo, ink cards with a figure, tint cells without either. The featured story is the homepage's object (ink panel and film with the round play) on any page.
- **Article body** is the only place underlined links remain (`site-prose`); one column at 16–18, images radius 16 without a border.
- **Help band**: the closing band before the footer is the stage with three soft cards ("Call 4044 →", "All contact details →", "Go to the help centre →"), each one link. The homepage keeps its own closing band and hides this one.
- **Footer**: the same navy; the only rule is one line of white at 8% above the legal row.

**Reference pages, 8 Dec 2026 (rollout D).** Settled while finishing help, contact, careers, publications, laws, privacy, search, image credits and the not-found page:

- **Internal sources never show publicly.** A source that names an internal working note (Notion, a content-library `.md` file, "confirm still current") is left out of the public view and shown, marked, in review mode (`?review=1`). `isInternalSource` in `lib/review.ts`; `QuietStamp` and `ContactBlock` apply it. A cell whose source is hidden keeps the line's room (`site-stamp-slot`) so its neighbours stay level.
- **Popular tasks on the stage** are quiet chips (white at 10%, at most four, one row on desktop), never underlined links. Off the stage, in a start or empty state, they are white chips on a tint panel.
- **No control inside a card or panel**, empty states included: the one quiet button goes to the right of the heading row (search's "Go to the help centre", careers' "Vacancies on rssb.rw").
- **Legal text** (S43): the contents as a sticky tint list at the left from 1024 ("On this page"), the text in the 648 column, H2 at 24, body 18, plain disc bullets; no rules between sections.
- **Attribution links** in image credits are the one inline-link exception outside prose: link colour at rest, underline on hover only.
- **Not found** is the stage at the full first screen with the search and four soft doors; the footer's help band is left out there, so two dark bands never meet.

## Storytelling, gradients and pictograms, 8 Dec 2026 (late)

The owner, after seeing the rollouts: the site is good, but pages and sections are repetitive. What he likes in Framer is the variety (each page approaches its subject in its own way), sections that tell a story and slide into each other, and gradients and pictograms used in the right place at the right time. Explain the schemes properly, how they help. A picture that does not earn its place is removed or replaced, not kept for the sake of it. First applied to the schemes overview and the pension page (spec: `.claude/orchestration/2026-12-08-storytelling/spec-schemes-showcase.md`); the rest follows once he has seen it.

1. **Each page tells its own story.** A page is a sequence of answers in the order a reader asks them, not one template filled in. Sibling pages (the six schemes, the portals, the life moments) share pieces but not their running order or their key device: the pension follows one salary from first payslip to survivors; the overview follows one life through six moments.
2. **Gradients live inside visuals, never on surfaces.** Section bands, page backgrounds and buttons stay solid. A gradient appears only as: a glow under a 3D pictogram; a grainy colour field inside an ink card (Framer's report cards); a numeral fading from white (on ink) or from navy to indigo (on white); a drawn line or bar fill (indigo → violet → cyan, gold only for the one "now" marker). At most two gradient devices in one viewport. This replaces "No gradient on any of the site's own surfaces" and "No glows" in §5 for these cases only.
3. **Pictograms, two kinds.** The 3D glass-and-indigo objects (`public/pictograms/`, Blender, `research/pictograms/build_all.py`) appear at story moments: heroes, chapter stages, tiers, journey stops, always bare with a glow, never on a tile. New objects are rendered in the same scene when a story needs one (salary, calendar, family, shield, briefcase added 8 Dec). Small line pictograms (design-system line icons, 20px, secondary colour) sit above titles in rule and benefit cells, as on Framer's convert and startups pages. This replaces §7's "four places only".
4. **Motion that carries the story.** Sticky stages that change with the chapter, a line that draws itself, bars that grow, objects that rise in sequence: 400ms on `--site-ease-rise`, triggered once on entry. Nothing loops. Reduced motion shows everything still.

## 6. How pages present things (the Framer lessons)

**8 Dec 2026: page structure follows framer.com, see [FRAMER-STUDY.md](FRAMER-STUDY.md).** Pages are built from its block kit (K1–K12, `components/site/blocks/`); the homepage below the hero is its §6. Every page ends with the cross-link grid and the closing band (search, "Popular" text links, the free line) on the indigo.

- A page per capability, built from templates T1–T17 in `~/Documents/rssb-web-research/sitemap/SITEMAP.md`.
- Feature rows: headline + 20–30 words on one side, a real visual on the other, alternating.
- Proof between sections: a figure band, a quote with a number, a story card.
- People and organisations shown like Framer shows customers: a face or a logo, one outcome, one number, a link to the full story.
- Hubs lead to detail pages; detail pages link sideways to siblings ("Other schemes") and up to the hub.
- A dated "latest" item in menus and on hubs so the site reads as alive.

## 7. Pictograms, images, video

- **Pictograms.** Six schemes (pension, medical, Mutuelle, maternity, occupational hazards, EjoHeza) and three audiences. One component `<Pictogram name size onDark />` reads from one map, so the art can be swapped without touching pages. They appear in **four places only**: the homepage hero (the pension and maternity objects as looping tiles in the carousel), the homepage schemes section, the schemes overview, and each scheme's or audience hub's own hero. Never in secondary lists (schemes that cover you, portal rows, life rows, cross-links, compare rows, door cards). Flat indigo tile on light; no tile on dark.
- **Photos.** Warm, natural light, real settings in Rwanda. People looking at their life, not at the camera, where possible. Crops: 4:3 for rows, 16:9 for bands, 1:1 for people. Always `next/image` with real dimensions and alt text that says what is shown.
- **Product screens.** Shown in a plain hairline frame with the card radius (no address bar, no grey tile behind), or a plain phone frame, large enough to read, with one number beside them.
- **Video.** Poster + play button; the YouTube player loads only on click.

## 8. Quality bar

A page is done when: it matches this brief and its template; it works at 390, 768, 1024 and 1440 with no horizontal scroll; keyboard and screen reader basics pass; contrast meets WCAG AA; there are no console errors; the design-system checks pass on its files; and swapping "RSSB" for another organisation's name would make the page obviously wrong (the template test).
