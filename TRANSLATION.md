# Kinyarwanda: what is translated and what falls back

English is complete. Kinyarwanda uses only RSSB's own text, taken from rssb.rw/rw
(`~/Documents/rssb-web-research/content/raw/rssb-rw/`). Everything else shows the English text
until a person writes the Kinyarwanda. Never machine-translate.

## Interface strings (`content/ui/rw.ts`)

| Key | Kinyarwanda | Source |
|---|---|---|
| `languages` | Indimi | rw.md, header language menu |
| `languageLabel` | Indimi | rw.md, header language menu |
| `tollFree` | Umurongo utishyuzwa | rw.md, footer "Twandikire" block |
| `contactUs` | Twandikire | rw.md, footer |
| `learnMore` | Menya Byinshi | rw.md, scheme cards |

Falling back to English (need a Kinyarwanda writer):

| Key | English |
|---|---|
| `skipToContent` | Skip to main content |
| `languageLabelFooter` | Language, footer |
| `languageLabelSheet` | Language, menu |
| `imageCredits.*` (the /image-credits page) | Image credits · Who took the photographs on this site, and the licence each is shared under. · Author · Licence · Source · Public domain · Every other picture on this site is RSSB’s own or was made for RSSB. |
| `openMenu`, `mainNav`, `home` | Open the menu · Main · Rwanda Social Security Board, home |
| `searchSite`, `searchPlaceholder`, `openSearch`, `closeSearch` | Search rssb.rw · Scheme, task or question · Search the site · Close search |
| `signInMenu`, `newTab`, `latest`, `callFree` | Sign in to a portal · (opens in a new tab) · Latest · Call free |
| `footerNav`, `social`, `legalNav`, `play`, `photo`, `scrollHint` | Site map · RSSB on social media · Legal · Play video · Photo · Scroll sideways to see every stage |
| `languageSwitch` | Change language |
| `menu` | Menu |
| `closeMenu` | Close menu |
| `search` | Search |
| `signIn` | Sign in |
| `help` | Help |
| `sourceLabel` | Source |
| `review.marker` | Check |
| `review.markerLabel` | This figure needs checking before it is published |
| `review.badgeOne` | 1 item to check |
| `review.badgeOther` | {count} items to check |
| `review.badgeLabel` | Review mode is on |

## Content (`content/seed/`)

Translated from rssb.rw/rw, where the meaning matches the English:

- Site name (and the former top bar): "Urwego rw’Ubwiteganyirize mu Rwanda" (rw__about-rssb.md).
- Tagline and homepage headline: "Buri cyiciro cy’ubuzima tukigendanamo" (rw.md, "Duteza imbere imibereho myiza y’abaturage"; the source ends with "!", dropped per BRIEF §4).
- Nav and footer titles: Pansiyo, EjoHeza, RAMA, Ubwisungane mu kwivuza (Mituweli), Ikiruhuko cyo kubyara, Ibyago bikomoka ku kazi, Reba imisanzu yawe, Saba pansiyo iyo ari yo yose, Andikisha Ikigo cyawe, Saba kwishyurwa ikiruhuko cyo kubyara, Habwa icyemezo cy’ubudakemwa, Genzura ko umurwayi afite ubwishingizi, Uko waba umufatanyabikorwa, Saba kwishyurwa serivise z’ubuvuzi, Ibyerekeye RSSB, Ubuyobozi, Ishoramari, Akazi, Amasoko, Inyandiko zatangajwe, Politiki y’Ibanga, Twandikire; group names Abantu ku giti cyabo, Abakoresha, Ibigo by’ubuvuzi; footer column titles Gahunda z’ubwiteganyirize, RSSB.
- Nav descriptions for Pension, EjoHeza, RAMA and Mutuelle (rw.md header). One spacing typo in the source was fixed: "kubanyamuryango" → "ku banyamuryango".
- Contacts: the head office and postal lines in their rssb.rw/rw form; "Umurongo utishyuzwa".
- Figures: F-01 label "Umutungo ucungwa na RSSB"; F-13 value "Miliyoni 12+" and label "Abanyamuryango bagezweho na serivisi".

Falling back to English: every other nav, footer and featured title and description; the top-level menu labels except About; contact labels; portal audiences; every other figure's value, label and source; every "as at" date.

