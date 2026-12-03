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

- Site name and top bar: "Urwego rw’Ubwiteganyirize mu Rwanda" (rw__about-rssb.md).
- Tagline and homepage headline: "Buri cyiciro cy’ubuzima tukigendanamo" (rw.md, "Duteza imbere imibereho myiza y’abaturage"; the source ends with "!", dropped per BRIEF §4).
- Nav and footer titles: Pansiyo, EjoHeza, RAMA, Ubwisungane mu kwivuza (Mituweli), Ikiruhuko cyo kubyara, Ibyago bikomoka ku kazi, Reba imisanzu yawe, Saba pansiyo iyo ari yo yose, Andikisha Ikigo cyawe, Saba kwishyurwa ikiruhuko cyo kubyara, Habwa icyemezo cy’ubudakemwa, Genzura ko umurwayi afite ubwishingizi, Uko waba umufatanyabikorwa, Saba kwishyurwa serivise z’ubuvuzi, Ibyerekeye RSSB, Ubuyobozi, Ishoramari, Akazi, Amasoko, Inyandiko zatangajwe, Politiki y’Ibanga, Twandikire; group names Abantu ku giti cyabo, Abakoresha, Ibigo by’ubuvuzi; footer column titles Gahunda z’ubwiteganyirize, RSSB.
- Nav descriptions for Pension, EjoHeza, RAMA and Mutuelle (rw.md header). One spacing typo in the source was fixed: "kubanyamuryango" → "ku banyamuryango".
- Contacts: the head office and postal lines in their rssb.rw/rw form; "Umurongo utishyuzwa".
- Figures: F-01 label "Umutungo ucungwa na RSSB"; F-13 value "Miliyoni 12+" and label "Abanyamuryango bagezweho na serivisi".

Falling back to English: every other nav, footer and featured title and description; the top-level menu labels except About; contact labels; portal audiences; every other figure's value, label and source; every "as at" date.

## Homepage and shell (T2)

Translated from RSSB's own Kinyarwanda (rssb.rw/rw, `content/raw/rssb-rw/rw.md`), where the meaning matches:

- Top bar: the free line label "Umurongo utishyuzwa" (also the first help-band cell title, "Umurongo utishyuzwa 4044").
- Nav descriptions: "Reba imisanzu yawe" keeps rssb.rw/rw's line "Genzura uko imisanzu yawe itangwa".
- Audience tabs: Abantu ku giti cyabo, Abakoresha, Ibigo by’ubuvuzi; their task titles where rssb.rw/rw names the same task (Reba imisanzu yawe, Saba pansiyo iyo ari yo yose, Andikisha Ikigo cyawe, Saba kwishyurwa ikiruhuko cyo kubyara, Habwa icyemezo cy’ubudakemwa, Uko waba umufatanyabikorwa, Genzura ko umurwayi afite ubwishingizi, Saba kwishyurwa serivise z’ubuvuzi).
- Hero tasks: Reba imisanzu yawe, Saba pansiyo iyo ari yo yose. Lifeline: "Apply for a pension" step.
- Scheme names: Pansiyo, EjoHeza, RAMA, Ubwisungane mu kwivuza (Mituweli), Ikiruhuko cyo kubyara, Ibyago bikomoka ku kazi.
- CEO: the quote is the CEO's own Kinyarwanda line "Ni mwe tubereyeho" (shown in both languages, `lang="rw"`); his title "Umuyobozi Mukuru" (rssb.rw/rw homepage).

Falling back to English (need a Kinyarwanda writer): every other homepage heading, lead, task description, scheme outcome, portal summary, life-moment name and scheme list, story, news item, investment and trust line, the help band, the menu "Latest" cards, the sign-in audiences, the legal line, and the figure labels other than F-01 and F-13.
