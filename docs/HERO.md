# Homepage hero (owner's design, 7 Dec 2026)

The owner designed the hero in Figma (file "Website redesign", node 12:11379), built from two references: Ballance (ballance.framer.website: the centred words and the fade from dark to white) and the gallery carousel on Framer's AI page. This replaces the first build's hero. It is the one place on the site where a gradient and continuous motion are allowed, by the owner's decision; the rest of the site keeps the unslop rules (docs/AUDIT-UNSLOP.md).

## What the owner asked for

- The fade: very dark at the top, lifting to white at the bottom, so the hero melts into the page. **In RSSB indigo**, not Ballance's navy-blue (owner's choice).
- The words centred, arranged as in the Figma frame. Our own words, not Ballance's.
- The menu bar stays as it is.
- The carousel: two rows of media tiles in mixed widths. It must present many different things RSSB does, in a strategic order; every tile is a video or looks alive.

## Layout, from the Figma frame (1908 wide artboard)

- Centred column 500 wide: headline 65 / 71.5, tracking −0.05em; paragraph 18 / 23.4 at 70% white; 20 between them.
- Ballance has a small pill link above the headline and two buttons under the paragraph. We use neither: no pill; under the paragraph sits the task search (centred, about 560 wide) and the one "Popular" line of text links.
- 110 between the words block and the carousel.
- Carousel: two rows, each 450 tall, 10 between rows and between tiles, tile radius 15, a 1px hairline (white at 10%) on each tile. Tile widths in the frame: 720 (wide), 575–625 (medium), 250 (phone). The rows run past both edges of the viewport.
- Fade in the frame (top to bottom): #00001e 0%, #010124 13%, #020e3a 30%, #0c2e63 49%, #3b78b3 68%, #ffffff 100%.

## Our version

