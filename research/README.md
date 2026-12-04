# Research behind the site

The content library, the sitemap and the design references the site was built from. Copied into the repository on 4 Dec 2026 from the owner's working folder (`~/Documents/rssb-web-research/`), so anyone with the repository has the facts the site rests on. The same content library is also in Notion (workspace `rssb-digital`, page "RSSB Website Redesign").

None of this is uploaded to the live site.

## What is here

| Path | What it is |
|---|---|
| `content/topics/**` | **The source of every fact on the site.** One file per topic (each scheme, each audience's services, each portal, investment, impact, about, laws, news timeline, stories, FAQ, contact). Each has a plain summary, facts with their date and source, Kinyarwanda wording where RSSB's own text exists, proof, and open questions |
| `content/topics/fact-sheet.md` | The headline figures with year, source and how far each can be trusted |
| `content/OPEN-QUESTIONS.md` | Every question for RSSB teams, grouped by team (the `Q-` numbers used across the site's content) |
| `content/conflicts.md`, `content/corrections.md` | Where sources disagreed (`K-`) and what was wrong on the old site (`C-`), with how each was settled |
| `content/INVENTORY.md` | Every content item and whether it is ready, needs a check or is missing |
| `content/raw/**` | The sources as collected on 2 Dec 2026: rssb.rw (English and Kinyarwanda), the four portals' public text, RSSB's Notion pages, extracts from official documents and laws, the YouTube and social summaries. `raw/*INDEX.md` list them |
| `content/NOTION-MAP.md` | Which file became which Notion page |
| `sitemap/SITEMAP.md`, `sitemap/sitemap.json` | The proposed site: 112 pages, 17 templates, each section mapped to the content that fills it. `sitemap/build.py` generates both. Paths say `/platforms/…`; the built site uses `/portals/…` |
| `sitemap/explorer/` | The source of the interactive sitemap page |
| `sitemaps/*.md` | How Framer, Harvey, Legora, Mistral, Rox and Wabi organise their sites, and `synthesis.md`, the page types drawn from them |
| `reference/PATTERNS.md` | The pattern book: layout, type and motion measured on the reference sites, per template. Builders follow it |
| `pictograms/` | The Blender scripts that render the nine pictograms (`build_all.py`), and a contact sheet |

## What was left out, and why

- **Press and partner articles** (`content/raw/press/`, `content/raw/partners/`): each file keeps only the title, link and dates. The article text belongs to its publisher. The facts taken from each are in the topic files with the source named.
- **The extracted reference sites** (about 685 MB of Framer's, Harvey's and others' pages and assets): they belong to those companies. `reference/PATTERNS.md` holds what was learned from them; the screenshot paths it mentions exist only on the owner's Mac.
- **Blender scene files** for the pictograms: large, and the scripts rebuild them.
- **Screenshots** taken during the build and the review.

## Keeping it current

The owner's working folder was the master while the research was being done. From here on, edit the files in this folder and treat it as the master. If the Notion content library is edited instead, bring the change back here.

A note on `content/raw/notion/`: these are RSSB's own internal pages (product briefs, brochures, website scripts). Commercial terms and staff contact details were left out when they were collected, but treat them as internal.
