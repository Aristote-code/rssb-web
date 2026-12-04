# Corrections log

> Merged 2026-12-02 (pass 5). **Content fix** = wording or a figure that must be correct on the new site. **Site problem** = a fault in today's sites (broken links, hosting, stale pages) that the new site or RSSB operations must fix. Source paths are relative to `raw/`.

**Totals: 47 corrections — 38 content fixes, 9 site problems.**

## Site problems (9)
| ID | Where | Problem | What's right / action | Evidence |
|---|---|---|---|---|
| C-19 | rssb.rw everywhere; Imisanzu and Ishema links | "Tenders", "Insights & Blog", "Chat with us" link to `#`; /tenders, /blog, /news, /contact, /faq return 404; the portals link to dead old-site URLs; search engines index dead PDFs | Build these pages; add 301 redirects | HTTP checks, 2026-12-02 |
| C-20 | rssb.rw/publications | Every document is hosted on one staff member's personal OneDrive; "Voluntary affiliation" points to the same file as "Investment portfolio 2024" | Host documents in the CMS with stable URLs; fix the duplicate | rssb-rw/publications-full-list.md |
| C-23 | rssb.rw/career | Four roles with deadlines of 6 and 27 Nov 2026 still showed "Open" on 2 Dec 2026 | Close expired roles automatically | rssb-rw/career.md |
| C-27 | ejoheza.rssb.rw | History section headed "2026"; figures show "0" without JavaScript | Use the founding year; render figures on the server | portals/ejoheza__about.md |
| C-28 | beta.rssb.rw | Publicly reachable: raw translation keys, © 2025, old CBHI premiums, a former Deputy CEO, a broken blog, /publications returns HTTP 500 | Take it offline or password-protect it; it competes with rssb.rw in search | portals/beta-rssb-rw__*.md |
| C-29 | rssb.rw nav | No EjoHeza scheme page (the menu jumps to ejoheza.rssb.rw); "Mission & Vision" and "Leadership" open generic pages | Give EjoHeza a scheme page like the other five; build real About subpages | rssb-rw/home.md |
| C-31 | rssb.rw/publications (all 39 links) | As of 2 Dec 2026 **every link opens a Microsoft sign-in page**: no public document is readable | Same as C-20, urgently | HTTP check |
| C-35 | Old rssb.rw (/fileadmin, /uploads) | 155 document URLs return 404 | Recover the copies from the Internet Archive; add 301 redirects | documents/archived-rssb-pdfs.md |
| C-40 | Old rssb.rw news | 2022–2025 articles and FAQ pages (16 EN, 34 RW, 20 FR) return 404 but are still in search results | Recover them; add 301 redirects. 13 news items already recovered | press/rssbrw-archived-article-urls.md |

