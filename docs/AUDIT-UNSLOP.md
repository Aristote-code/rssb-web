# Unslop audit (7 Dec 2026)

A second, stricter pass with the current unslop method (github.com/heydamir/unslop, copy at `~/Documents/rssb-web-research/tools/unslop/skills/unslop/`), asked for by the owner: "remove all slop". The first pass (docs/AUDIT-T8.md) was mostly a code scan and called the site "light slop". Judged from the rendered pages against `references/signs.md`, it is more than that. This is a **full run**, not polish mode.

The direction in docs/BRIEF.md §2 stays (steady, generous, exact; a lifetime in Rwanda; the source stamp as the signature). What changes is how much the chrome is allowed to do.

## Findings

Each line: the sign → where it lives → the fix. "Everywhere" means it comes from a shared component and shows on every page that uses it.

### Surfaces and colour
1. **Violet gradient backgrounds** → every dark band (hero, lifeline, investment, help, footer, all dark page heroes, nav, mega-menus, phone sheet) uses `bg-gradient-guide` (#2a1d8f → #110b3c) → **one solid deep indigo** for every dark surface. No gradient anywhere on the site's own surfaces. Adjacent dark blocks are separated by a hairline.
2. **Gradient icon tiles** → pictogram tiles (schemes, hubs, portal rows, life rows) → on light sections a flat tile in the same solid indigo; on dark sections no tile at all, the art sits on the surface.
3. **Card styling on everything** (border + radius + white fill) → scheme cards, task panels, story cards, door cards, step strips, cross-links, help cells, proof strip, notice bars → keep a boxed card only where the thing is a separate object (a product screen, a video, a table, the search results). Lists of schemes, tasks, steps and links become ruled rows or plain columns.
4. Recorded, not changed: the design system's primary Button has its own gradient (an RSSB brand decision made in the design system). Not ours to restyle here.

### Type
5. **Three families doing five jobs** → mono (JetBrains Mono) is used for eyebrows, audience labels, step numbers, dates, the address bar in screen frames and photo credits, as well as source stamps → mono **only** for the source stamp under a figure and for dial codes. Everything else is DM Sans in the muted role.
6. **Numbered markers** "01 … 06" → the lifeline and some strips → keep numbers only on real step-by-step instructions. The lifeline's line already shows the order.
7. **Too many text sizes per page** → measure each template; headings and body from the BRIEF scale only; no one-off sizes.

### Icons
8. **Icons as decoration** → icons inside the hero chips, on "Sign in to …" buttons, in the three help cells, in footer and list rows, beside tags → drop every icon that names nothing. Keep: the nav chevrons, search, external-link and arrow marks, play, the lifeline nodes.
9. **Two icon styles mixed** (two-tone and line) → one style per role: line icons in controls and lists; two-tone only as a standalone mark, and rarely.

### Components
10. **Pills everywhere** → hero notice pill, five task chips, scheme and topic tags ("Pension", "Coming up", "Schemes", "Investment"), audience tags, sector chips, integration chips → the notice becomes a quiet dated text link; chips become plain text links; tags become muted text. A pill stays only where it is a control (a filter that toggles).
11. **Equal card grids, one after another** → homepage schemes (3×2), schemes overview, hub "schemes that cover you", door cards, portfolio, cross-links → vary the shape: grouped ruled lists, a featured item beside a short list, or a table. No page shows two grids of equal cards in a row.
12. **Fake browser chrome** → the address bar with a lock and a mono URL on every product screen → a plain hairline frame with the same radius; the portal name is already in the caption.

### Landing pages and heroes
13. **Pill badge above the headline** → homepage hero → remove from above the headline; the dated notice sits as a quiet link at the bottom edge of the hero or as the notice bar under it (as scheme pages already do).
14. **Orbit lines and beads behind the hero visual** → homepage hero → remove. The pictogram stands alone, larger, on the solid surface.
15. **Chips stacked under the action** → homepage hero (search + five chips) → the search, then one quiet line: "Popular:" and three or four text links.
16. **A visual on every section** → pictogram tiles on almost every mention of a scheme; photos on every hub tab → pictograms in three places only: the homepage hero, the schemes section/overview, and each scheme's or audience's own hero. Photos where they show a person or place the text is about.

### Visuals
17. **Images that don't sit in the page** → product screens on grey tiles; logos with a baked-in grey square; portraits on grey tiles → screens and logos sit on the page surface with a hairline; no extra grey tile. Portraits keep RSSB's own gold arc (it is RSSB's portrait style) on a neutral tile from the ramp.

### Motion
18. **Everything fades in on scroll** → `Reveal` wraps 35 files' worth of sections and staggered children → remove scroll entrances. One short fade and rise on the hero at load; nothing else moves on its own.

### Copy
19. Sweep every seed file and UI dictionary for: wordy placeholders ("For example, pension" → "Search"), trailing full stops on short strings, slogans that would fit any organisation ("Real people, real cover", "Six schemes, one board": replace with plain, specific headings), any hype word, any heading over 10 words.

### Spacing
20. After the changes above, measure again on every template: section padding, heading-to-content gap, gaps inside groups smaller than between groups, one row height per list, one padding per sibling.

### Template look (watch for after the passes)
21. Hubs and overviews share one shape (dark hero, notice bar, grid). Removing the boxes must not leave every page as "heading + ruled list". Each template keeps one thing that is its own: the lifeline, the compare table, the screen showcase, the growth chart, the timeline, the portrait grid.

## Decisions

- **Solid indigo, no gradient**, on every dark surface. This is the biggest visual change.
- **Mono is for stamps and dial codes only.**
- **No scroll animations.**
- **Fewer boxes, pills, icons and pictogram tiles.**
- The 3D pictograms stay (the owner chose them); they are used less, and bigger.
- Layouts, section order, content and facts do not change in this pass. Making pages more beautiful is the next phase, page by page.

## Found during the pass

Signs from `references/signs.md` that the audit above did not list, found on the rendered pages and in the code during the run (7 Dec 2026). Same format: the sign → where → the fix. All of them are fixed on branch `unslop`.

22. **Pill-shaped bars in a chart** ("charts with … pill shaped bars") → `ranked-list.tsx` (the bar rows on the investment pages) used `rounded-full` bars → square-ended bars with the small radius (`rounded-sm`).
23. **Pills under the help-centre and 404 search** (the same sign as finding 15, in a second component) → `popular-links.tsx`, used by `/help` and the not-found page → the same quiet line as the homepage hero: "Popular" and four text links.
24. **Card styling on more lists than the audit named** (finding 3) → the contact block (help centre, contact, every scheme's help band), the number strip on scheme, portal and impact pages, the library and stories lists (boxed lists with rows inside), the previous / next life-moment cards, the governance proof tiles, the services "moments" strip, the phone page's dial tiles, the portfolio company cards and the logo plates → plain columns or ruled rows under a hairline. Kept boxed: portal chooser cards (each holds a product screen), the featured story and story cards with video, the at-a-glance panel, diagrams, the growth chart, tables, search results, empty notes, menus.
25. **Icons as decoration in more places** (finding 8) → the call icon in the top bar, the footer bottom bar and the phone sheet; the "Sign in to …" login icon on the homepage portal rows; the tick icons in every checklist, portal card task list and the careers benefits; the bulk icons on the document list, role grid ("Who works in Ishema") and governance tiles → removed. Kept: chevrons, search, external link, arrows, play, close, menu, and the lifeline and moment nodes.
26. **Two icon styles in one role** (finding 9) → the site search field used a two-tone search glyph while the nav search button used the line one → line in both.
27. **The four-figure proof strip never went four across** (spacing: a rule that never applied) → `.site-proof`'s 4-column rule lost to the `md:grid-cols-2` utility, so at 1440 the four figures sat two by two → the rule now outranks the utility; four in a row from 1200.
28. **Serif type leaking into small meta** (too many sizes and families) → once the mono counts beside library, portfolio-sector and search-result headings became DM Sans, they inherited the serif from their H3 (serif 14/20 on three pages) → set to `font-sans` explicitly.
29. **Trailing full stops on short strings** (finding 19, wider than the headings) → 73 one-sentence leads, captions, card lines, FAQ short answers and law summaries in `content/seed/**` → full stop dropped (listed below). Paragraphs of several sentences keep theirs.
30. **Numbered markers on non-steps** (finding 6, more places) → the screen showcase's feature list on every portal page and the investment page's four growth points → numbers removed. Kept on real step-by-step instructions (the "How to apply" steps strip, now plain "1 2 3 4", and the service-page step lists).
31. **A mono address under a sign-in button** (finding 5, a case the audit did not list) → the portal host under a service page's primary action (`imisanzu.rssb.rw`) → DM Sans muted.

## What the pass changed in copy

Every string changed in `content/seed/**` and `content/ui/en.ts` (English only; no Kinyarwanda string was touched; no fact, figure, name, date or source changed).

### Headings and labels

| Where | Old | New |
|---|---|---|
| `homepage.ts` schemes | Six schemes, one board | The six schemes RSSB runs |
| `homepage.ts` portals | Do it online, without paper or a trip | RSSB’s four online portals |
| `homepage.ts` stories | Real people, real cover | Members, pensioners and the companies RSSB invests in |
| `homepage.ts` investment | Members’ money at work | Where members’ contributions are invested |
| `impact.ts` investment band | Members’ money at work | Where members’ contributions are invested |
| `homepage.ts` trust | Member first, and open to scrutiny | Who leads RSSB, and who checks its accounts |
| `portals.ts` phone page | No smartphone, no internet, no problem | RSSB from any phone, by short code or free call |
| `about.ts` mission | What we are here for | RSSB’s mission, vision and values |
| `about.ts` trust block | Your data, your complaints, our numbers | Data, complaints, fraud and how we source figures |
| `news.ts` (FY2025/26 results article) | A record year | Contributions up 34% on the year before |
| `audiences.ts` employers video band | Filing that takes minutes | One declaration instead of one per scheme |
| `homepage.ts` hero search placeholder | For example, pension | Search |
| `help.ts` (×3) search placeholder | Scheme, task or question | Search |
| `ui/en.ts` search placeholder | Scheme, task or question | Search |
| `services.ts` services search placeholder | Pension, Mutuelle, declaration | Search |
| `homepage.ts` hero tasks label | Popular tasks | Popular |
| `help.ts` (×3) popular label | People often look for | Popular |

### Trailing full stops dropped

| Where | Old | New |
|---|---|---|
| `about.ts:326` | A board of directors oversees RSSB. | A board of directors oversees RSSB |
| `about.ts:395` | Oversees RSSB as Law n° 009/2021 provides. | Oversees RSSB as Law n° 009/2021 provides |
| `about.ts:402` | Supervises the pension sector. | Supervises the pension sector |
| `about.ts:578` | Integrity, collaboration, accountability, respect and excellence. | Integrity, collaboration, accountability, respect and excellence |
| `about.ts:605` | Your application is reviewed against the role. | Your application is reviewed against the role |
| `about.ts:606` | Where the role calls for one. | Where the role calls for one |
| `about.ts:607` | In person. | In person |
| `about.ts:608` | For the successful candidate. | For the successful candidate |
| `audiences.ts:139` | Dated, from RSSB’s announcements. | Dated, from RSSB’s announcements |
| `audiences.ts:171` | Told in RSSB’s own video. | Told in RSSB’s own video |
| `audiences.ts:175` | In plain words, from the scheme rules. | In plain words, from the scheme rules |
| `audiences.ts:333` | Four schemes, declared together each month. | Four schemes, declared together each month |
| `audiences.ts:354` | Changes to plan your payroll around. | Changes to plan your payroll around |
| `audiences.ts:568` | One partnership application covers either, or both. | One partnership application covers either, or both |
| `audiences.ts:620` | Since claims moved from paper to Kwivuza. | Since claims moved from paper to Kwivuza |
| `impact.ts:257` | Nothing in this sector yet. | Nothing in this sector yet |
| `impact.ts:333` | Study the market and assess the risks. | Study the market and assess the risks |
| `impact.ts:334` | Diversify, and back new ideas. | Diversify, and back new ideas |
| `impact.ts:335` | Invest with confidence, under strong governance. | Invest with confidence, under strong governance |
| `impact.ts:346` | Investments that under-performed were turned round. | Investments that under-performed were turned round |
| `impact.ts:347` | Mature investments were sold at a profit. | Mature investments were sold at a profit |
| `impact.ts:361` | The policy rules them out. | The policy rules them out |
| `impact.ts:372` | Lise Mugisha leads risk management across RSSB. | Lise Mugisha leads risk management across RSSB |
| `impact.ts:533` | No stories for this scheme yet. | No stories for this scheme yet |
| `investment.ts:313` | RSSB’s property developer. | RSSB’s property developer |
| `investment.ts:337` | 548 middle-income homes in Batsinda, Kinyinya. | 548 middle-income homes in Batsinda, Kinyinya |
| `life-moments.ts:448` | You do it in the same application. | You do it in the same application |
| `life-moments.ts:454` | Through Irembo; Imisanzu checks it for you. | Through Irembo; Imisanzu checks it for you |
| `news.ts:467` | About 1,500 homes in Gacuriro. | About 1,500 homes in Gacuriro |
| `news.ts:506` | Employers claim maternity leave benefits in Ishema. | Employers claim maternity leave benefits in Ishema |
| `news.ts:556` | A youth tournament with The Hoops Rwanda. | A youth tournament with The Hoops Rwanda |
| `news.ts:565` | 22% more than a year earlier. | 22% more than a year earlier |
| `news.ts:702` | How the government funds Mutuelle de Santé. | How the government funds Mutuelle de Santé |
| `news.ts:733` | No updates on this topic yet. | No updates on this topic yet |
| `portals.ts:1186` | Employers claim maternity leave reimbursements in Ishema. | Employers claim maternity leave reimbursements in Ishema |
| `portals.ts:1440` | MTN and Airtel. | MTN and Airtel |
| `publications.ts:33` | The last narrative annual report so far. | The last narrative annual report so far |
| `publications.ts:96` | The right to social security. | The right to social security |
| `publications.ts:99` | Gave RSSB the Mutuelle de Santé mandate. | Gave RSSB the Mutuelle de Santé mandate |
| `publications.ts:100` | The original pension and occupational hazards system. | The original pension and occupational hazards system |
| `publications.ts:101` | Pension and occupational hazards rules. | Pension and occupational hazards rules |
| `publications.ts:104` | Household membership, contributions and penalties. | Household membership, contributions and penalties |
| `publications.ts:106` | The old rate: 3% + 3%. | The old rate: 3% + 3% |
| `publications.ts:109` | Lump sums and refunds. | Lump sums and refunds |
| `publications.ts:114` | Employers’ duties for safety at work. | Employers’ duties for safety at work |
| `publications.ts:115` | Safety committees at work. | Safety committees at work |
| `publications.ts:118` | New income categories from July 2026. | New income categories from July 2026 |
| `publications.ts:121` | Public servants’ entitlements. | Public servants’ entitlements |
| `publications.ts:134` | No documents match these filters. | No documents match these filters |
| `publications.ts:213` | No laws match these filters. | No laws match these filters |
| `services.ts:302` | Correct it with a claim in Imisanzu. | Correct it with a claim in Imisanzu |
| `services.ts:438` | Make sure every employer’s payments are there. | Make sure every employer’s payments are there |
| `services.ts:502` | Pensioners send a life certificate each January. | Pensioners send a life certificate each January |
| `services.ts:563` | Civil certificates come from Irembo. | Civil certificates come from Irembo |
| `services.ts:619` | For life, or until they remarry. | For life, or until they remarry |
| `services.ts:626` | When there is no spouse or child. | When there is no spouse or child |
| `services.ts:714` | On irembo.gov.rw or in IremboApp. | On irembo.gov.rw or in IremboApp |
| `services.ts:874` | Including payment in instalments. | Including payment in instalments |
| `services.ts:879` | MTN or Airtel. | MTN or Airtel |
| `services.ts:886` | Or irembo.gov.rw on the web. | Or irembo.gov.rw on the web |
| `services.ts:900` | Banks take one payment for several households. | Banks take one payment for several households |
| `services.ts:999` | For yourself, or for a child. | For yourself, or for a child |
| `services.ts:1007` | In Kinyarwanda, English or French. | In Kinyarwanda, English or French |
| `services.ts:1011` | From abroad, choose your country’s flag first. | From abroad, choose your country’s flag first |
| `services.ts:1155` | Kinyarwanda, English and French. | Kinyarwanda, English and French |
| `services.ts:1272` | It calculates each scheme’s contribution, with PAYE. | It calculates each scheme’s contribution, with PAYE |
| `services.ts:1350` | A bank, internet banking or mobile money. | A bank, internet banking or mobile money |
| `services.ts:1351` | Ishema confirms the payment in real time. | Ishema confirms the payment in real time |
| `services.ts:1793` | Six parts, the same for both schemes. | Six parts, the same for both schemes |
| `services.ts:1799` | Name, location, ownership and contacts. | Name, location, ownership and contacts |
| `services.ts:1800` | Specialities, departments and level of care. | Specialities, departments and level of care |
| `services.ts:1802` | Accreditation, approvals and compliance. | Accreditation, approvals and compliance |
| `services.ts:2022` | No task matches both filters. | No task matches both filters |
