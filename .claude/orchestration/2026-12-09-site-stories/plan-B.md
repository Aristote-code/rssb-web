# Plan B: the portals

Batch B of `spec-site-stories.md`, step 1 (plan only). 9 Dec 2026.

- **Before screenshots** (all six pages at 1440 and 390, plus the homepage portals stage for comparison): `/private/tmp/claude-501/s/427275932207/scratchpad/site-stories/B/before/`.
- **Screen checks** (contact sheets of every screen, the loops, the posters, and the full-size and 2x crops): `/private/tmp/claude-501/s/427275932207/scratchpad/site-stories/B/screens/`.
- **Dev server:** up on port 3320 throughout; `/en/portals` and `/rw/portals/kwivuza` return 200.
- **Library paths** below are relative to `research/content/topics/`. "Seed" means the existing record in `content/seed/` (mostly `portals.ts`, `figures.ts`).
- **Framer crops** are in `~/Documents/rssb-web-research/reference/framer/2026-12-08/library/`. I opened every crop named here at 1440, and at 390 for the types that change shape on phones (S02, S21, S22, S33, S70, S73, S76).

---

## What is weak today

**The four portal pages are one template.**
- Every one runs: hero screen → ink number cards → before/after pair → S19 ink feature stack → dark roles band → steps → videos → chips → help cards → FAQ → explore.
- On every page the dark roles band follows the navy feature cards straight away: two dark blocks back to back.
- Nothing on any page shows what that portal does that the others don't.

**Screens**
- **Imisanzu's hero is soft.** `imisanzu-rssb-mockup` (1600 wide) is drawn about 1,794 wide at 1440 (zoom 1.3). `isSoftScreen()` already drops the mock-ups everywhere else.
- **Ishema shows screens twice.** The dashboard is the hero and the "Know where you stand" feature. Three video cards use the declaration, registration and no-employees screens as posters, and the first two are also features.
- **Some screens contradict the library.**
  - Imisanzu's "Apply for your pension online" shows `imisanzu-life-certificate`, a photo upload inside Imisanzu. The library says certificates of being alive are checked automatically through Irembo (digital/imisanzu.md:24; services/individuals.md:21).
  - Ishema's "Pay" shows `ishema-paying-contributions`: one November 2026 payment for every scheme, due 15 December. The library says pension and occupational hazards are paid separately from the November 2026 declaration (services/employers.md:15; digital/ishema.md:24), and the deadline is unconfirmed (Q-77).
  - EjoHeza's features show `ejoheza-saving-phone`, with its unconfirmed "Government top-up (50%)".
- **Kwivuza** has two feature cards, one without a screen, because its mock-up is soft.

**Lists and figures**
- **The phone page lists the same codes twice:** four ink DialTiles, then a seven-row table that repeats them. The four "What you can do by phone" steps repeat them a third time.
- **The overview repeats the homepage stage.** Its 2×2 ink cards with screens and tasks are the homepage's portals stage again. Its code board repeats the homepage's two code cells.
- **The overview answers one question twice.** "What changed" (three ink cards) and "How the paper went away" (six dated cards on a dark band) tell the same change.
- **Kwivuza's before/after uses estimates the library says are illustration only:** 1,979 and 486 sheets, and 1,149 trips (digital/kwivuza.md:31–33).
- **EjoHeza's portal page repeats the scheme page's figures:** F-16, F-17, EJO-01 and the Rwf 0.1bn → 48.7bn series.

---

## Shared across the batch

### Mechanism
- **The four portal pages.** The middle of `app/[lang]/portals/[slug]/page.tsx` renders a per-portal composition, built the way the schemes and life pages are:
  - `PortalPage.story` becomes a union keyed by `kind`: `imisanzu`, `ishema`, `kwivuza`, `ejoheza`;
  - each composition lives in `components/site/portals/<slug>-story.tsx`;
  - copy lives in `content/seed/portals.ts`, typed in `content/types.ts`.
- **Kept on every portal page** (shared pieces, same positions):
  - `PageHero` with the portal's real screen;
  - the FAQ (S39), its help lines moved into its left column;
  - the explore cross-links (S30);
  - the site help band.
