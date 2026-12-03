# T8 audit: whole-site unslop pass

Done on 3 Dec 2026 over the 74 built routes in `/en` (and `/rw` for the language checks), against `~/.claude/skills/unslop/references/signs.md`, BRIEF §4–§8 and PATTERNS §1–§3. Before shots: `.claude/orchestration/2026-12-03-site-build/shots/t8/before/` (every page at 1440 and 390). Measurements: `.claude/orchestration/2026-12-03-site-build/t8/measure-before.json`, made by `t8/site.mjs measure`.

**Verdict: light slop.** Polish mode: the direction, palette, type and layouts stay. A code scan found no colour literals, arbitrary values, uppercase or tracked labels, italics, `transition-all`, looping animation, `hover:scale`, emoji, exclamation marks, hype words or trailing periods on labels. What follows is what the screenshots and the measurements found.

Status: **Fixed** in T8 · **Left** (with the reason) · **Decision** (recorded in the plan's Review log, not reopened).

## Findings

| # | Page | Section | Sign | Fix | Status |
|---|---|---|---|---|---|
| 1 | Home | Proof strip | Number wraps: "Rwf 3.9 trillion" breaks onto two lines at 1024 (cells 196 wide) | Two by two up to 1199, four in a row once the container is 1200 (`.site-proof`) | Fixed |
| 2 | Home | Investment band | Same figure wraps at 1024 beside the headline | `whitespace-nowrap` on the lead figure | Fixed |
| 3 | Impact › Investment | Money at work (three figures) | Same figure wraps at 1440 at 56px in a third of the row | A row with a value longer than 12 characters steps down to the H2 size (`NumberStrip`) | Fixed |
| 4 | About | What RSSB runs (three doors) | Same figure wraps at 1440 | Same rule in `DoorCards` (thirds) | Fixed |
| 5 | Home | Stories, featured card | Big empty gap between the summary and the person (name pinned to the bottom) | The left column is one group, centred against the video | Fixed |
| 6 | Home | Portals | Section header to first row 64; every other section header is 40 (PATTERNS §1.2) | 40 | Fixed |
| 7 | Home | Lifeline | Nodes are design-system icons while the scheme cards use rendered pictograms | Kept icons for all six: two moments ("Starting work", "Losing a loved one") cover three or more schemes, so pictograms would mix with icons on one line. Pictograms mean a scheme; the lifeline means a moment of life | Decision (T8) |
| 8 | Every pictogram slot | Tile | Leftover 3× scale rule for icon pictograms (`.site-pictogram-icon`) | Removed; all nine are rendered images, drawn at 48, 64 and 96 with a 2× source from next/image | Fixed |
| 9 | Phone and USSD | Codes | No visual moment: the page is a table | The four confirmed codes (`*506#`, `*909#`, 4044, 5006) as large mono dial tiles above the table, each a `tel:` link; values come from the table rows | Fixed |
| 10 | Portals › EjoHeza | Hero | English h1 was a literal translation of the Kinyarwanda headline | "Save from your phone, whenever you can" (ejoheza.md: account by phone number, save, check the balance); Kinyarwanda keeps "Gutegura ejo heza hawe bitangirira aha" | Fixed |
| 11 | Ishema (portal page, home, employers hub, services) | Dashboard screen | Fake-looking data: an unconfirmed deadline banner ("due by 15 December 2026 to avoid a penalty") | Banner cut out of `ishema-dashboard.webp` (now 1920 × 990); crops re-aimed | Fixed |
| 12 | Ishema | Registration screen | Unconfirmed support hours ("Monday to Friday, 8:00 to 17:00") | "Need help?" card removed from `ishema-registration-hub.webp` | Fixed |
| 13 | Kwivuza, home, health-facilities hub, service pages | Voucher screens | Sample patient name "Sheldon Cooper" with an NID and a misspelt "ELLIGIBLE" label | Patient header removed from `kwivuza-voucher.webp` and `kwivuza-rssb-mockup.webp`; alt texts rewritten to match | Fixed |
| 14 | Health facilities hub | Tasks | Six of eight rows repeat "Page coming" | Built tasks first; the rest as a quiet list of names under one line, "Guides on the way" (same on every hub) | Fixed |
| 15 | Stories › Pierre Celestin, Kankindi | Body | The two pages read alike (same three-paragraph shape, shared figures, padding on life certificates and Imisanzu) | Each cut to who, the video and the pension fact that applies (monthly payment and RAMA; a pension built half by worker, half by employer); figures no longer shared | Fixed |
| 16 | News articles | Header | No photo | Credited Convention Centre aerial on "Assets reach Rwf 3.9 trillion"; RSSB's site-workers photo on "declared separately". The other three have no truthful match (no Heza Estate, BK or statement photo exists) | Fixed (2 of 5), 3 left: no fitting photo |
| 17 | News articles | Where to go next | Onward links are bare titles | One line under each | Fixed |
| 18 | Publications | Library rows | "File to be supplied by RSSB" repeated on every row | Said once above the list; rows keep only "An archived copy exists" | Fixed |
| 19 | Every template | Review mode | Badge counts markers but nothing says what a marker means | "Review notes" link in the badge to `/styleguide#review` (new section) | Fixed |
| 20 | Every `/rw` page | Whole page | English fallback text not marked as English for screen readers | `LangMarks` tags every English line `lang="en"` on `/rw` (74 of 74 pages) | Fixed |
| 21 | `/rw/schemes` | Scheme cards | Mixed sentence in the link name: "About Pansiyo" | On `/rw` the link name is the scheme's name alone | Fixed |
| 22 | Shell | Mega-menus | Tab from an open menu's button skipped its panel (the panel sits after the nav in the DOM) | Tab moves into the open panel | Fixed |
| 23 | Impact › Investment, key figures; careers | Chart title, empty state | Weight 700 headings (`text-content-bold`, `text-feature-bold`) | These are the design system's Chart and EmptyState titles; their type is set by the component spec and may not be overridden in `className` | Left: design-system component |
| 24 | 17 pages | Group labels | `h2`/`h3` used as small 14px labels (scheme groups, "Mission", portfolio strip) | Correct outline, quiet look on purpose; size comes from hierarchy, not the tag | Left: intended |
| 25 | Home | Hero | Pill-shaped dated notice above the headline (signs.md "pill badge above the headline") | It is real, dated news in a hairline and mono date, no fill | Decision (T2 round 2) |
| 26 | Home | Hero | Hairline circles and six dots behind the pictogram (signs.md "lines behind the hero") | They draw the six stages of the lifeline; hairline, no glow | Decision (T2) |
| 27 | Home | Portal rows | Product screens sit small inside grey plates; text in them is not readable at 1440 | Single clean screens were the T2 round 2 fix; larger crops are on each portal page | Decision (T2 round 2) |
| 28 | Home, lifeline | Header gap | Heading to content 48 / 64, not 40 | The line and its nodes need the room | Left: intended |
| 29 | Portfolio | Company cards | Name plates without logos | Keep, quiet | Decision (T6) |
| 30 | Life pages | Photos | A few photos repeat across life pages | Needs RSSB's own photos (ASSETS-TODO) | Left: no better asset |

## Consistency measurements (before → after)

From `t8/site.mjs measure` at 1440 and 390 over every `/en` page.

| What | Result | Outliers |
|---|---|---|
| Container | 1200 content width on all 74 pages; 358 at 390 (16 gutters) | none |
| Section padding | 96 / 96 at 1440, 64 / 64 at 390 on every band | Dark heroes 164 top (100 header + 64), as designed; light heroes 48 top (40 at 390); the home proof strip is a compact band (64 / 0). All intended |
| H1 | 56 / 60 serif 400 on 73 pages; 72 / 76 on the home only (display) | none |
| H2 | 40 / 44 serif 400 (32 / 36 at 390) for every section headline | 14–18 sans for group labels (finding 24); news article sub-heads 16 sans (article body) |
| H3 | 28 / 32 serif (cards), 18 / 24 and 16 / 24 sans 500 (rows) | 700 in two design-system components (finding 23) |
| Heading → content | 40 on 73 pages | Home portals 64 (fixed); lifeline 48 / 64, scheme groups and key-figure groups 64 between groups, audience portal row 32 inside a split text column (intended); article sub-heads 24 / 48 (PATTERNS article rhythm) |
| Card radius | 16 everywhere (12 on small logo plates); chips are pills | none |
| Card padding | 24 / 32 / 40 by density (PATTERNS: 40 story cards, 32 ruled cells), 16 × 24 for ruled rows | none outside those steps |
| Buttons | 48 (hero, forms) and 36–40 (inline, `md`/`sm` Link and Button) | 30: the hero notice link (a text link, not a button) |
| Stamp format | `30 Jun 2026 · source`, `FY2025/26 · source`, `2026 · source`, "Undated · source" for one undated fact | Month-only dates ("Nov 2026") where the source gives no day: data, not format |
| Figure format | `Rwf 3.9 trillion`, `12.8%`, `853,000`, `~90%` | none |
| Breadcrumbs | On every page except the home | none |
| Hero heights (1440, first band) | 31 dark heroes 424–1392 (median 982): the tall ones carry a full-width photo or screen under the headline, by template (scheme, portal, hub, About); 43 light first bands 296–568 for service and library pages (story and article pages run their body in the first band, so they measure longer) | Within each template the hero heights match; no outlier inside a template |
| Image ratios | Rows 4:3, bands 16:9, people 1:1, posters 16:9 (square in the featured story from 1024), portraits 284 × 320 | Ishema dashboard now 1920 × 990 (cut banner), crops re-aimed |

## Totals

- Found: 30 (22 measured or seen in the shots, 8 from the known polish list that the audit confirmed).
- Fixed: 20, plus #16 in part.
- Left with a reason: 5 (#16 partly, #23, #24, #28, #30).
- Recorded decisions, not reopened: 5 (#7 made in T8; #25, #26, #27, #29 from the Review log).

## QA after the fixes

Scripts and raw output: `.claude/orchestration/2026-12-03-site-build/t8/` (`site.mjs` shots, measure and qa; `keys.mjs`, `review.mjs`, `rwmix.mjs`, `contrast.mjs`; `lh/`). Production build on port 3320.

- `npm run build` and `npx tsc --noEmit` pass. No ESLint is configured in this repo (no `lint` script).
- 74 routes × 2 languages × 4 widths (390, 768, 1024, 1440) = 592 page loads: all HTTP 200, no console errors or hydration warnings, no horizontal scroll, nothing clipped or off-screen, one H1 each, no skipped heading levels, every image has an alt attribute, no `href="#"`. 166 internal link targets, none broken. 34 unbuilt targets, all `aria-disabled`, all in `docs/UNBUILT.md`. The language switch keeps the path on every page. On `/rw` English fallback lines are tagged `lang="en"` (74 of 74 pages); no sentence mixes the languages (`rwmix.mjs`: 0).
- Review mode on all 74 routes: badge, count and "Review notes" link present; every marker counted (412 markers on 60 pages).
- Keyboard (`keys.mjs`, 17 checks, all pass): skip link first and into main; mega-menu opens with Enter, Tab enters it, Escape closes and returns focus; search and sign-in open and close; phone sheet opens, traps focus over 60 Tabs, closes with Escape and returns focus; audience tabs move with arrows; FAQ accordion; services and publications filter menus; video poster loads the player with Enter.
- Contrast, lowest real pairs site-wide: muted on the subtle band 4.78:1 (12–16px), muted on the indigo gradient's lightest stop 4.81:1, muted on white 5.03:1. Nothing below AA. (The checker reports one false 1:1 for the transparent nav over the dark hero, whose background is the hero behind it.)
- Design-system `lint:usage` on `app/**/*.tsx` and `components/site/**/*.tsx`: 449 findings in 140 files: 446 `unknown-class`, all the accepted marketing layer (237 `text-site-*`, 99 `font-serif`/`font-mono`, 55 `ease-site`, 55 `duration-site-*`); the three known ones: two `on-brand-surface` false positives (the gradient sits on an ancestor) and one raw `<input type="search">` (RSSB-GAP: SearchField on a brand gradient).
- Lighthouse, mobile, production build:

| Page | Perf | A11y | Best practices | LCP | TBT | CLS | Transfer |
|---|---|---|---|---|---|---|---|
| /en | 84 | 100 | 100 | 4.4 s | 14 ms | 0.00 | 781 KB |
| /en/schemes/pension | 83 | 100 | 100 | 4.7 s | 10 ms | 0.00 | 754 KB |
| /en/portals/ishema | 88 | 100 | 100 | 3.8 s | 5 ms | 0.00 | 691 KB |
| /en/services/individuals/apply-old-age-pension | 85 | 100 | 100 | 4.3 s | 10 ms | 0.00 | 779 KB |
| /en/employers | 86 | 100 | 100 | 4.2 s | 8 ms | 0.00 | 734 KB |
| /en/life/retiring | 83 | 100 | 100 | 4.7 s | 20 ms | 0.00 | 773 KB |
| /en/impact/investment | 80 | 100 | 100 | 5.3 s | 13 ms | 0.00 | 774 KB |
| /en/impact/key-figures | 84 | 100 | 100 | 4.6 s | 9 ms | 0.00 | 661 KB |
| /en/about | 88 | 100 | 100 | 3.8 s | 4 ms | 0.00 | 667 KB |
| /en/news/assets-reach-rwf-3-9-trillion | 82 | 100 | 100 | 5.0 s | 9 ms | 0.00 | 734 KB |

Performance: CLS is 0 and blocking time under 20 ms everywhere. LCP (3.8–5.3 s on the simulated slow phone) is the serif headline waiting for Newsreader, a 129 KB variable font file (optical-size axis plus the full weight range). Loading a static 400 instead would halve it but drop the optical sizing the brief chose; left for the owner (see REVIEW). Images are already sized per slot and lazy below the fold.

## Unslop checklist, site-wide

| Item | Result | Pages checked |
|---|---|---|
| Direction written, every pass follows it | Pass: BRIEF §2 (steady, generous, exact; lifetime in Rwanda; source stamp) | All, via the before/after shots |
| 4px scale, equal things equal | Pass: no arbitrary values in `app/` or `components/site/`; paddings and gaps measured (table above) | All 74 (measure) |
| Icons, labels, numbers in one column | Pass | Home, schemes, key figures, services, phone and USSD |
| One neutral ramp, three text roles, one accent | Pass: design-system tokens only; indigo the one accent | All (lint:usage: no colour findings) |
| No hue gradients, gradient text, glows, coloured shadows, blobs | Pass: one single-hue indigo gradient token for dark bands (brief) | Home, about, investment, portals |
| No emoji | Pass (code scan) | All |
| One icon set, one size and stroke | Pass: design-system Icon at 16/20/24 by role | Shell, home chips, task lists |
| Type for the character, 400–600, no tracked caps, no italic, no negative tracking on small text | Pass, except two design-system component titles at 700 (finding 23) | All (measure) |
| No exclamation marks, no trailing periods on short strings, no greeting, no unverified claims | Pass: copy scan; every figure stamped, `check` items marked | All |
| One number format, tabular | Pass, and no figure wraps now (findings 1–4) | Home, investment, about, key figures, schemes |
| Nested radii add up | Pass: 16 cards, 8 controls, screens inset in plates | Home portals, portal pages |
| Table row states read apart | Pass: header, rows, frozen first column on phones | Rates tables, key figures, phone and USSD |
| Buttons share the control radius | Pass | All |
| Hero has a real visual | Pass: pictogram, photos, product screens; dial tiles added on phone and USSD | All heroes |
| First screen composed, no dead band | Pass: home hero plus proof strip at 1440 × 900 | Home, `shots/t8/review/first-screen-1440.jpg` |
| No looping or bouncy motion, one easing, no layout animation | Pass: one `--site-ease`, three durations, reduced motion honoured | Code scan |
| Template check | Pass: the source stamp, Kinyarwanda scheme names, the four portals and Rwandan landmarks would be wrong for any other organisation | Home, schemes, portals, investment |