## Content fixes (38)
| ID | Where | Said | Correct | Evidence / status |
|---|---|---|---|---|
| C-01 | Notion | "IHBS" listed among the schemes | IHBS is the **Intelligent** Health Benefits System, the platform behind Kwivuza, not a scheme (see C-41) | notion/brief-videography.md |
| C-02 | Notion (Ishema doc) | IFMIS owned by "Ministry of Commerce and Finance" | MINECOFIN | notion/ishema-product.md |
| C-03 | Notion Kinyarwanda web script | Machine-translated: "Equity" → "UBUJURA" (theft); BRD → central bank; CTA reads "go along with our fraud"; "Since 2010" → "until 2010" | **Do not use.** A professional Kinyarwanda writer must work from the corrected English (Q-06) | notion/web-design-scripts-rw.md |
| C-04 | Notion | "AIitel Money" | Airtel Money | notion/ishema-product.md |
| C-05 | Notion | CO₂ formula ("km per trip / 192 petrol engines") | Unusable. Publish no CO₂ claims without a proper emissions factor | notion/ecofriendly-calculation.md |
| C-06 | Notion | "Ultimate First Company (UFCL)" | **Ultimate Forests Company**; confirm the legal name (Q-29) | notion/feedback-investment.md |
| C-07 | Notion | "Fixed Asset 65%" | **Fixed income** 65% (FY2024 Q4) | idem |
| C-08 | Notion Kwivuza brochure | "[Health Organization Name] reduced delays by 90%" | Template text. Don't publish | notion/brochure-kwivuza.md |
| C-09 | Notion product metrics | Maternity "10 million / 3 million / 100,000 per claim" | Illustrative examples, not data | notion/product-metrics.md |
| C-10 | Notion script | "{https:rssb.rw}", "Member's and Growth", "Approved Scrips" | https://rssb.rw · "Members and growth" · "Approved scripts" | notion/web-design-scripts-en.md |
| C-11 | Notion storyboard | "gold-rated Lead and well smart" | **LEED** Gold and **WELL** certified | notion/storyboard.md |
| C-12 | Notion partner registry | RRA, BNR, MIFOTRA listed as "private sector or financial institution" | Government institutions | notion/partnership-registry.md |
| C-13 | Notion script and storyboard | FY22/23 investment figures (US$1.72bn; 13% real estate; "aiming for 15%"; KGC 2026…) | Superseded. Use the [fact sheet](topics/fact-sheet.md) | notion/feedback-investment.md |
| C-14 | Notion Ishema diagram | Labels | IPPIS belongs to MIFOTRA; NIDA validates personal data | notion/ishema-product.md |
| C-15 | rssb.rw pension FAQ; careers FAQ | Pension "15% = 7.5% + 7.5%" | **12% (6% + 6%) to Dec 2026; 14% from Jan 2027.** 15% is the RAMA rate | documents/presidential-order-086-01-2024-pension-rate.md |
| C-16 | Ishema FAQ and calculator help | "3% + 3%" | 6% + 6% (2025–26), 7% + 7% from 2027. Also fix in the Ishema app | idem |
| C-17 | rssb.rw senior management | "Regis RUGEMANSHARO", "Michelle UMURUNJI" | **RUGEMANSHURO**, **UMURUNGI** | rssb-rw/senior-management.md |
| C-18 | rssb.rw careers FAQ | Internships question answered with the medical contribution rate | Real answer needed from HR (Q-90) | rssb-rw/career.md |
| C-21 | rssb.rw pension page | (a) international-organisation card repeats other text; (b) voluntary "typically 6%"; (c) "Benfits"; (d) "Eligibe" | (a) real rule needed (Q-31); (b) **12%**; (c) "Benefits"; (d) "eligible" | rssb-rw/schemes__pension-scheme.md |
| C-22 | rssb.rw investment page | Real estate shown as both 9% and 12%; destination split sums to 101%; insurance copy under the investment heading; "incures"; US$1.8bn and 13M+ | One dated, consistent set; investment-specific copy | rssb-rw/rssb-investment.md |
| C-24 | rssb.rw OH page | Benefits and online claims "Coming soon" | Already live in Imisanzu (employees) and Ishema (employers) | portals/imisanzu__text-catalogue.md |
| C-25 | rssb.rw publications | PM Order on the Union of Beekeepers listed as an RSSB law | Remove, or explain (see C-42; Q-80) | rssb-rw/publications-full-list.md |
| C-26 | Several pages | "Benfits", "Chemotheraphy", "Physiotheraphy", "applicance", "Occupation Hazard", "committment", "Annoucement", "Simply and accelerate", "info.rssb.rw", "practitionner", "Essencial", "Birthday Certificate"; [rw] "izabukukuru", "ushoborea", "rysange", "cumin a bine" | Spell-check all copy; [rw] fixes need a Kinyarwanda editor (Q-06) | various |
| C-30 | rssb.rw home and investment | Vaccine/healthcare testimonial doesn't name the company | Name it (likely **Akagera Medicines**); confirm name and stake (Q-26) | rssb-rw/about-rssb.md |
| C-32 | rssb.rw publications | "Decree-Law No. 22 of 19 August 1974 … General Statute of Employees" | The social security decree-law is "of 22 August 1974"; check the file and fix title and date (Q-81) | documents/strategic-plan-2020-2025.md |
| C-33 | rssb.rw publications | "New MLB Law", dated July 2026 | **Law n° 049/2024 of 04/06/2024** amending Law 003/2016 | documents/law-049-2024-maternity.md |
| C-34 | rssb.rw board list | "NDAYISHIMINYE", "Shyaka Patrick MARARA", "Prof. Fisseha SENAIT" | "Alain NDAYISHIMIYE", "Patrick MARARA SHYAKA", "Prof. Senait FISSEHA"; confirm (Q-04) | documents/fs-2023-24.md |
| C-36 | rssb.rw publications | Law 45/2010 listed as current | Repealed by Law 009/2021; list it as history | documents/law-009-2021-rssb.md |
| C-37 | Notion CSR note | Blood drive status unknown | The 2021 Blood Donation Heroes Drive **did happen** (from 22 Mar 2021). The proposed two-day HQ drive is unconfirmed (Q-11) | documents/press-releases-archive-2018-2025.md |
| C-38 | rssb.rw home and investment | Headline figures without dates | Every figure carries "as at" | documents/press-fy2025-26-and-acquisitions.md |
| C-39 | Press | "RSSB's Director General" | **Chief Executive Officer** (since Law 009/2021) | documents/fs-2023-24.md |
| C-41 | Notion, some press | "Integrated Health Benefits System" | "**Intelligent** Health Benefits System" | press/nt-2023-04-kwivuza-launch.md |
| C-42 | C-25 | Beekeepers' order "uploaded by mistake" | May be deliberate: RSSB backed a pensioners' beekeeping project (2025). Ask before removing (Q-80) | press/nt-2025-10-gasabo-service-centre.md |
| C-43 | Taarifa and others | "Director General" | Chief Executive Officer (see C-39) | — |
| C-44 | rssb.rw basketball article | "14th January 2014" | **14 January 2024** | press/rssbrw-2024-ejoheza-youth-basketball.md |
| C-45 | Press | Mutuelle "25 years" vs "introduced around 2000" | Say "Mutuelle de Santé, 25 years (marked Feb 2026)"; it moved to RSSB in 2015 | press/nt-2026-02-mutuelle-premiums-25-years.md |
| C-46 | Press | "RSSB won" the 2019 ISSA award | The award went to **Rwanda** (its CBHI). RSSB's own ISSA recognitions are the 2011 and 2023 merit certificates | documents/press-releases-archive-2018-2025.md |
| C-47 | rssb.rw home | "12M+ members" undated | Pair it with a year and say what it counts; the schemes overlap (Q-01) | rssb-rw/home.md |