## Homepage hero subheading (7 Dec 2026)

Falling back to English (need a Kinyarwanda writer): `homepage.heroSubheading`, "Pensions, health cover, maternity leave and savings, for everyone in Rwanda". The seed has `en` only, so /rw shows the English line under its Kinyarwanda headline (marked `lang="en"`), as every other fallback does.

## Homepage and shell (T2)

Translated from RSSB's own Kinyarwanda (rssb.rw/rw, `content/raw/rssb-rw/rw.md`), where the meaning matches:

- Top bar: the free line label "Umurongo utishyuzwa" (also the first help-band cell title, "Umurongo utishyuzwa 4044").
- Nav descriptions: "Reba imisanzu yawe" keeps rssb.rw/rw's line "Genzura uko imisanzu yawe itangwa".
- Audience tabs: Abantu ku giti cyabo, Abakoresha, Ibigo by’ubuvuzi; their task titles where rssb.rw/rw names the same task (Reba imisanzu yawe, Saba pansiyo iyo ari yo yose, Andikisha Ikigo cyawe, Saba kwishyurwa ikiruhuko cyo kubyara, Habwa icyemezo cy’ubudakemwa, Uko waba umufatanyabikorwa, Genzura ko umurwayi afite ubwishingizi, Saba kwishyurwa serivise z’ubuvuzi).
- Hero tasks: Reba imisanzu yawe, Saba pansiyo iyo ari yo yose. Lifeline: "Apply for a pension" step.
- Scheme names: Pansiyo, EjoHeza, RAMA, Ubwisungane mu kwivuza (Mituweli), Ikiruhuko cyo kubyara, Ibyago bikomoka ku kazi.
- CEO: the quote is the CEO's own Kinyarwanda line "Ni mwe tubereyeho" (shown in both languages, `lang="rw"`); his title "Umuyobozi Mukuru" (rssb.rw/rw homepage).

Not shown in Kinyarwanda (need a Kinyarwanda writer): the hero headline's rotating form (`headlineRotation`: the lead "With you at every stage of" and the words life, your career, your family, your savings). Until a writer gives a lead and words that rebuild the rw headline, `/rw` shows its static headline "Buri cyiciro cy’ubuzima tukigendanamo" with no rotation.

Falling back to English (need a Kinyarwanda writer): every other homepage heading, lead, task description, scheme outcome, portal summary, life-moment name and scheme list, story, news item, investment and trust line, the help band, the menu "Latest" cards, the sign-in audiences, the legal line, and the figure labels other than F-01 and F-13.

## Schemes overview and scheme pages (T3)

RSSB's own Kinyarwanda from the scheme pages on rssb.rw/rw (`content/raw/rssb-rw/rw__schemes__*.md`, quoted in `topics/schemes/*.md › Kinyarwanda`). Each rw hero is RSSB's own headline for the same page, not a word-for-word translation of the English promise:

| Where | Kinyarwanda | Source |
|---|---|---|
| Pension hero title | Teganyiriza ejo hazaza hawe, Uyu munsi | rw__schemes__pension-scheme.md (final full stop dropped, BRIEF §4; the capital "Uyu" is RSSB's, for a Kinyarwanda editor to confirm) |
| Pension hero lead | Fata icyemezo cyo guteganyiriza ejo hazaza hawe … zo mu gihe cy’izabukuru. | idem |
| Pension benefit rows | Pansiyo y’izabukuru · Pansiyo y’ubumuga cyangwa uburwayi · Pansiyo y’abasizwe n’uwiteganyirije | idem, benefit cards |
| RAMA hero title and lead | Ubuzima bwacu, Ahazaza hacu · Ubuzima bwawe ni ingenzi. Twiyemeje … n’abawe. | rw__schemes__medical-scheme.md |
| RAMA 85% row, body | RSSB yishyura 85% by’ikiguzi … yishyura 15% bisigaye. | idem |
| Mutuelle hero title and lead | Ubuvuzi kuri bose · Buri wese akwiye kubona ubuvuzi … ku banyarwanda bose. | rw__schemes__cbhi-scheme.md |
| Maternity hero title and lead | Turagushyigikira kuri Buri ntambwe · Dukora ibishoboka byose … uri gukura. | rw__schemes__maternity-leave-scheme.md |
| Maternity 14-week row, body | Umukoresha akomeza guhemba … by’icyo kiruhuko. | idem |
| Occupational hazards hero title | Kurinda ubuzima n’umutekano ku kazi | rw__schemes__oh-scheme.md |
| EjoHeza hero title | Gutegura ejo heza hawe bitangirira aha | ejoheza.rssb.rw (ejoheza__home.md) |
| Breadcrumb "Schemes" | Gahunda z’ubwiteganyirize | rw.md (as the footer column title) |

Typos the library flags in nearby rw text ("ushoborea", "rysange", "cumin a bine") are not in any string used here.

Falling back to English (need a Kinyarwanda writer): every scheme page's meta description, the hero leads of occupational hazards and EjoHeza, the notices, every section heading and lead, the figures' labels, who-it's-for cells, benefit rows other than those above, tables, steps, documents, FAQ questions and answers, the proof cards, the schemes overview (title, lead, cards, compare table, where-to-start strip), and the words around the sections (Home, Step, Latest change).

## Portals (T4)

Kinyarwanda used only where RSSB's own text exists:

- EjoHeza portal headline: "Gutegura ejo heza hawe bitangirira aha" (ejoheza.rssb.rw's own headline, `topics/digital/ejoheza.md` › Kinyarwanda). The English H1 is not a translation of it: "Save from your phone, whenever you can" (T8), written from the facts in ejoheza.md.
- Step and task titles that rssb.rw/rw names the same way (already used in T2): Reba imisanzu yawe, Saba pansiyo iyo ari yo yose, Andikisha Ikigo cyawe, Saba kwishyurwa ikiruhuko cyo kubyara, Uko waba umufatanyabikorwa, Genzura ko umurwayi afite ubwishingizi, Saba kwishyurwa serivise z’ubuvuzi.
- Video titles are shown as published, in Kinyarwanda, with `lang="rw"` on the title in every language.

Falling back to English: every other line of the portals overview, the four portal pages and the phone and USSD page (heroes, figures' labels, before and after, features, roles, steps, chips, help, questions). The portals' own Kinyarwanda interface text (`raw/portals/*locale-rw*`, the Imisanzu text catalogue) is human-written and is the best source for a writer translating these pages.

## Services, audience hubs and life moments (T5)

Kinyarwanda used only where RSSB publishes its own text for the same task or audience (rssb.rw/rw, `content/raw/rssb-rw/rw.md` and `rw__get-rssb-number.md`); two spacing slips in the source were closed ("ukowatangiwe", "ubwishingizibw’indwara"):

| Where | Kinyarwanda | Source |
|---|---|---|
| Get an RSSB number: title and outcome | Tunga nomero yawe ya RSSB · Iyi nomero ni yo ikuranga mu buryo bwihariye, … mu buzima bwawe bwose. | rw__get-rssb-number.md |
| Check my contributions: title and line | Reba imisanzu yawe · Genzura uko imisanzu yawe itangwa | rw.md (as in T2) |
| Register your business: title and line | Andikisha Ikigo cyawe · Tangira ukoreshe serivisi za RSSB zigenewe abakoresha | rw.md |
| Create RSSB numbers: title and line | Nomero iranga umukozi itangwa na RSSB · Saba nimero iranga umukozi itangwa na RSSB | rw.md |
| Get a clearance certificate | Habwa icyemezo cy’ubudakemwa | rw.md |
| Claim maternity leave: title and line | Saba kwishyurwa ikiruhuko cyo kubyara · Tanga ubusabe bwo kwishyurwa amafaranga y’ikiruhuko cyo kubyara | rw.md |
| Join the medical scheme (P2, listed) | Injira mu bwishingizi bw’indwara | rw.md |
| Join the voluntary pension (P2, listed) | Gutanga pansiyo ku bushake | rw.md |
| Update my details (P2, listed) | Kosora imyirondoro yawe | rw.md |
| Become a partner: title and line | Uko waba umufatanyabikorwa · Saba kuba umufatanyabikorwa ufitanye amasezerano n’ubwishingizi bw’indwara | rw.md |
| Check patient eligibility: title and line | Genzura ko umurwayi afite ubwishingizi · Genzura niba umuntu yemerewe gukoresha ubwishingizi bw’indwara | rw.md |
| Invoice RSSB (P2, listed) | Saba kwishyurwa serivise z’ubuvuzi | rw.md |
| Hub names (eyebrow, badge, breadcrumb) | Abantu ku giti cyabo · Abakoresha · Ibigo by’ubuvuzi | rw.md (as in T2) |

Not used, because the meaning differs: "Saba pansiyo iyo ari yo yose" (apply for any pension) is kept for the general "Apply for a pension" links, not as the old-age pension page's title; "Menyekanisha unishyure imisanzu" (declare and pay) covers two pages, so neither takes it; "Manura icyemezo cy’imisanzu yawe" names only half of the record-or-certificate page.

Falling back to English (need a Kinyarwanda writer): the services overview, every other service page line (outcomes, the At a glance panel, checklists, steps, what happens next, questions), the three hubs (titles, leads, tasks, duties, changes, questions), the six life-moment pages, and the words around the sections (At a glance, Steps, Page coming, Before this, After this).

## Impact section (T6)

Translated from rssb.rw/rw (`raw/rssb-rw/rw__rssb-investment.md`), where the meaning matches:

- "Ishoramari" (investment): the investment breadcrumb, the Investment door on `/impact`, the Investment group on key figures, the Investment story filter and the portfolio's explore links (already the nav and footer title).
- "Ishoramari rya RSSB": the investment hub's page title (the rssb.rw/rw page title).

Everything else in the Impact section (the overview, the investment hub copy, portfolio cards, how we invest, key figures, stories and the four reform pages) falls back to English. The rssb.rw/rw investment page's figures (32 companies, 37% in government, sector shares) are older or unverified (K-06, C-22) and are not used. Do not use the Notion Kinyarwanda investment script (it translates "equity" as "UBUJURA", C-03).

## Homepage hero carousel (7 Dec 2026)

New English strings in `content/seed/homepage.ts › heroTiles`, all falling back to English on `/rw` (no RSSB Kinyarwanda exists for them; need a Kinyarwanda writer):

- Tile captions: A pension every month, for life · Check every contribution · Care from Rwf 200 a visit · Of Rwanda covered by Mutuelle · Pension · From 23 manual steps to 2 · Rwf 3.9 trillion invested for members · 4.7 million registered savers · 14 weeks of paid leave · Facilities paid in 23 days · Retired, and paid on the first · About 90% of assets invested in Rwanda · Years of social protection.
- Tile descriptions (screen readers only): the 11 `alt` lines, from `public/hero/manifest.json`.
- Row names (screen readers only): What RSSB does for you · What your contributions build · What RSSB does, and what your contributions build.
- "Photo credits" and the three credit lines (names and licences stay as written).

## About, resources and help (T7)

Translated from RSSB's own Kinyarwanda (rssb.rw/rw), where the meaning matches:

- About: the mission ("Gucunga no guteza imbere gahunda z'ubwiteganyirize…", rw__about-rssb.md); page titles that match the menu: Ibyerekeye RSSB, Inyandiko zatangajwe, Akazi, Politiki y'Ibanga, Twandikire; the CEO's title (Umuyobozi Mukuru).
- Help and search: popular tasks Reba imisanzu yawe, Saba pansiyo iyo ari yo yose.

Falling back to English: everything else on these pages (history, leadership biographies, governance, news, publications and laws, help, contact, search, careers, privacy, not found). rw__career.md and the Kinyarwanda history paragraph exist but are not one-to-one with the new English, so they wait for a Kinyarwanda writer (Q-06).

## Fallback marking and mixed sentences (T8)

- On `/rw`, every line that shows the English fallback is tagged `lang="en"` after the page loads (`components/site/shell/lang-marks.tsx`, fed by `lib/rw-strings.ts`, which collects every `rw` text in the seed and `content/ui/rw.ts`). Lines that are RSSB's Kinyarwanda keep the page language. Checked on all 74 `/rw` pages.
- No sentence mixes the two languages. The one case found, the schemes overview's link names ("About" + the Kinyarwanda scheme name), now reads the scheme name alone on `/rw`.
- The language switch keeps the path on every route (checked on all 148 pages at four widths).