- **The overview and phone pages** keep their own routes. Their middles are rebuilt in place from `portalsOverview` and `phoneAndUssd`.
- **Fields the rest of the site reads stay as they are:**
  - `portals[].screens`, `summary`, `name` and `url` (the homepage stage, the audience hubs' portal rows, the footer);
  - `portalsOverview.offline` (the homepage's \*506# and \*909# cells read it, `app/[lang]/page.tsx:116`).

### Changes to shared components
- **`PageHero`**
  - New opt-in `screenLayout: "split"`: the words at the left and the screen at the right from 1024, cut by the stage's foot. Used by Imisanzu (a phone) and Kwivuza (a browser window).
  - The wide hero screen is drawn at most 1200 wide (1380 today), so a 1920-wide source holds 0.8 of its pixels at 2x (see screen checks).
  - Only portal pages pass `screen` to `PageHero`. The styleguide's sample (`app/[lang]/styleguide/portal-sections.tsx:62`) is pinned to its current screen so it stays identical.
- **`Faq`**: an optional `aside` under the heading, for the help lines (4044, an email or a help centre). The default render is unchanged.

### New shared pieces
These are content-agnostic, live in `components/site/story/`, and go in the shared-pieces commit.
- **`GiantYears`** (Framer S33 / N06): a year as a numeral at the left, its dated entries at the right, one row a year. On phones the year sits small over its entries, as in S33's 390 crop.
- **`PullQuote`** (S44): a quote in `text-site-h3` with who said it and the quiet stamp. No ink panel and no portrait.
- **`ScreenCells`** (S21 / S22): tint cells in one clipped r24 object, 2px apart. A cell holds either a `ScreenWell` vignette (clipped, no fade) with its title and one line, or words only. The whole cell is the link.
  - `layout="split"`: one screen cell beside a compact list (Imisanzu).
  - `layout="bento"`: a ruled bento of six cells (Ishema).
- **`VideoRows`** (S54): one row per film, with title, language, date and "YouTube". No thumbnail. The whole row is the link.
- **`InlineCard`** (S46): one tint card with a line of words and one quiet button.
- **`ChannelPanel`** (S73): one tint panel, a cell per channel (its name, one line and one quiet link), side by side from 1024 and stacked on phones.
- **Six devices,** one per page, each used once on the site (detailed under each page):
  - `task-router`
  - `record-grid`
  - `untangle`
  - `layer-stack`
  - `annotated-phone`
  - `pocket-card`

### Reused as they are
- `NumberedSteps` (S70)
- `SpecRows` (S76)
- `OutcomeCells` (S14)
- `CompactList` (S26)
- `NumberCells` (S23 / S45)
- `ReportCards` / `FieldCard` (S57)
- `StoryFeature` (S13)
- `RiseIn`
- `StoryMotion` (`data-story-reveal`, `data-armed`, `data-play`)

### Rules the plan keeps
- **Dark bands.** Besides the hero and the help band, only the overview (the years) and Kwivuza (its device) have a dark band, and neither is next to the hero. Ink cards (Ishema's figures, the two film panels, the phone card) always have a white or tint section on both sides.
- **Buttons:** one white button per page, in the hero. At most one quiet button per section.
- **Gradients:** at most two per viewport; each device's count is given.
- **3D objects:** one in the batch, the employers object on Ishema, anchored to the end of the device's line. The portals are told through their own screens and drawings. Pictograms stay with schemes and moments.
- **Screens:** none twice on a page. Every screen passes the check below. No screen whose picture contradicts its caption or the library.
- **Check flags** are kept as they are: F-16 to F-20, ISH-01, ISH-02, IMI-02, IMI-03, KWI-02, Q-50, Q-73, Q-75 and Q-76.
- **Contrast:**
  - text and stamps on ink at least 7:1, with `QuietStamp` tone "ink";
  - numerals at least 4.5:1 at the faintest 5%;
  - semi-transparent text measured over its real background (the colour fields included).

### Screen check (full size and 2x, for the frame each screen gets)
**Method:** each source resized to its frame at 1x and at 2x, then a text-dense crop viewed. Sheet: `.../B/screens/sharpness.png`.

**Pass mark:** 0.8 source pixels per device pixel at 2x. That is the 1920-wide sources in a 1200 frame. Below that, text visibly blurs: the 1440-wide Ishema loop in a 1200 frame, at 0.6.

| Screen | Source | Frame at 1440 | 2x ratio | Verdict |
|---|---|---|---|---|
| `imisanzu-pension-statement-phone` | 780 | 300 (hero phone) | 1.30 | Sharp. Imisanzu hero |
| `imisanzu-settings` | 1920 | ≤ 700 (split cell) | 1.37 | Sharp. Imisanzu §2 |
| `ishema-monthly-declaration` | 1920 | ≤ 1200 (hero) | 0.80 | Passes. Ishema hero |
| `ishema-dashboard`, `ishema-registration-hub`, `ishema-no-employees` | 1920 | ≤ 700 (bento) | 1.37 | Sharp. Ishema §3 |
| `kwivuza-live-landing` | 1440 | ≤ 880 (split hero) | 0.82 | Passes only at ≤ 880; in today's 1380 frame it is 0.52. Kwivuza hero |
| `ejoheza-live-landing` | 1920 | ≤ 1200 (hero) | 0.80 | Passes. EjoHeza hero |
| `public/hero/ejoheza.{webm,mp4,webp}` | 500 | 250 (device phone) | 1.00 | Sharp: the loop was made for a 250 tile at 2x. EjoHeza §1 |
| `zuE8h3gaIYo.webp`, `XXiQblSjPkg.webp` (film posters) | 1280 | ≤ 640 (film half) | 1.00 | Sharp |
| `public/hero/ishema.*`, `kwivuza.*` | 1440 | hero | 0.6 | Soft: out |
| `kwivuza-voucher` | 1320 | — | — | Out: a crop of the promotional mock-up, already soft at 100% |
| `*-rssb-mockup` (four) | 1600 | — | — | Out: soft (`isSoftScreen`) |

**Out for content, not sharpness**
- `imisanzu-life-certificate` and `-life-certificate-rw-phone`: they show a photo upload in Imisanzu, but Irembo validates the certificate (digital/imisanzu.md:24).
- `imisanzu-claim-phone`, `-my-claims-phone`, `-no-claims-phone`, `-home-phone` and `-booking-assessment-phone`: they show maternity and medical-refund claims in Imisanzu, which the library doesn't describe. Maternity is claimed by employers in Ishema (services/employers.md:19).
- `imisanzu-messages-phone`: the settings screen again, in Kinyarwanda.
- `ishema-paying-contributions`: one combined November 2026 payment (see above).
- `ishema-fix-errors-phone`: the library doesn't describe row checks.
- `ishema-registration-phone`: the registration hub again.
- `ejoheza-saving-phone`: the 50% top-up.
- `ejoheza-joining-rw-phone`: its four registration parts aren't in the library.
- `imisanzu-live-landing`: not needed.

**The 13 `staff-*` screens stay out.**
- They are RSSB's back-office tools: pension officer, call centre, maker-checker, injury investigation and others.
- No library file describes any of them as something the public sees or uses directly. A grep of `research/content/topics/` for each tool found nothing.

**All `imisanzu-*`, `ishema-*` and `ejoheza-*` screens are design-system examples with made-up people and numbers** (docs/ASSETS.md:56). They stay stand-ins, as they are today.

### Variety
**Running orders** (H = hero; S39 + S30 close every page):

| Page | Order |
|---|---|
| Overview | H (S68, no screen) → **task router** → S33 years (dark) → S39 → S30 |
| Imisanzu | H (S02 split, phone) → **record grid** → S25-style split: screen cell + S26 → S70 steps → S44 quote + S23 cells → S39 → S30 |
| Ishema | H (S02 wide) → **untangle** → S57 figure cards → S22 screen bento → S13 film + S54 rows → S70 steps → S39 → S30 |
| Kwivuza | H (S02 split, browser) → S14 outcome cells → **layer stack** (dark) → S26 list → S70 partner steps → S39 → S30 |
| EjoHeza | H (S02 wide) → **annotated phone** → S76 rows → S46 card → S13 film → S39 → S30 |
| Phone and USSD | H (S68, no screen) → **pocket card** → S73 channels → S76 rows → S30 |

- No two orders match.
- Kwivuza and EjoHeza have no steps section; the phone page has no FAQ.
- **Not reused:** none of the six devices is a taken device:
  - rollout F: journey path, numeral bento, sticky chapters, tiers, bill split, dot field, staircase, week track, incident timeline, incapacity scale, family map, phone dial, area curve, goal picker;
  - batch A: scroll-lit statement, swimlane, salary loop, fork, glass columns, turn-over card.
- **Siblings:**
  - the four portal devices are a calendar grid, two paths, a stack of plates and a real screen with leaders;
  - the overview's is a many-to-few connector diagram;
  - the phone page's is an object you keep.

---

## 1. Portals overview `/en/portals`

**Story:** RSSB has four portals, each made for one kind of work. Find what you need to do and its line takes you to the right one. With no internet, a short code does the same on any phone.

**Questions, in order**
1. Which portal is mine? → §1, the key device.
2. What changed when the paper went? → §2.
3. Anything else? → §3 FAQ.
4. Where next? → §4.

**Different from the homepage stage**
- The homepage shows the four portals as 2×2 soft cards with screen vignettes and "Sign in", on the dark stage.
- The overview has no product screens and no 2×2 grid. It sorts tasks into places, and its one dark band holds the years, not the portals.

### Running order

| # | Section | Framer id, crop | Surface |
|---|---|---|---|
| 0 | `PageHero`: breadcrumb, H1 "Do it online, with no paper and no trip", lead (seed). No screen and no actions | S68, `S68-text-head-1440.jpg` | stage |
| 1 | **Key device: the task router** | own device; nodes and connectors from UI09 / S18's canvas, destinations as S08 anchor cells: `UI09-canvas-ui-1440.jpg`, `S18-canvas-vignette-steps-1440.jpg`, `S08-index-grid-1440.jpg` | white; drawing on a tint stage |
| 2 | **How the paper went away:** giant years 2023, 2025, 2026, each with its dated milestones; under a milestone, its before→now figure as one stamped line | S33, `S33-giant-number-timeline-1440.jpg`, `-390.jpg`; N06, `N06-giant-years-1440.jpg` | **dark stage (the one dark band)** |
| 3 | FAQ: four questions (below) | S39, `S39-faq-two-column-1440.jpg` | white |
| 4 | Keep exploring: Schemes, Services, Help centre (seed) | S30, `S30-cross-link-grid-1440.jpg` | white |

**§2 entries**
- **2023**
  - **31 Jan:** Imisanzu opens to every member, after a pilot with 46,000 people.
  - **1 Apr:** Kwivuza goes live, starting with Mutuelle de Santé.
    - Stamped line: "23 days to pay a health facility, down from up to 6 months · FY2024/25 · RSSB results".
- **2025**
  - **10 Jan:** maternity claims move online in Ishema.
    - "Days to repay maternity leave: up to 63 → under 30 · 2025 · The New Times".
  - **22 May:** Ishema launches, "Zero paper, zero trip".
    - "Manual steps in a monthly filing: 23 → 2 · 2025 · The New Times".
  - **Oct:** ePrescription for RAMA: no paper prescription.
- **2026**
  - **11 Mar:** medicines delivered at home with KASHA, in all 30 districts.

**§3 FAQ** (seed, trimmed)
- **Kept:**
  - "Is there an RSSB app?" (Q-73);
  - "Where do I pay for Mutuelle de Santé?" (\*876# keeps its Q-50 check);
  - "Which languages do the portals speak?";
  - "Do the portals work on a phone?".
- **Goes:** "Which portal do I use?", which the router answers.

### Key device: the task router, "What do you need to do?"

**What is drawn**
- **Lead:** "Find your task. Its line leads to where you do it."
- **Tasks, at the left** (about 480 wide): plain rows at 16/24, hairlines between groups, each ending in a 6px port dot. Each row links to its service page.
- **Five destinations, at the right** (about 360 wide): tint cells in one clipped r24 object, 2px apart. Each holds its name, who it is for (secondary), and "Open →". The whole cell links to the portal page, or to the phone page for the fifth. A port dot sits on each cell's left edge.
  - Imisanzu: "For members, pensioners and survivors";
  - Ishema: "For employers";
  - Kwivuza: "For health facilities";
  - EjoHeza: "For savers, at home and abroad";
  - "Any phone, no internet": "Short codes and free lines".
- **Between them** (about 260 wide): one SVG of cubic Béziers, a task's port to its destination's port, 1.5px in the glowing line (indigo → violet → cyan).
- **Tasks sorted by destination,** so each bundle fans into its cell. Two tasks have two lines, and each sits on the border between its two groups:
  - "Declare a work accident": Imisanzu and Ishema;
  - "Save any amount, for yourself or a child": EjoHeza and any phone.

| Task (links to its service page) | Destination |
|---|---|
| Check every contribution your employers paid | Imisanzu |
| Report a missing contribution, or merge two RSSB numbers | Imisanzu |
| Apply for a pension | Imisanzu |
| Declare a work accident | Imisanzu and Ishema |
| Declare salaries, contributions and PAYE each month | Ishema |
| Pay by bank or mobile money | Ishema |
| Claim maternity leave reimbursement | Ishema |
| Get a clearance certificate | Ishema |
| Check a patient's cover | Kwivuza |
| Prescribe, dispense and invoice RSSB | Kwivuza |
| Apply to become a partner facility | Kwivuza |
| Save any amount, for yourself or a child | EjoHeza and any phone (\*506#) |
| Claim your savings, or life insurance for a member who died | EjoHeza |
| Pay for Mutuelle de Santé and check your household | Any phone (\*909#) |

**Highlight:** hovering or focusing a task or a destination thickens its lines to 2.5px and drops the others to 25% (CSS only).

**What moves (signature motion)**
- On entry, the lines draw from the tasks to their destinations, one destination's bundle at a time (300ms each, about 1.5s in all), once.
- Each destination's port lights as its bundle arrives.

**On phones (below 1024)**
- Five groups, one under the other. Each destination cell comes first, then its tasks as rows. A short comb of lines runs from the cell's foot to each row's left, so "these tasks → this place" stays drawn.
- A two-destination task appears once, under its first destination, with a second line "Also in Ishema" or "Also by \*506#". No row is listed twice.

**Reduced motion and no JS:** all lines are drawn. The unlit state applies only once the script arms the section (`data-armed`).

**Accessibility:** the tasks are one list of links. Each row carries visually hidden text naming its destination, so the drawing is decorative.

**Gradients:** one (the lines).

**Not a taken device**
- Not the fork: one question split in two.
- Not the swimlane: two lanes, one line in time order.
- Not the journey path: stops on one line.
- Not the goal picker: tabs, one panel at a time.
- Here, many tasks converge on five places at once, and nothing is hidden.

### 3D objects and photos
- **3D:** none.
- **Photos and screens:** none. The four portals' screens belong to the homepage stage and to each portal page.

### Facts

| Fact | Library | Seed |
|---|---|---|
| Hero: online, no paper, no trip; four portals built by RSSB's Digital Factory; any phone with a short code | digital/imisanzu.md:12; digital/ishema.md:6, 49; about.md:96; digital/ussd.md:6 | portals.ts › portalsOverview.hero |
| Imisanzu tasks: check contributions; report missing or merge numbers; apply for a pension; declare an accident | services/individuals.md:13, 14, 17–19, 23 | services.ts slugs |
| Ishema tasks: declare monthly with PAYE; pay by bank or mobile money; maternity reimbursement; clearance; declare an accident | services/employers.md:14, 15, 18, 19, 20 | — |
| Kwivuza tasks: check cover; prescribe, dispense, invoice; become a partner | services/health-facilities.md:12, 13, 15–17 | — |
| EjoHeza tasks: save any amount, for yourself or a child; claim, or life insurance for a deceased member | services/individuals.md:29, 30; digital/ussd.md:11 | — |
| Mutuelle by \*909#, check household | services/individuals.md:26; digital/ussd.md:12 | — |
| Who each portal is for | digital/imisanzu.md:13; digital/ishema.md:6; digital/kwivuza.md:6, 12; schemes/ejoheza.md:11 | portals.ts audience lines |
| 31 Jan 2023 Imisanzu; pilot 46,000 | digital/imisanzu.md:35 | figures.ts IMI-01, IMI-02 |
| 1 Apr 2023 Kwivuza live, Mutuelle first | digital/kwivuza.md:26 | KWI-01 |
| F-19: 23 days, from up to 6 months, FY2024/25 | services/health-facilities.md:39; digital/kwivuza.md:38 | F-19 (check: true) |
| 10 Jan 2025 maternity claims online; 63 → under 30 (2025) | digital/ishema.md:48, 61 | — |
| 22 May 2025 Ishema launch, "Zero paper, zero trip"; 23 → 2 (2025) | digital/ishema.md:49, 59 | ISH-03 |
| Oct 2025 ePrescription for RAMA | digital/kwivuza.md:27; schemes/medical-rama.md:36 | — |
| 11 Mar 2026 KASHA, all 30 districts | digital/kwivuza.md:28; schemes/medical-rama.md:37–39 | — |
| FAQ answers | digital/mobile-apps.md:6, 9, 10; schemes/cbhi-mutuelle.md:46–50; digital/imisanzu.md:14; digital/ishema.md:14; digital/kwivuza.md:13; digital/ejoheza.md:6 | portals.ts › portalsOverview.faq |

### What goes
- **`PortalCards`:** the 2×2 ink cards with screens and tasks, which were the homepage stage again.
- **`SupportLines` board:** the codes are now the router's fifth destination, and each has its page.
- **`BeforeAfter` figures and the `MilestoneLine` band:** both become §2, one band instead of two dark blocks.
- **The FAQ "Which portal do I use?".**

---

## 2. Imisanzu `/en/portals/imisanzu`

**Story:** Your pension record, every employer and every month, is in your hands. A payment an employer took from your salary but never paid shows up now, not at retirement.

**Questions, in order**
1. What is it? → hero: the real statement.
2. What will I see, and what if a month is missing? → §1, the key device.
3. What else can I do here? → §2.
4. How do I start? → §3.
5. Can I trust it? → §4.
6. Questions, and where next → FAQ, S30.

### Running order

| # | Section | Framer id, crop | Surface |
|---|---|---|---|
| 0 | `PageHero` split. H1 "See every contribution your employers paid" and lead (seed). Actions "Sign in to Imisanzu" (white, external) and "See what you can do" (quiet). At the right, `imisanzu-pension-statement-phone` in a phone frame about 300 wide, cut by the stage's foot | S02, `S02-hero-product-window-1440.jpg`, `-390.jpg` | stage |
| 1 | **Key device: the contribution record** | own device; words beside the visual as in S19b, `S19b-feature-stack-cms-visual-1440.jpg` | white; drawing on a tint stage |
| 2 | **What else you do in Imisanzu**, detail below | S25, `S25-external-tools-split-1440.jpg`; S26, `S26-compact-list-1440.jpg` | white, tint cell |
| 3 | **Get started:** four numbered steps (seed): sign in (every way to sign in, consular card abroad); check each employer and year; report what is missing; apply for a pension. Each links to its service | S70, `S70-numbered-steps-1440.jpg`, `-390.jpg` | white |
| 4 | **The pilot, and why:** the CEO's words at the launch, then three cells: 46,000 members in the pilot; 6,000 of 8,000 pilot claims resolved; opened to every member on 31 Jan 2023. Each carries its record's stamp: "Jan 2023 · The New Times" for the pilot figures, "Feb 2023 · The New Times" for the launch (figures.ts IMI-01 to IMI-03) | S44, `S44-pull-quote-1440.jpg`; S23 / S45, `S23-big-number-cell-1440.jpg`, `S45-stat-cells-1440.jpg` | white |
| 5 | FAQ (the five seed questions), with "Call 4044 free, or write to info@rssb.rw" in its left column | S39 | white |
| 6 | Keep exploring: the other three portals, and Pension and Occupational hazards | S30 | white |

**§2 detail**
- **Left:** one tint cell with `imisanzu-settings` as a vignette. Title "Reminders, in English or Kinyarwanda"; line: "Before each voluntary payment is due, and when a claim changes status." The cell links to the voluntary-pension service.
- **Right:** a compact list in two columns:
  - the public pension calculator, no sign-in;
  - contribution reports and pension certificates;
  - join the voluntary pension;
  - declare a work accident or illness;
  - correct your details, or merge RSSB numbers;
  - share your record with your bank, for one month;
  - keep RAMA when you retire.

### Key device: the contribution record, "Every month, and who paid it"

**What is drawn**
- **At the left** (400 wide):
  - the H2;
  - the lead: "Some employers took pension from salaries and never paid it to RSSB, sometimes for up to ten years. Members found out only when they retired. Imisanzu shows every month as it is paid, and flags the one that wasn't.";
  - a four-line key, each with its swatch: "Your first employer", "Your next employer", "Your employer now", and the hollow swatch "Taken from your pay, not paid";
  - quiet button "Report a missing contribution", to the service.
- **At the right,** on a tint stage (r24, about 680 wide): a calendar of one person's record.
  - **Grid:** 12 columns, headed by the month initials. Six rows, the first labelled "6 years ago" and the last "This year" (12px secondary). No other numbers, names or amounts.
  - **Cells:** 44 square, r8, 6px apart. Each month is filled in its employer's tone, in reading order:
    - the first employer in the strong tint;
    - the next in pale violet;
    - the employer now in the indigo → violet fill.
  - **The gap:** one month inside the last twelve stays hollow, with a dashed indigo edge. Its tag: "Not paid. Imisanzu flags it."
  - **The window:** a 2px indigo outline (r10) runs round the twelve cells that end at the last filled month. Its label: "Contribution health: your last 12 months".
  - **Now:** the record stops at the current month with a small "Now". The months after it are not drawn.

**What moves (signature motion)**
- On entry the months fill in reading order, 10ms apart (about 0.7s). The hollow month stays empty and its dashed edge draws.
- Then the twelve-month outline draws (400ms), and its label and the gap's tag appear. Once.

**On phones**
- The lead comes first, then the grid at full width (cells 24 square, 4px apart: 332 wide), then the key and the tag under it.
- All twelve months, the gap and the window stay in view. Nothing scrolls sideways.

**Reduced motion and no JS:** drawn and still, the gap hollow, the window and its labels shown.

**Gradients:** one (the "employer now" fill).

**Not a taken device**
- Not the week track: one row of units with an accented run and a gold marker.
- Not the dot field: a share of a grid.
- Not the glass columns: a column filling with drops.
- This is a calendar of one person's record, coloured by who paid each month. It shares only the dashed hollow edge with the glass columns, as a mark for "missing".

### 3D objects and photos
- **3D:** none. The record is the object.
- **Screens:** two, no repeats.
  - `imisanzu-pension-statement-phone` in the hero: the real statement, month by month and employer by employer, which the device then explains.
  - `imisanzu-settings` in §2: its Messages tab shows the reminders the cell names.
- **Go:**
  - `imisanzu-rssb-mockup`: soft;
  - `imisanzu-life-certificate`: it contradicts the Irembo check;
  - `imisanzu-messages-phone`: the settings screen again.

### Facts

| Fact | Library | Seed |
|---|---|---|
| Every employer and year; alert when an employer misses a payment | digital/imisanzu.md:6, 18 | portals.ts imisanzu.hero |
| Contribution health for the last 12 months, with an alert to report missing contributions | digital/imisanzu.md:19 | — |
| Deducted but not paid, sometimes up to 10 years; found out at retirement; Imisanzu alerts | digital/imisanzu.md:39 | portals.ts imisanzu.beforeAfter |
| Report missing contributions with the claim button; ask the past employer first | services/individuals.md:14 | portals.ts imisanzu.start, faq |
| Sign in with phone, email, national ID, passport; consular card abroad | digital/imisanzu.md:13 | imisanzu.start.sign-in |
| Reminders: voluntary payment reminders; real-time claim status; English and Kinyarwanda | digital/imisanzu.md:27, 26, 14 | imisanzu.features.reminders |
| Compact list: calculator; reports and certificates; voluntary pension; accidents; corrections and merges; bank sharing for one month; keep RAMA | digital/imisanzu.md:20, 21, 25, 27, 28, 29, 30; services/individuals.md:15, 16, 20, 22–25 | — |
| Steps: sign in, check, report, apply | services/individuals.md:13, 14, 17 | imisanzu.start |
| CEO at launch: "The platform really puts the power of information in the hands of our members." | digital/imisanzu.md:51 | — |
| Launched 31 Jan 2023; pilot 46,000 members, 8,000 claims raised, 6,000 resolved | digital/imisanzu.md:35, 44 | IMI-01, IMI-02, IMI-03 (checks kept) |
| 4044, info@rssb.rw | contact.md:9, 12 | imisanzu.help |

**Not used:** "1.5 million+" members (unverified, digital/imisanzu.md:45); S-08, the retired professor (needs consent, stories.md:3, 17).

### What goes
- **The ink number cards:** they become §4's cells, beside the quote that explains them.
- **The before/after pair:** it becomes the device's lead and drawing.
- **The ink feature stack:** it becomes §2.
- **The dark roles band:** who signs in moves into step 1 and the hero lead. This also ends the dark-after-dark.
- **The "What Imisanzu connects to" chips:** Irembo, ID, bank and RAMA move into the §2 list.
- **The help ink cards:** their lines move into the FAQ column.

---

## 3. Ishema `/en/portals/ishema`

**Story:** An employer's monthly filing used to take 23 manual steps through other systems. Now you upload your payroll once, Ishema works out every scheme and PAYE, and you pay, all from your desk.

**Questions, in order**
1. What is it? → hero: the payroll upload.
2. What changes for me? → §1, the key device.
3. Is it proven? → §2.
4. What can I do in it? → §3.
5. Show me → §4.
6. How do I start? → §5.
7. Questions, and where next → FAQ, S30.

### Running order

| # | Section | Framer id, crop | Surface |
|---|---|---|---|
| 0 | `PageHero` wide. H1 "Upload your payroll once, file in a few clicks" and the seed lead, with "in Kinyarwanda, English and French" added. Actions "Sign in to Ishema" (white, external) and "Register your business" (quiet). Under them, `ishema-monthly-declaration` (the payroll file uploaded) as the product window, at most 1200 wide, cut by the stage's foot | S02, `S02-hero-product-window-1440.jpg`, `-390.jpg` | stage |
| 1 | **Key device: the untangle** | own device; the glowing line from N07, `N07-survey-bars-1440.jpg` | white |
| 2 | **Ishema in figures:** three ink report cards, each with its colour field and numeral. 21,846 employers on Ishema (Dec 2025); Rwf 865 billion collected through Ishema (as at May 2025); about 90 minutes saved per payroll file each month (2025) | S57, `S57-big-number-cards-1440.jpg`, `-390.jpg` | white, ink cards |
| 3 | **What you do in Ishema:** a ruled bento of six cells, three with screens (detail below) | S22, `S22-ruled-bento-1440.jpg`, `-390.jpg` | white, tint bento |
| 4 | **Watch:** "Introducing Ishema" (22 May 2025) as the film object, with the three Kinyarwanda tutorials as rows under it (titles stay in Kinyarwanda, with their dates) | S13, `S13-featured-quote-film-1440.jpg`; S54, `S54-blog-table-list-1440.jpg` | white, one ink panel |
| 5 | **Get started:** the four seed steps (register; add employees; declare each month; pay the invoice, keeping the November 2026 note) | S70 | white |
| 6 | FAQ (the five seed questions), with "Call 4044 free" in its left column | S39 | white |
| 7 | Keep exploring: the other portals and the four schemes Ishema files | S30 | white |

**§3 bento**
- **Know where you stand** (`ishema-dashboard`): contribution history, compliance status and clearance certificates.
- **Register your business** (`ishema-registration-hub`): with the company's matricule number; your old records come with you.
- **Add your employees** (`ishema-no-employees`): new staff get an RSSB number from their national ID.
- **Pay** (words only): by bank, internet banking, MTN MoMo or Airtel Money. Pension and occupational hazards are paid separately from the November 2026 declaration.
- **Maternity leave and work accidents** (words only): claim maternity reimbursement, online since 10 Jan 2025, and declare accidents.
- **Works with** (words only): RRA for PAYE, IPPIS for public payroll, IFMIS for public payment approvals, BNR for disbursement, NIDA for identity.

### Key device: the untangle, "From 23 manual steps to 2"

**What is drawn** (container width, two rows on white)
- **Lead:** "Contributions used to go through RRA eTax, a filing for each scheme, worked out by hand."
- **"Before Ishema":** a grey 1.5px line (secondary at 40%) from a node "Your payroll" to a node "Paid". It knots through seven loops across the width. At each loop's crest, a small label:
  1. "Filed through RRA eTax"
  2. "A filing for each scheme"
  3. "Deductions worked out by hand"
  4. "Accounts created by hand"
  5. "Payments without a declaration number"
  6. "Amounts declared and paid didn't match"
  7. "Audits and paper reminder letters"
- **"With Ishema":** a straight glowing line (indigo → violet → cyan) with three stations:
  - "Your payroll, uploaded once";
  - "Ishema works out what's due for each scheme and PAYE", set on the line, not as a step;
  - "Paid, with confirmation in real time".
  - The 3D **employers** object (120px, with its glow) stands on the last station, anchored to the line's end.
- **Stamp under both:** "Manual steps in a monthly filing: 23 before Ishema, 2 with it · 2025 · The New Times".
- **What the drawing does not claim:**
  - it doesn't say which two steps remain, because the library doesn't;
  - it doesn't say "one invoice", because pension and occupational hazards are paid separately since the November 2026 declaration (§3 says so in the Pay cell).

**What moves (signature motion)**
- The knotted line draws slowly along its loops (1.6s), each label appearing as the line passes.
- Then the straight line draws in 0.4s and the employers object rises.
- The difference in time is the point. Once.

**On phones**
- The rows stack. The knotted line is redrawn for a 350 column with its seven labels as a numbered list under it (small numbers on the loops match).
- The straight line keeps its three stations, with their labels under it in order. The object is 80px.

**Reduced motion and no JS:** both lines are drawn and every label shown.

**Gradients:** two (the straight line and the object's glow).

**Not a taken device**
- Not the fork: a line that splits.
- Not the change bars: two bars to scale.
- Not the staircase.
- Here, two whole paths are set one over the other, one knotted and one straight.

### 3D objects and photos
- **3D:** employers, at the straight line's end: the employer, done. It is the batch's only 3D object.
- **Screens:** four, no repeats.
  - `ishema-monthly-declaration` in the hero: "upload your payroll once".
  - `ishema-dashboard`, `ishema-registration-hub` and `ishema-no-employees` in the bento.
- **Film poster:** `posters/zuE8h3gaIYo.webp` (a laptop showing ishema.rssb.rw), not a screen.
- **Go:**
  - `ishema-paying-contributions`: it shows one combined November 2026 payment, against the library;
  - `ishema-rssb-mockup`: soft;
  - the three screens standing in as video posters;
  - `ishema-fix-errors-phone`.

### Facts

| Fact | Library | Seed |
|---|---|---|
| Hero: upload once, file in a few clicks; three languages | digital/ishema.md:11, 14 | portals.ts ishema.hero |
| Before: eTax; mismatches; filing per scheme; by hand; manual accounts; no declaration number; audits and letters | digital/ishema.md:35–41 | ishema.beforeAfter |
| With: one payroll list; automatic calculation for each scheme and PAYE; pay with real-time confirmation | digital/ishema.md:6, 17, 18, 19 | — |
| 23 → 2 manual steps (2025, press) | digital/ishema.md:59 | ishema.beforeAfter |
| 21,846 employers, Dec 2025 | digital/ishema.md:50, 56 | F-18 (check: true) |
| Rwf 865bn collected through Ishema, May 2025 | digital/ishema.md:58 | ISH-01 (check: true) |
| ~90 minutes saved per payroll file a month, 2025 | digital/ishema.md:60 | ISH-02 (check: true) |
| History, compliance statuses, clearance | digital/ishema.md:20, 21; services/employers.md:17, 18 | — |
| Register with the matricule number | services/employers.md:12 | ishema.start |
| RSSB numbers from the national ID | digital/ishema.md:22; services/employers.md:13 | — |
| Pay by bank, internet banking, MTN MoMo, Airtel Money; pension and OH paid separately from the Nov 2026 declaration | digital/ishema.md:19, 24; services/employers.md:15, 28, 29 | ishema.start.pay |
| Maternity claims since 10 Jan 2025; work-accident declarations | digital/ishema.md:23, 48; services/employers.md:19, 20 | — |
| RRA, IPPIS, IFMIS, BNR, NIDA | digital/ishema.md:29; services/employers.md:23 | ishema.worksWith |
| Films: "Introducing Ishema" (May 2025); three Kinyarwanda tutorials (Mar and Feb 2025) | digital/ishema.md:74–76; social-media.md:20–23 | portals.ts videos |

**Not used:**
- the S-07 quote (needs consent, stories.md:3, 16);
- 16,000+ and 28,000+ (superseded, digital/ishema.md:62);
- the "global-ready" brochure lines (drafts, digital/ishema.md:65);
- the Auditor General range (digital/ishema.md:43), which would need a sentence of its own to read fairly.

### What goes
- **The number rows:** they become §2's report cards.
- **The before/after pair:** it becomes the device.
- **The ink feature stack:** it becomes §3.
- **The dark roles band:**
  - public employers and RRA go into the "Works with" cell;
  - colleagues go into the tutorial rows ("add a colleague").
- **The video row:** it becomes §4, with no screen posters.
- **The chips:** they go into the Pay and Works with cells.
- **The help ink cards:** they move into the FAQ column.

---

## 4. Kwivuza `/en/portals/kwivuza`

**Story:** At a health facility, everyone who sees the patient adds to one record in Kwivuza: the cashier, the doctor, the pharmacist, the accountant. No paper travels, and RSSB pays the facility in weeks, not months.

**Questions, in order**
1. What is it? → hero: the real sign-in page.
2. How far does it reach? → §1.
3. How does a visit work without paper, and when are we paid? → §2, the key device.
4. What else is in it? → §3.
5. How do we join? → §4.
6. Help, and where next → FAQ, S30.

### Running order

| # | Section | Framer id, crop | Surface |
|---|---|---|---|
| 0 | `PageHero` split. H1 "Treat the patient, and get paid in weeks" and lead (seed). Actions "Sign in to Kwivuza" (white, external) and "Become a partner facility" (quiet, to §4). At the right, `kwivuza-live-landing` (the public sign-in page, in Kinyarwanda, its default) in a browser window at most 880 wide, cut by the stage's foot | S02, `S02-hero-product-window-1440.jpg`, `-390.jpg` | stage |
| 1 | **Outcome cells,** three: "**1,152 RAMA and 1,182 Mutuelle** partner facilities" (2025, stamped); "**Live since 1 Apr 2023**, after a three-month pilot in 30 health posts and centres"; "**Medicines at home** for RAMA members with KASHA, since 11 Mar 2026, in all 30 districts" | S14, `S14-outcome-cells-1440.jpg`, `-390.jpg` | white |
| 2 | **Key device: the layer stack** | own device | **dark stage (the one dark band)** |
| 3 | **Also in Kwivuza:** a compact list. Capitation vouchers each month for health centres; external partner consultations; medical-advisor approvals and early refills; invoices by period, and revisions; the admin adds practitioners | S26, `S26-compact-list-1440.jpg`, `-390.jpg` | white |
| 4 | **Become a partner facility** (lead: "Open all year, online only, for every facility type and district, since 8 Jul 2025"). Four numbered steps (below), quiet button "Apply on Kwivuza" | S70 | white |
| 5 | FAQ (below), with "Freshdesk help centre and guides · 4044" in its left column (help centre URL keeps Q-75) | S39 | white |
| 6 | Keep exploring: the other portals, RAMA and Mutuelle de Santé | S30 | white |

**§4 steps**
1. Apply online on Kwivuza, for RAMA, Mutuelle or both.
2. Send the facility's details: information, services, operating licence, supporting documents, the representative's ID and bank details.
3. RSSB reviews the application, with a field visit for RAMA clinics and pharmacies.
4. The result: eligible or ineligible, with reasons. Contracts are signed digitally. The target is about 5 working days on average.

**§5 FAQ** (rebuilt from the seed so it doesn't repeat the page)
- **Kept:** "What does Kwivuza mean?" ("to get treatment").
- **New, from the library:**
  - "Which languages does Kwivuza speak?" (Kinyarwanda by default, and English);
  - "What if a patient's cover can't be verified?" (contact RSSB on 4044 or a branch).
- **Go:** "How does our facility become a partner?" and "How long does the review take?" (§4), "How quickly are we paid?" and "Can two pharmacies dispense the same prescription?" (the device).

### Key device: the layer stack, "One visit, recorded once"

**What is drawn** (on the dark stage)
- **Lead** (white at ≥ 7:1): "Every facility treating Mutuelle or RAMA patients works in Kwivuza. Everyone who sees the patient adds to the same record, so no paper travels."
- **Left** (about 560): four plates in an isometric stack (CSS 3D, about `rotateX(60deg) rotateZ(-45deg)`).
  - Each plate is 320 × 200, the lighter navy with a 1px white-20% edge, 56px apart.
  - Each carries its number (1–4) in a small white disc on its front edge.
  - A soft glow (indigo → cyan) lies under the stack.
- **Right** (about 440): four labels, each with its number, the role and one line, and a 1px white-40% leader to its plate. Each links to its service page.
  1. **Cashier:** checks the patient's cover by national ID or RSSB number, and opens the visit and its voucher.
  2. **Doctor:** writes the prescription in Kwivuza. For RAMA, no paper prescription since October 2025.
  3. **Pharmacist:** dispenses it. Two pharmacies can't dispense the same product.
  4. **Accountant:** sends RSSB the month's invoice, with its delivery notes.
- **The result,** under the labels: "23 days" as a 72 numeral on ink, "for RSSB to pay a facility, where it used to take up to six months", and the stamp "FY2024/25 · RSSB results".

**What moves (signature motion)**
- On entry, the plates drop into the stack from 40px above, one by one (350ms each, 150ms apart). Each label and its leader appear as its plate lands.
- Then the glow under the stack swells and the result rises. Once.

**On phones**
- The stack (240 wide) is centred at the top, with the labels as a numbered list under it. The numbers on the plates match. The result comes last.

**Reduced motion and no JS:** stacked, labelled and lit.

**Gradients:** two (the stage's glow and the glow under the stack).

**Not a taken device**
- Not the staircase (bars rising) or the tiers (cells growing).
- Not the turn-over card (two faces of one card).
- The bill split splits one bill into payers' pieces; this builds one record out of four people's layers.

### 3D objects and photos
- **3D:** none. The stack is the object, and a pictogram beside CSS plates would fight them.
- **Screens:** one, `kwivuza-live-landing` in the hero.
  - It is the only sharp Kwivuza screen there is. docs/ASSETS.md:31, 67 says no design-system screen exists for health facilities.
  - At ≤ 880 wide it passes the 2x check.
- **Go:**
  - `kwivuza-voucher`, a soft crop of the mock-up;
  - `kwivuza-rssb-mockup`, soft;
  - the Kwivuza loop, a pan over the same mock-up.

### Facts

| Fact | Library | Seed |
|---|---|---|
| Every facility treating Mutuelle or RAMA; eligibility, record, prescribe, invoice, no paper; paid in weeks | digital/kwivuza.md:6; services/health-facilities.md:6 | portals.ts kwivuza.hero |
| Kinyarwanda default and English; "to get treatment" | digital/kwivuza.md:13, 47 | kwivuza.faq |
| F-20: 1,152 RAMA / 1,182 Mutuelle partner facilities, 2025 | services/health-facilities.md:40 | F-20 (check: true) |
| Live 1 Apr 2023 after a 3-month pilot in 30 posts and centres | digital/kwivuza.md:26 | KWI-01, KWI-02 (check: true) |
| KASHA since 11 Mar 2026, all 30 districts | digital/kwivuza.md:28; schemes/medical-rama.md:37–39 | — |
| Roles: cashier (visits, vouchers, discharge); doctor (ePrescriptions); pharmacist (dispensing, no double dispensing); accountant (month-end invoices, delivery notes) | digital/kwivuza.md:16–19; services/health-facilities.md:14–17 | kwivuza.roles |
| Eligibility by national ID or RSSB number | digital/kwivuza.md:21; services/health-facilities.md:13; schemes/medical-rama.md:35 | — |
| ePrescription for RAMA since Oct 2025, no paper prescription | digital/kwivuza.md:27; schemes/medical-rama.md:36 | — |
| F-19: 23 days, from up to 6 months, FY2024/25 | services/health-facilities.md:6, 39; digital/kwivuza.md:38 | F-19 (check: true) |
| Also in Kwivuza: capitation vouchers; external consultations; approvals and early refills; invoices by period, revisions; admin adds practitioners | services/health-facilities.md:14, 16, 17, 18; digital/kwivuza.md:18, 20, 21 | — |
| Partner: open all year, online only, since 8 Jul 2025; six parts; review, field visit, result, digital contracts, ~5 working days target | services/health-facilities.md:12, 22–30; schemes/medical-rama.md:43 | kwivuza.start |
| Cover can't be verified → 4044 or a branch | schemes/medical-rama.md:40 | — |
| Freshdesk help centre (Q-75), 4044 | contact.md:9, 18 | kwivuza.help |

**Not used:**
- the paper and trip estimates (illustration only, digital/kwivuza.md:31–33);
- "over 1,026" facilities (unverified, digital/kwivuza.md:39);
- the 2023 promise of "15 days instead of 80" (digital/kwivuza.md:26), which would sit oddly beside the measured 23 days;
- the brochure template claims (digital/kwivuza.md:44).

### What goes
- **The number cards:** they become §1 and the device's result.
- **The before/after:** its estimates aren't usable figures.
- **The two-card feature stack:** one card had no screen, and the voucher is soft.
- **The dark roles band:** it becomes the device. Admin and "others" go into §3.
- **The start steps:**
  - "Become a partner" becomes §4;
  - "check cover", "record visits" and "invoice" are the device's plates.
- **The chips:**
  - "Cover it serves" and "Patients found by" go into the lead and plate 1;
  - KASHA goes into §1.
- **The help ink cards:** they move into the FAQ column.

---

## 5. EjoHeza portal `/en/portals/ejoheza`

**Story:** Open your account with your phone number and save whatever you can, whenever you can, from the phone in your hand. Then follow your balance and claim from the same place.

**Questions, in order**
1. What is it? → hero: the real EjoHeza site.
2. How do I save? → §1, the key device.
3. What's in my account? → §2.
4. No smartphone? → §3.
5. Watch → §4.
6. Questions, and where next → FAQ, S30.

**Different from the EjoHeza scheme page:** that page has the phone dial, the savings curve, the goal picker and the "who it's for" cards. This page has none of them, and no scheme figures. It is about the portal: the screen you save on and what your account holds.

### Running order

| # | Section | Framer id, crop | Surface |
|---|---|---|---|
| 0 | `PageHero` wide. H1 "Save from your phone, whenever you can" and lead (seed). Actions "Open EjoHeza" (white, external) and "No smartphone? \*506#" (quiet, to §3). Under them, `ejoheza-live-landing` (EjoHeza's public site, its Kinyarwanda headline "Gutegura ejo heza hawe bitangirira aha") at most 1200 wide, cut by the stage's foot | S02, `S02-hero-product-window-1440.jpg`, `-390.jpg` | stage |
| 1 | **Key device: the annotated phone** | own device; a visual with notes beside it, as S19's side panel, `S19-feature-stack-side-chat-1440.jpg` | white; drawing on a tint stage |
| 2 | **Your account,** plain rows (below) | S76, `S76-spec-rows-1440.jpg`, `-390.jpg` | white |
| 3 | **No smartphone:** one card. "\*506# does the same on any phone: open an account, save for yourself or a child, check your savings. MTN and Airtel." Quiet button "Every code and line", to the phone page | S46, `S46-inline-cta-card-1440.jpg` | white, tint card |
| 4 | **Watch:** "Iteganyirize na EjoHeza, Episode 1" (Nov 2024, Kinyarwanda) as the film object | S13 | white, one ink panel |
| 5 | FAQ (below), with "Call 5006 free for EjoHeza, or 4044" in its left column | S39 | white |
| 6 | Keep exploring: the other portals and the EjoHeza scheme ("How EjoHeza grows your savings") | S30 | white |

**§2 rows**
- **Sign up:** with your phone number. Savers abroad choose their country's flag.
- **Dashboard:** your balance, your contributions and your payments.
- **Claims:** for yourself, or life insurance for a member who has died.
- **Dependants and settings.**
- **Calculator:** goal, retirement income or Dual Account. It assumes a 10% return and gives estimates, not guarantees.
- **Languages:** Kinyarwanda, English and French.

**§5 FAQ** (seed, trimmed)
- **Kept:**
  - "How do I save for my child?";
  - "Can a foreign resident join?";
  - "How do I claim for myself?".
- **Go:**
  - "How do I save by phone?" (the device and §3);
  - "Can I see what my savings could become?" and "How do I claim for a member who has died?" (§2).

### Key device: the annotated phone, "Any amount, any time, from your phone"

**What is drawn**
- **Lead:** "Sign in with your phone number and send a saving from your mobile money wallet. Your balance is on your dashboard."
- **The phone:** on a tint stage (r24, about 600 tall at 1440), the EjoHeza loop (`public/hero/ejoheza.webm`/`.mp4`, poster `.webp`) in a `PhoneFrame` 250 wide, centred, its foot running off the stage.
  - The loop is the saving screen with an amount being typed.
  - The "Your saving" card with the unconfirmed 50% top-up is not in it (public/hero/manifest.json, note on tile 8).
- **Three notes,** two at the left and one at the right, each 16/24 with a 1px indigo leader ending in a 6px dot on the part of the screen it names:
  1. at the amount field: "How much: any amount, any time";
  2. at the mobile money number: "From your mobile money wallet";
  3. at the Pay button: "Pay, then follow your balance on your dashboard".
- **Quiet button:** "Open EjoHeza".

**What moves (signature motion)**
- The phone rises in. The leaders draw from each note to its dot in turn (300ms each), and each dot pulses once as its leader lands.
- The loop plays, muted, inline and only while in view.

**On phones**
- The phone is 220 wide and centred, with numbered dots (1–3) on the screen and the three notes as a numbered list under the stage.

**Reduced motion and no JS:** the poster (it has no top-up card) with the leaders and dots drawn. No video.

**Gradients:** one (the lit well behind the phone).

**Not a taken device**
- Not the phone dial: no pad, no code, no code typing in.
- Not the goal picker or the area curve.
- It is the real saving screen with its parts named.

### 3D objects and photos
- **3D:** none.
- **Screens:** two, no repeats.
  - `ejoheza-live-landing` in the hero: the real public site.
  - The EjoHeza loop in the device. The same loop is a homepage hero tile; that is another page.
- **Film poster:** `posters/XXiQblSjPkg.webp`, two women and a phone at an EjoHeza street event (1280×720).
- **Go:**
  - `ejoheza-saving-phone`: the 50% top-up;
  - `ejoheza-joining-rw-phone`: its four registration parts aren't in the library;
  - `ejoheza-rssb-mockup`: soft.

### Facts

| Fact | Library | Seed |
|---|---|---|
| Own site and web app, rw/en/fr; phone-number account; save; balance; calculator; claim; \*506# | digital/ejoheza.md:6, 9 | portals.ts ejoheza.hero |
| Kinyarwanda headline "Gutegura ejo heza hawe bitangirira aha" | digital/ejoheza.md:21 | ejoheza.hero (rw) |
| Save any amount, any time; mobile money or banks | schemes/ejoheza.md:16, 17 | — |
| Register or log in by phone number with a country flag for the diaspora | digital/ejoheza.md:11 | — |
| Dashboard, contributions, payments, claims, dependants, settings | digital/ejoheza.md:12 | — |
| Claim for yourself, or life insurance for a deceased member | digital/ejoheza.md:13; services/individuals.md:30 | — |
| Calculator: goal, retirement income, Dual Account; assumes 10%; estimates, not guarantees | digital/ejoheza.md:15; schemes/ejoheza.md:20 | ejoheza.faq |
| \*506#: open, save for yourself or a child, check savings; MTN, Airtel | digital/ussd.md:11 | — |
| Film "Iteganyirize na EjoHeza, Episode 1", Nov 2024 | social-media.md:27; schemes/ejoheza.md:84 | videos.ejoheza |
| Children under 16; foreign residents | schemes/ejoheza.md:11 | ejoheza.faq |
| 5006, 4044 | schemes/ejoheza.md:74; contact.md:9 | ejoheza.help |

**Not used:**
- any scheme figure. F-16, F-17, EJO-01 and the Rwf 0.1bn → 48.7bn series stay on the EjoHeza scheme page, beside its curve;
- "Any amount from RWF 1,000", which is on the design-system screen but in no library file;
- the partners list (digital/ejoheza.md:18): a list of names with no task.

### What goes
- **The number rows and the before/after:** they are scheme figures, already on the scheme page.
- **The two-card feature stack:** it becomes the device.
- **The dark roles band:** informal workers, parents, abroad and heirs are the scheme page's "who it's for". Children and foreign residents stay in the FAQ.
- **The start steps:** they become the device, §2 and §3.
- **The partner chips.**
- **The help ink cards:** they move into the FAQ column.

---

## 6. Phone and USSD `/en/portals/phone-and-ussd`

**Story:** You don't need a smartphone or internet. Keep a handful of numbers: dial a code and follow the menu, or call a free line and talk to someone. If you'd rather go in person, here is where.

**Questions, in order**
1. What can I do from any phone, and what do I dial? → §1, the key device.
2. And in person? → §2.
3. Where do certificates and apps come in? → §3.
4. Prefer the web? → §4.

### Running order

| # | Section | Framer id, crop | Surface |
|---|---|---|---|
| 0 | `PageHero`: H1 "Use RSSB from any phone, no internet needed" and lead (seed). Actions "Call 4044, free" (white, `tel:4044`) and "See every code" (quiet, anchor to §1) | S68, `S68-text-head-1440.jpg` | stage |
| 1 | **Key device: the pocket card** | own device; rows set like S76 spec rows | white |
| 2 | **In person** (below) | S73, `S73-contact-panel-1440.jpg`, `-390.jpg` | white, tint panel |
| 3 | **Certificates and apps,** plain rows (below) | S76 | white |
| 4 | "Prefer the web? Use a portal": the four portals (seed) | S30 | white |

**§2 cells**
- **Pay Mutuelle with an agent:** Irembo agents, banks, Umurenge SACCOs or Mobicash agents.
- **RSSB head office:** Kiyovu, Kigali.
- **Gasabo service centre:** opened 9 Oct 2025, with a digital self-service corner.
- **Shared quiet link:** "All contact details". The branch list isn't published (Q-02).

**§3 rows**
- **Certificates for a claim, on Irembo:** being alive, death, succession, birth and marriage, at irembo.gov.rw or in IremboApp.
- **IremboApp:** Mutuelle payments ("Make payments → Mutuelle de santé").
- **KASHA app:** RAMA medicines delivered at home.
- **An RSSB app:** none is published (Q-73).

### Key device: the pocket card, "Keep these numbers"

**What is drawn**
- **At the left** (400): the H2 and the lead: "They work on any phone, with no internet and no app. Dial a code and follow the menu on the screen, or call a free line."
- **At the right:** one card (about 600 × 470 at 1440, r24), ink with a violet colour field from its top right. Rows with hairlines (white 16%); each row has:
  - the code in JetBrains Mono at 32, white;
  - what it does at 16/24 (≥ 7:1 on ink, measured over the field's brightest part);
  - who runs it as a `QuietStamp` tone "ink".

  | Code | What it does | Runs it |
  |---|---|---|
  | \*506# | EjoHeza: open an account, save for yourself or a child, check your savings | MTN and Airtel |
  | \*909# | Mutuelle de Santé: check your household's members and contributions, and pay | Irembo |
  | \*876# | Pay Mutuelle de Santé, including in instalments | MTN (Q-50 kept as "check") |
  | \*125# | Remove phone numbers registered in your name that aren't yours | — (the seed's "your network" isn't in the library) |
  | \*911# or 9111 | KASHA: prescribed medicines delivered at home, for RAMA members | KASHA |

- **A stub** below a perforation (a dashed hairline with two half-circle notches): "Call free". **4044** RSSB, for every scheme; **5006** EjoHeza.
- **The card's foot:** "Imisanzu has no published code yet. Open imisanzu.rssb.rw in a phone's browser, or call 4044."
- **Under the card,** the lip of a tint sleeve (the pocket it came out of).

**What moves (signature motion)**
- On entry the card rises out of its sleeve by its full height (700ms, `--site-ease-rise`), its rows clearing the sleeve's lip in turn. Once.

**On phones**
- The lead comes first, then the card at 350 wide. Each row shows the code over its words, and the stub sits at the card's foot. Nothing scrolls sideways.

**Reduced motion and no JS:** the card is out of the sleeve.

**Accessibility:** the rows are a description list (code, then what it does). The codes are `tel:` links where a phone can dial them (4044, 5006, 9111).

**Gradients:** one (the colour field).

**Not a taken device**
- Not the phone dial: no dial screen, no pad, no code typing in, which is the dial's own motion.
- It is a card you keep, and the page's only list of codes.

### 3D objects and photos
- **3D:** none.
- **Photos and screens:** none. The page is for someone without a smartphone, and its object is the card.

### Facts

| Fact | Library | Seed |
|---|---|---|
| No smartphone or internet needed; save, pay Mutuelle, check household, call free | digital/ussd.md:6 | portals.ts phoneAndUssd.hero |
| \*506# | digital/ussd.md:11; schemes/ejoheza.md:17 | phoneAndUssd.codes |
| \*909# | digital/ussd.md:12; schemes/cbhi-mutuelle.md:48 | — |
| \*876#, instalments (Q-50) | digital/ussd.md:13; schemes/cbhi-mutuelle.md:48 | — |
| \*125# | digital/ussd.md:14; services/individuals.md:24 | — |
| \*911# / 9111 KASHA | digital/ussd.md:15; schemes/medical-rama.md:38 | — |
| 4044, 5006 toll-free | digital/ussd.md:16, 17; contact.md:9 | — |
| Imisanzu: no code found (Q-76); mobile access through responsive portals | digital/ussd.md:22; digital/mobile-apps.md:10 | phoneAndUssd.faq |
| Agents, banks, SACCOs, Mobicash | schemes/cbhi-mutuelle.md:50 | — |
| Head office Kiyovu; Gasabo service centre, 9 Oct 2025, self-service corner; branch list not published (Q-02) | contact.md:6, 15, 16, 21 | — |
| Irembo certificates; IremboApp Mutuelle | digital/ussd.md:18; schemes/cbhi-mutuelle.md:49 | phoneAndUssd.irembo |
| No RSSB app (Q-73); KASHA, IremboApp | digital/mobile-apps.md:6, 9, 11 | — |

### What goes
- **`DialTiles`** and the seven-row **`RatesTable`**: both become the one card. Cost cells and "Not published" go; only the free lines are marked free.
- **The four "What you can do by phone" steps:** they repeated the codes.
- **The Irembo chips:** they become §3's rows.
- **The FAQ:**
  - the app question becomes a §3 row;
  - Imisanzu by USSD goes on the card's foot;
  - "Which networks does \*506# work on?" is on the card's row.

---

## Build and proof, after approval

**Commits**
1. **One shared-pieces commit:**
   - the portal `story` union and the `[slug]` route;
   - `PageHero` "split" and the 1200 cap, `Faq` `aside`;
   - `GiantYears`, `PullQuote`, `ScreenCells`, `VideoRows`, `InlineCard`, `ChannelPanel`;
   - the six devices.
2. **One commit per page** (six).

**Proof**
- Screenshots at 1440 and 390 to `/private/tmp/claude-501/s/427275932207/scratchpad/site-stories/B/<page>/`.
- Each device in its default, reduced-motion and no-JS states.
- The router's highlight on hover and focus.
- **Contrast measured:**
  - the stack's labels and numeral on the stage;
  - the pocket card's rows over its colour field;
  - stamps on ink;
  - numerals at their faintest 5%;
  - the router's secondary audience lines;
  - the record's row labels.
- Every screen checked at its frame at 1x and 2x, as in the table above.
- `/en` and `/rw` return 200 for all six pages. Typecheck and build pass, with no console errors.

**Pixel check at 1440** (must stay identical)
- `/en`: the homepage portals stage reads `portals[].screens`, `summary` and `offline`, which don't change.
- `/en/for-individuals`, `/en/for-employers` and `/en/for-health-facilities` (portal rows).
- `/en/services`, one service page, one scheme page and one life page.
- `/en/styleguide`: its `PageHero` sample is pinned to its current screen.

---

## Open questions and assumptions

1. **"One invoice."** digital/ishema.md:6 says Ishema "issues one invoice". services/employers.md:15 and digital/ishema.md:24 say pension and occupational hazards are paid (or declared) separately from the November 2026 declaration. The plan never says "one invoice", keeps the November 2026 note in the Pay cell, and drops the screen that shows one combined November payment. If the owner knows it is still one invoice, the device's middle station can say so.
2. **Which two steps.** The library gives "23 → 2 manual steps" but not which two remain. The untangle shows the whole straight path and doesn't name "the two".
3. **Kwivuza has no real product screen** beyond its public sign-in page (docs/ASSETS.md:31, 67). The hero uses that page at ≤ 880 wide; the mock-up, the voucher crop and the Kwivuza loop are soft. A signed-in screenshot from the Kwivuza team would let the hero show the product itself.
4. **Screens that contradict the library go,** even though they are sharp:
   - `imisanzu-life-certificate`: an upload in Imisanzu, where Irembo validates;
   - the Imisanzu claim screens: maternity and medical-refund claims;
   - `ishema-paying-contributions`;
   - `ejoheza-saving-phone`.

   They are design-system examples (docs/ASSETS.md:56), so the made-up data in the screens kept stays as today's stand-ins.
5. **Outside the batch, flag only** (not fixed here). The homepage portals stage shows:
   - `ejoheza-saving-phone` with the unconfirmed "Government top-up (50%)";
   - `imisanzu-life-certificate`, which contradicts the Irembo check;
   - `kwivuza-voucher`, a soft crop of the mock-up.

   The homepage hero tile for Kwivuza pans over the same soft mock-up. These belong to a homepage pass.
6. **No people.** S-07 (the first employer on Ishema) and S-08 (the retired professor) need consent (stories.md:3, 16, 17). The library has no EjoHeza saver or Kwivuza facility story (stories.md:32, 33). The only quote in the batch is the CEO's at the Imisanzu launch (digital/imisanzu.md:51).
7. **Unverified figures left out:**
   - Imisanzu "1.5 million+";
   - Kwivuza "over 1,026";
   - the paper and trip estimates;
   - Ishema 16,000+ and 28,000+;
   - "Any amount from RWF 1,000".

   Check flags on the figures used are kept.
8. **EjoHeza portal without figures.** All scheme figures stay on the EjoHeza scheme page, where the curve and the member count tell them. The portal page is about the screen and the account.
9. **The phone page without a FAQ.** Its three questions are now answered on the card and in §3. Network charges for codes aren't in the library, so the card marks only the free lines.
10. **Shared component changes:**
    - `PageHero` gets an opt-in split layout and caps its screen at 1200 wide. Only portal pages and the styleguide sample pass a screen; the sample is pinned.
    - `Faq` gets an optional `aside`.
    - Both default renders are unchanged.
11. **The EjoHeza loop appears twice on the site:** as a homepage hero tile and in the EjoHeza portal's device. These are different pages, so the "no screen twice on a page" rule holds.
12. **New English strings** (headings, device labels, router tasks, the card's lines) are short UI copy built from the library's facts. On `/rw` they fall back to English, as in batch A. The Kinyarwanda titles of the Ishema and EjoHeza films stay as published.
13. **Library blockers:** none block a page. The thinnest is Kwivuza's screens (item 3).
