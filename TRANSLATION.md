# Kinyarwanda: what is translated and what falls back

English is complete. Kinyarwanda uses only RSSB's own text, taken from rssb.rw/rw
(`~/Documents/rssb-web-research/content/raw/rssb-rw/`). Everything else shows the English text
until a person writes the Kinyarwanda. Never machine-translate.

## Interface strings (`content/ui/rw.ts`)

| Key | Kinyarwanda | Source |
|---|---|---|
| `languages` | Indimi | rw.md, header language menu |
| `tollFree` | Umurongo utishyuzwa | rw.md, footer "Twandikire" block |
| `contactUs` | Twandikire | rw.md, footer |
| `learnMore` | Menya Byinshi | rw.md, scheme cards |

Falling back to English (need a Kinyarwanda writer):

| Key | English |
|---|---|
| `skipToContent` | Skip to content |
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