- Headline: "With you at every stage of life" in the site serif (`text-site-display`), centred, two lines at most. Lead: the existing one-line description. Then the search and the Popular links.
- **Fade in indigo**, same stops and shape, from design-system indigo values: about #0b0828 → #110b3c → #1c1364 → #2c1e9f → #877cdd → #ffffff. The top bar, the nav and the hero top must join with no seam; when the page scrolls the nav returns to the solid site dark.
- The first row of tiles sits where the fade is mid-indigo; the second row crosses into the white, so the proof strip below starts on white.
- Rows drift in opposite directions at a slow, constant speed (value measured from Framer's AI page; see "Measured" below). They pause on hover and on keyboard focus, and stop entirely with reduced motion (the rows then scroll by hand).
- Every tile is a link to the page it stands for and carries one short caption (bottom-left, white on a soft dark scrim built from tokens; 14–16px).
- Phones (below 768): one row, tiles 280 tall, still posters with captions, swipeable; no autoplaying video (data cost).
- Clips: muted, looped, `playsinline`, no controls, `preload="none"`, started only when the tile is in view, poster shown first. Never more than what is on screen playing. Honour `prefers-reduced-motion` and `Save-Data` (posters only).

## The tiles

Alternate person, product, number, place so no two neighbours are the same kind. Lead with a person.

Row 1 — what RSSB does for you

| # | Kind | Shape | Shows | Caption | Links to |
|---|---|---|---|---|---|
| 1 | Person | wide | Pierre Celestin (poster still, slow zoom, until a clip is approved) | A pension every month, for life | /impact/stories/pierre-celestin |
| 2 | Product | phone | Imisanzu home / contributions, scrolling | Check every contribution | /portals/imisanzu |
| 3 | Place | medium | A health post | Care from Rwf 200 a visit | /schemes/mutuelle |
| 4 | Number | wide | 88.3% counting up | Of Rwanda covered by Mutuelle | /impact/key-figures |
| 5 | Pictogram | phone | The pension hourglass turning | Pension | /schemes/pension |
| 6 | Product | wide | Ishema: payroll upload playing through | From 23 manual steps to 2 | /portals/ishema |

Row 2 — what your contributions build

| # | Kind | Shape | Shows | Caption | Links to |
|---|---|---|---|---|---|
| 7 | Place | wide | Kigali Convention Centre aerial, slow move | Rwf 3.9 trillion invested for members | /impact/investment |
| 8 | Product | phone | EjoHeza saving on a phone | 4.7 million savers | /portals/ejoheza |
| 9 | Pictogram | medium | The maternity cradle turning | 14 weeks of paid leave | /schemes/maternity-leave |
| 10 | Product | wide | Kwivuza voucher / prescription flow | Facilities paid in 23 days | /portals/kwivuza |
| 11 | Person | phone | Kankindi, retired teacher (poster still, slow zoom) | Retired, and paid on the first | /impact/stories/kankindi |
| 12 | Place | wide | Heza Estate or Vision City (photo, slow zoom; if no usable photo exists, the Kigali skyline) | 548 homes in Batsinda | /impact/investment |
| 13 | Number | medium | 62 counting up | Years of social protection | /about/history |

Every caption figure must match its figure in `content/seed/figures.ts` (date and source live there; the tile itself shows no stamp, the page it links to does). Captions are content: they live in the seed, bilingual-ready.

## Not yet decided or supplied

- Real clips of the two pensioners (cut from RSSB's own videos): waiting for the owner's go-ahead or the original files.
- Real footage of the Convention Centre and the housing projects: only photographs exist.
- Real signed-in portal screens: the recordings use the design-system example screens.

## Measured

Measured on 7 Dec 2026 at 1440 × 900 with extract-site (captures in `rssb-web-research/reference/{ballance/home, framer/design, framer/ai, minta/home, durkhaus/home}`) and small Playwright probes (`reference/_tools/{hero-probe,gallery-probe2,mob,durk2,minta2}.mjs`; raw numbers in `reference/_measure/`). Sizes are given as measured, then rounded to our 4px grid where we use them.

**Correction to the brief above:** the two-row gallery is on Framer's **design** page (framer.com/design, the link in Notion), not on framer.com/ai. The AI page has no gallery.

### The gallery (framer.com/design)

| What | Measured | Use |
|---|---|---|
| Position | Starts 391 below the top of the page; headline at 164 | Our rows start after the words block (see spacing below) |
| Rows | Two, each 450 tall, the full viewport wide, `overflow: clip`; 10 between rows (460 pitch) | Two rows, 448 tall, 12 between (4px grid), or keep 450 / 10 for a 1:1 match with the Figma frame |
| Tiles | 720 × 450 (wide), 250 × 450 (phone), 625 and 575 × 450 (medium); 10 gap | 720, 600 and 250 wide, as the assets are cut |
| Tile shape | Radius 15 on the tile wrapper with `overflow: clip`; no border in the DOM (the Figma frame adds a 1px white 10% hairline) | Radius 16; 1px hairline at white 10% |
| Speed | **29.7 px/s**, constant (linear), time-based: the same value at 1440 and at 390 | 30 px/s |
| Direction | Top row moves left; bottom row moves right, at the same speed | Same |
| How it moves | A `ul` with `will-change: transform` translated by script (not a CSS animation); the list is repeated so it never ends | CSS or rAF transform on a duplicated list; `aria-hidden` on the copy |
| Hover | **No pause and no slow-down** (29.7 px/s with the pointer on a tile); tiles are not links and have no caption | Ours differ on purpose: tiles are links with captions, so the row pauses on hover and on keyboard focus |
| Scroll | The rows do not react to scrolling | Same |
| Edges | No fade or mask at the sides; tiles are simply clipped by the viewport | Same (no edge mask) |
| Videos | `muted`, `loop`, `playsinline`, a poster on every one, MP4; no `autoplay` attribute: script plays the ones in view (`preload="auto"`) and leaves the rest paused (`preload="none"`) | Same, with our own in-view check |
| Phone (390) | Still two rows, every tile at exactly half size (360 × 225, 125 × 225, 313 and 288 wide), 10 gap, same 29.7 px/s; videos stay **paused** (posters only, `preload="metadata"` or `none`); headline 36 / 36 | We show one row, 280 tall, posters only, swipeable (owner's brief above); if two rows are wanted later, halve the tiles as Framer does |

### The words and the fade (ballance.framer.website)

| What | Measured | Use |
|---|---|---|
| Hero block | 1440 × 1321; the fade runs its full height: `linear-gradient(180deg, #00001e 0%, #010124 12.65%, #020e3a 29.96%, #0c2e63 48.7%, #3b78b3 68%, #ffffff 100%)` | Same stops, in indigo (values above) |
| Pill link | At 100 from the top, 36 tall | Not used |
| Headline | At 160; 65 / 71.5, tracking −3.25px (−0.05em), centred, one line 852 wide | `text-site-display`, centred, max two lines |
| Paragraph | 19 under the headline; 18 / 23.4, tracking −0.65px, 500 wide, white at 70% | 20 under; lead style, about 500 wide |
| Buttons | 20 under the paragraph, 51 tall | Our search sits here, 20 under |
| Media | Starts 84 under the buttons (at 476), 1000 × 664; ends at 1140, so it sits wholly inside the fade and the last 181 of the hero is the pale end of the fade | First row starts 84–110 under the search (Figma: 110); the fade must reach white about 180 below the last row |
| Entrance | None on the headline, paragraph or media: all are at their final state at first paint (the paragraph's 70% is its resting opacity). Elsewhere on the page elements settle with a 400ms spring | Keep our one short fade-and-rise on the words; no entrance on the rows |

### For later sections (not part of the hero)

**Durkhaus: words that light up as you scroll** (durkhaus.framer.website, "We are twelve architects…"). The sentence is one inline `span` with `background-clip: text`, a transparent text fill and `box-decoration-break: slice`, so one gradient runs through the lines in reading order. Its background is `linear-gradient(90deg, <lit colour> X%, <accent> X+13%, <the text colour at 20%> X+17%)`; a script moves X from −18% to 102% in step with scroll, about 0.12% per pixel (roughly 1,000px of scroll for the whole sentence). The heading (42 / 47.9, tracking −0.035em, 882 wide) sits in a `position: sticky` box inside a 2,250-tall parent and holds at 112 from the top while the words fill and a picture opens below it. No per-word elements are needed, so it costs almost nothing; with reduced motion, show the text fully lit.

**Minta: the big shield** (minta.framer.ai, section "Security": "Your money is safe here."). A centred 36px heading and a 16px line, then one 256 × 256 outline shield drawn as an inline SVG, centred about 100 below the heading, with three short trust points (16px titles, one line each) in a row under it, on a near-black ground with one warm streak of light behind. The shield is a single large object given empty space, not an icon in a card; that is the whole effect. For RSSB the equivalent would be one large rendered pictogram (a shield in the glass-and-indigo family) over three stamped trust facts.

### The assets made for the tiles

In `public/hero/` with `manifest.json` (ids match the tables above). Clips are 24 fps, about 7 s, no audio, H.264 MP4 (`+faststart`) and VP9 WebM, with a WebP poster of the first frame; all at 2× the tile size. Contact sheet: `rssb-web-research/hero/contact-sheet.png`.

| # | Files | Size (mp4 / webm) | How it loops |
|---|---|---|---|
| 2 | `imisanzu.*` 500 × 900 | 97 / 91 KB | Scrolls the statement down 182px and back, with a hold at each end |
| 5 | `pension-loop.*` 500 × 900 | 130 / 113 KB | Sways 16° each way; the rendered half-swing is played forward then back |
| 6 | `ishema.*` 1440 × 900 | 78 / 123 KB | File row appears, fills 0 to 100%, shows "Uploaded", fades out; starts on the uploaded state so the poster is useful |
| 8 | `ejoheza.*` 500 × 900 | 38 / 52 KB | Amount cleared, 5,000 typed, cleared, 20,000 typed (the start value) |
| 9 | `maternity-loop.*` 1200 × 900 | 168 / 129 KB | Sways 14° each way, forward then back |
| 10 | `kwivuza.*` 1440 × 900 | 379 / 249 KB | Slow pan 35px across RSSB's mock-up and back |
| 1, 3, 7, 11, 12 | `pierre-celestin`, `health-post`, `convention-centre`, `kankindi`, `kigali` `.webp` | 16–364 KB | Stills; the builder adds the slow zoom in CSS |
| 4, 13 | none | | Number tiles: counted up in code from `figures.ts` (F-10, F-24) |

Flat background of the two pictogram clips: `#1c1364` (the site dark), so they sit as tiles of the site's own colour.

Known weak points: tile 12 is a general view of Kigali, not Heza Estate or Vision City (no photo of either exists), so its caption must not present the picture as those homes; tiles 1 and 11 are enlarged video stills (soft at 2×) until real clips are approved; the product clips use design-system example screens with sample data; the Kwivuza clip is a pan over a promotional image, not a recording.

## Built (7 Dec 2026, branch `hero`)

Code: `components/site/home/hero.tsx` (the words, the credits), `components/site/home/hero-carousel.tsx` (rows, tiles, drift, clips, count-up), styles under "Homepage hero" in `app/globals.css`, content in `content/seed/homepage.ts › heroTiles` (type `HeroTile` in `content/types.ts`). The old split hero, its large pension pictogram and the CSS only it used (`.site-hero-copy`, `.site-hero-art`) are gone; `Pictogram` and `HeroSearch` stay (other pages use them).

**The fade** (`--site-hero-fade`, mixed in oklab; tokens only):

| Stop | 768 and up | Below 768 |
|---|---|---|
| `primary-900` 55% + `neutral-950` (≈ #0e0c2b) | 0% | 0% |
| `primary-900` #110b3c | 12.65% | 15% |
| `primary-800` #1c1364 | 29.96% | 36% |
| `primary-700` #2c1e9f | 48.7% | 57% |
| `primary-400` #877cdd | 68% | 75% |
| `primary-75` #e6e7f7 (easing stop added) | 86% | 90% |
| `white` | 100% | 100% |

The `primary-75` stop keeps the last stretch from reading as a lilac band and lands the fade on the page's white. On phones the hero is shorter and the words take more of it, so the dark stops sit lower to keep every line of text AA. On the homepage the top bar is transparent with the nav (it turns solid with the nav on scroll or when a menu opens), so bar, nav and fade meet with no seam.

**Spacing and sizes.** Words start 52 under the nav (headline top at 152; 64 on phones), so at 1440 × 900 the first row starts at 620 with 280 of it on the first screen (review round 1). Headline `text-site-display`, at most 768 wide (two balanced lines); 20 to the lead (540 wide, `text-secondary`); 20 to the search (560, the existing `SiteSearch`, label centred); 16 to the Popular line; 12 to the dated notice, kept as a quiet text link under the Popular line (it fits there without crowding). 72 to the first row (64 on phones). Rows 448 tall, 12 apart, tiles 720 / 600 / 248 wide (4px grid; 448 not 450), radius 16, a white 10% hairline (`border-action-edge`) drawn over the media, plus a faint dark hairline on product tiles so white screens don't glare on the pale fade. After the last row: 24, the credits line, then the fade ends 176 under the row. Phones: one row, tiles 280 tall (448 / 376 / 156 wide).

**Motion.** Top row left, bottom row right, 30 px/s (measured 29.98), time-based, transform only, on a list followed by an `aria-hidden`, `inert` copy (copy first in the right-moving row, which rests at −50%, so the real tiles are the ones on screen). A row eases to a stop (time constant 100ms, settled in about 300ms) while the pointer is over it or focus is inside it; a tile that takes focus off screen is moved into view, and the row doesn't wrap while focus is inside. Each row stops while it is off screen or the tab is hidden. Reduced motion: no drift, no zoom, no clips, no count-up; each row scrolls by hand with scroll-snap and the copy is hidden. Below 768: no drift, swipe with snap.

**Tiles.** Clips mount only when their tile is on screen (no video request before), play while on screen and the tab is visible, pause otherwise; never below 768, with reduced motion or with Save-Data (posters only). Stills and posters are optimised by next/image (`getImageProps`); the first three tiles of the top row (and the first phone tile) load eagerly with `fetchpriority="high"` inside a `<picture>` whose blank source stops them loading at the other breakpoint; the rest are lazy. Stills zoom 1 to 1.06 over 12s and back. Number tiles: the site dark, the figure in `text-site-figure-xl` (144 / 88 on phones, tabular), counted up once on first view from `figures.ts` (F-10, F-24); a screen reader reads the final value. Captions: 16/24 medium (14/20 on phone-width tiles); on hover or focus an arrow appears. Photo, pictogram and number tiles: a dark scrim that grows with the caption (82% to 72% under the text, fading out above it). Product tiles (white screens): no scrim; a solid footer bar in the site dark with a white 10% top hairline, 16 padding, the recording pinned to the top so the app's tab bar is cut off under the bar (review round 1). Both keep the caption 16 above the tile's foot, so captions share a baseline across a row. Lowest caption contrast measured: 7.84:1 (scrim); 15.06:1 (bar).

**Changes from the tables above.** Tile 12 shows the Kigali view, captioned "About 90% of assets invested in Rwanda" (F-09), linking to `/impact/investment`. Tile 8 reads "4.7 million registered savers": F-16 counts registered savers, and K-25 asks that we always say registered or active. Tile 3's "Rwf 200 a visit" comes from the Mutuelle scheme seed (`schemes.ts`), not `figures.ts`.

**Phone row** (seven tiles): 11 Kankindi (person), 2 Imisanzu (product), 4 88.3% (number), 7 Convention Centre (place), 5 pension (pictogram), 6 Ishema (product), 1 Pierre Celestin (person). Two phone-width tiles lead, so the third shows at 390 as a cue to swipe.

**Photo credits** (CC BY-SA, required): ~~one small line under the carousel~~ moved to /image-credits on 7 Dec 2026 (see the header section at the end).

### Owner's change (7 Dec 2026)
The owner removed the lead line, the search (label, field and button), the Popular links and the dated notice from the hero. The hero is now the headline alone over the fade, then the carousel 72 below it. The seed fields for those items stay in `content/seed/homepage.ts` for now; nothing renders them in the hero.

### Ishema's look (owner's decision, 7 Dec 2026)
Taken from RSSB's own Ishema portal (ishema.rssb.rw). Supersedes the fade table and the serif headline above.

**Type.** Selawik (the open-source twin of Ishema's Segoe UI) everywhere; the headline is `text-site-display` in Semibold 600, tracking −0.01em (BRIEF §5).

**The fade** (`--site-hero-fade` in `app/globals.css`, 180°, mixed in oklab). Ishema's navy and purple are literal values (RSSB-GAP: the RSSB ramps have no navy); the light half is built from neutrals so it never turns lilac.

| Stop | 768 and up | Below 768 |
|---|---|---|
| Ishema navy #051322 | 0% | 0% |
| Ishema purple #2c2551 | 30% to 44% (the words, the first row) | 36% to 50% |
| purple 60% + `neutral-500` (≈ #3f4163) | 56% | 62% |
| `neutral-300` #ced2da | 72% | 76% |
| `neutral-100` #f2f4f7 | 84% | 88% |
| `white` | 94% | 96% |

The top bar and transparent nav still sit on the fade's top with no seam; the solid nav, footer and other dark bands keep `bg-site-dark` (#1c1364).

**Rotating word.** The headline is "With you at every stage of" + one gold word on its own centred line: life → your career → your family → your savings → life, a new word every 3.1 s, with Ishema's own switch (owner's choice): the old word cuts out (a hard cut, as on Ishema: the first new letter is already showing within about 50 ms, so it reads as a switch, not a glitch), and the new word's letters, one `inline-block` span each, fade in, rise 10 and unblur 8 over 300 ms ease-out, 50 ms apart left to right (an 11-letter word settles at 800 ms). Opacity, transform and filter only. Gold is `--rssb-warning-400` #ffc768 (RSSB-GAP: no brand highlight token; Ishema uses #f8c06b). The h1's accessible name is always the full static sentence (a visually hidden copy; the visible words and letters are `aria-hidden`); server render and no-JS show "life" at rest; reduced motion shows "life" and nothing animates; the rotation pauses while the tab is hidden. Because the word has its own line, a change never moves the words before it or the headline's height (measured: zero layout shift over 15 s at 1440, 1024, 768 and 390). Two lines from 1024; three at 768 and on phones (the lead wraps once), equally stable. Words live in `content/seed/homepage.ts › headlineRotation` (English only; `/rw` shows its static headline, TRANSLATION.md).

**Spacing** (owner's request, after Ishema and the Figma frame; supersedes "52 under the nav" and "72 to the first row" above). Headline top under the nav: 96 from 1280, 80 from 1024, 72 from 768, 56 on phones. First tiles under the headline's last line: 112 from 1280, 96 from 768, 72 on phones (the carousel's margin is 4 less, for the row's focus-ring room). Measured at 1440 × 900: nav bottom 100, headline 196 to 348, first row 460 (440 of it on the first screen), last row ends 1368, hero ends 1548 (180 of fade under the last row, then the proof strip as before). At 390 × 844: headline 156 to 312, first row 384, hero ends 820.

**Contrast** (measured on the rendered hero, text hidden, lightest pixel behind each line): white headline 13.9:1 or more, gold word 9.1:1 or more (lowest at 390, on the purple), photo credits 7.0:1 or more.

### Header, credits, line break and subheading (owner's requests, 7 Dec 2026, branch `header`)
The top bar is gone and the header is one 72 bar after harvey.ai (64 below 1024; docs/BRIEF.md › Shell), so the hero's spacing is now measured from that bar: the headline still starts 96 under the bar from 1280 (80 from 1024, 72 from 768, 56 on phones). The bar is clear over the fade and turns solid Ishema navy (the fade's top colour) on scroll or with a menu open, so bar and hero join with no seam.

**Credits.** The photo credits line under the carousel is gone: the credits for tiles 3, 7 and 12 (and every other credited photo) are on /image-credits, linked from the footer. The fade still ends 176 under the last row from 768 (152 under the phone row).

**Line break.** Line 1 "With you at every stage", line 2 "of" (white) + the gold word, at every width (forced; on phones line 1 wraps once). The second line is a one-cell grid holding an invisible copy of its longest form ("of your savings") and the live words centred across it, and "of" is redrawn with each word, so a new word never moves anything: measured layout shift 0 over a full rotation at 1440, 1024, 768 and 390. The h1's accessible name is still "With you at every stage of life".

**Subheading** (`homepage.heroSubheading`, English only): "Pensions, health cover, maternity leave and savings, for everyone in Rwanda", after Ishema's line under its title. Centred, white (`text-primary` on the dark), `text-highlight-medium` (18/24 Semibold: the nearest design-system size to the asked 20/28; RSSB-GAP, no 20/28 Semibold class), 24 under the headline, one line from 768 (768 wide at most), two on phones. The carousel now sits 112 under the subheading from 1280 (96 from 768, 72 on phones).

Measured at 1440 × 900: bar bottom 72; headline 168 to 320 (line 1 168 to 244, line 2 244 to 320); subheading 344 to 368; first tiles at 480, 420 of the first row on the first screen. At 390 × 844: bar bottom 64; headline 120 to 276 (lines 1 and 2 at 120 to 224, the "of" line 224 to 276); subheading 300 to 348; first tiles at 420 (280 tall, all on screen). At 1024 × 768: headline 152 to 304, subheading 328 to 352, first tiles 448. At 768 × 1024: headline 136 to 364, subheading 388 to 412, first tiles 508.
