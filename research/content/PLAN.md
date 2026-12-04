# RSSB content harvest

Goal: collect everything RSSB does, from every source we can reach, checked and corrected, so we can map it into the new site. Nothing gets built until the user and I have discussed the map.

## Rules for every pass
- Every fact keeps its source URL, the date published (if shown) and the date we read it.
- Correct as we go: fix typos, out-of-date figures, broken names. Record each correction in `corrections.md` (what it said, what is right, the evidence).
- When sources disagree (e.g. member counts, assets under management), keep both, flag the conflict in `conflicts.md`, and prefer the most recent official source (annual report or audited statements first, then rssb.rw, then press).
- Organisation facts only. Public leadership bios are fine; no private individuals' personal data.
- Never invent text, and never machine-translate Kinyarwanda. Copy the original wording and mark its language.
- Each source's raw text goes in `raw/<source>/…md`. Cleaned facts go in the topic files below.

## Passes (one agent at a time, in this order)
1. **Notion (rssb-digital workspace):** read every page and database the user can see. Use the Notion API if pages are shared with the integration; otherwise read them in Chrome. Note what each page covers and harvest the content.
2. **RSSB's own sites:** rssb.rw (every page, English and Kinyarwanda), the public pages of Imisanzu, Ishema, Kwivuza and EjoHeza, mobile app store listings, USSD codes, Irembo services, and the downloadable documents linked there.
3. **Official documents:** annual reports, audited financial statements, actuarial and strategy documents, and the laws and orders that govern each scheme (Official Gazette, MINECOFIN, MINALOC, BNR).
4. **Press, social and partners:** news coverage (The New Times, KT Press, IGIHE, Taarifa, The EastAfrican, Reuters), RSSB's own LinkedIn, X, Facebook, YouTube and Instagram posts, partner and international pages (ISSA awards, ILO, World Bank, IMF), and portfolio company pages for the investments.
5. **Synthesis:** merge everything into the topic files, resolve or flag conflicts, and write a fact sheet of headline figures with year and source.

## Topic files (`content/topics/`)
- `about.md`: history from 1962 (CSR, RAMA and the 2010 merger), mission, vision, values, governance, board, leadership, strategy, organisation structure, branches
- `schemes/pension.md`, `schemes/medical-rama.md`, `schemes/cbhi-mutuelle.md`, `schemes/occupational-hazards.md`, `schemes/maternity-leave.md`, `schemes/ejoheza.md`: who it covers, contribution rates, benefits, eligibility, how to apply, documents needed, figures, laws, FAQs
- `services/individuals.md`, `services/employers.md`, `services/health-facilities.md`: every task, where it is done (portal, branch, USSD, Irembo), steps and requirements
- `digital/`: one file per product or project (Imisanzu, Ishema, Kwivuza, EjoHeza, mobile apps, USSD, integrations, digital transformation projects): what it does, who it is for, features, launch dates, adoption figures
- `investment.md`: strategy, asset allocation, AUM over time, returns, portfolio companies by sector, real estate projects, landmark investments
- `impact.md`: members, coverage, payouts, CBHI coverage rate, stories, awards and recognition
- `laws-and-publications.md`: every law, order, regulation, report and publication, with links
- `news-timeline.md`: milestones and news by date
- `partnerships.md`, `csr.md`, `careers.md`, `tenders.md`, `contact.md`, `faq.md`
- `fact-sheet.md`: headline figures with year and source

## After the harvest
Map every topic onto a proposed sitemap using the page types from `../sitemaps/synthesis.md`, mark gaps (content RSSB teams need to supply), and publish the map as a page for discussion.
