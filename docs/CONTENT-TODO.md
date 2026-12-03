# Content RSSB must supply

Pages built on what the content library (`rssb-web-research/content/topics`) holds today. Where it is thin, the page stays short and says what it can; nothing is padded. Each row is what RSSB needs to send so the page can say more. Open question ids are from `rssb-web-research/content/OPEN-QUESTIONS.md`.

## From T5 (service pages, hubs, life moments)

### The five thinnest service pages

| Page | What it says now | What RSSB must supply |
|---|---|---|
| `/services/employers/clearance-certificate` | Three steps (sign in, request, view and print) and where compliance status shows | What the certificate is for and who asks for it; who is eligible (fully paid? filed every month?); the exact Ishema menu path; how long it takes; how long it is valid; whether it is free; what to do when it is refused; a real screenshot |
| `/services/individuals/life-certificate` | Two steps (certificate of being alive on Irembo, checked by Imisanzu) and the 2025 deadline | This year's deadline and each year's date; the Irembo service name and fee, if any; what happens if a pensioner misses it (pension paused? how to restart?); whether pensioners abroad or in hospital can do it another way; how OH annuitants and children 18–25 do it; a real Imisanzu screen of the check |
| `/services/health-facilities/check-eligibility` | Three steps in Kwivuza, by national ID or RSSB number | What the screen shows for covered, not covered and Mutuelle not fully paid; what the facility does when cover can't be confirmed (beyond the patient calling 4044); the public help centre address (Q-75); real Kwivuza screenshots (none exist yet) |
| `/services/employers/create-rssb-numbers` | Three steps; one number for life | Where in Ishema to add an employee; what to enter besides the national ID (foreign staff with a passport?); how long a new number takes; what happens with a mismatch on NIDA; whether employees are told their number (SMS?) |
| `/services/individuals/get-rssb-number` | Through the employer (automatic) or at a branch for voluntary members | The branch list and hours (Q-02); whether a voluntary member can now get a number online; what to bring to the branch; how a member finds an existing number they have forgotten |

### Other gaps the pages mark (review mode `?review=1`)

| Where | Gap | Question |
|---|---|---|
| Every page that says "at a branch" | No branch list, addresses or hours | Q-02 |
| Declare and pay contributions, employers hub | The monthly declaration and payment deadline | Q-77 |
| Employer rates (service page and hub) | Occupational hazards base (gross or basic salary); maternity 0.6% still current; Mutuelle 0.5% employee subsidy rule | Q-36, Q-52, Q-48 |
| Join and pay for Mutuelle | The gazetted 2026 premium table (a Rwf 10,000 tier is also reported); *876# instalments; which foreigners can join | Q-45, Q-50, Q-49 |
| Apply for an old-age pension, individuals hub | The early-retirement age; the list of cases for withdrawing early | Q-30, Q-32 |
| Employers hub | Whether the 7-employee minimum for joining RAMA still applies | Q-41 |
| Hurt at work | Confirmation that every work-injury claim step is online | Q-55 |
| Check contributions | Whether Imisanzu has a USSD code | Q-76 |
| Health facilities | The public address of Kwivuza's help centre for staff; current number of facilities and payment time | Q-75, Q-72 |
| Become a partner | The 5-working-day review is a target from an internal note: confirm it as current practice | — |
| Save with EjoHeza | The return figure (about 12% a year, cited in December 2025) and the incentive rules; the reform's status | Q-64, Q-62 |
| Life moments, hubs | Consented stories for each moment and audience | Q-03 |

### Content that could not be placed

- Fees: no service in the library states a fee, except the KASHA delivery fee (Rwf 590–1,770, on the individuals hub). The At a glance panels therefore leave out cost for most tasks.
- Processing times: only maternity reimbursement (30 days), facility payment (23 days) and the partner review target (about 5 working days) are in the library.
- Step-by-step menu paths inside Imisanzu, Ishema and Kwivuza: the library names features, not menu labels, so steps say what to do, not which button to press. The one exception is IremboApp's "Make payments → Mutuelle de santé".
- P2 and P3 tasks (24): listed on `/services` with "Page coming", and on the hubs after the built tasks under one line, "Guides on the way" (T8); their facts are in the library and each needs a page entry in `content/seed/services.ts`.

## From T6 (Impact: investment, key figures, stories, reforms)

### Questions for the Investment team

| Where | Gap | Question |
|---|---|---|
| Investment hub › Where the money is; key figures F-08 | The 63% / 28% / 9% split by asset class has no date, so the bar is stamped "Undated" | Q-23: the date of this split, and a current split by sector (the 11 sectors) |
| Portfolio › count; every "Named in RSSB's portfolio" card | 35+ companies is the FY2024 count, before the 2026 acquisitions; 12 named holdings have no published stake or sector | Q-20: the current count and list by sector; RSSB's stakes in BK Group, MTN Rwanda, Bralirwa and the others; confirm the plain sector given on each card (Banking, Beverages, Cement, Tourism, Telecoms, Medicines, Forestry, Agro-processing) |
| Portfolio, Inyange story | Inyange at 100% after 27 Aug 2026 (one outlet reports a Brookside stake) | Q-21: a one-line confirmation |
| Investment hub › How decisions are checked; how we invest › Who oversees it | No public description of who approves a deal (board, investment committee, thresholds); the press asked for the Inyange and Ruliba prices | Q-27: how deals are approved, and what RSSB will say about the 2026 deal prices |
| Portfolio › Akagera Medicines, Ultimate Forests Company | Legal names and stakes | Q-26, Q-29 |
| Portfolio › SME Growth Fund | Is the Rwf 30bn SME fund from the pension reform the same as the US$30m Enko fund? | Q-28 |
| Portfolio › Kigali Green Complex | Left out until its status is confirmed | Q-24 |
| Returns by year | No return for FY2019/20, FY2021/22, FY2022/23; FY2024/25 is 15.06% (press, post-audit) against 14.2% pre-audit | Q-22, K-31: the audited returns for every year |
| Key figures › Money by year; total assets chart | FY2018/19–FY2023/24 were read by OCR from scanned statements; FY2024/25 statements could not be opened | Q-83: the PDFs (or a public link) to check every digit, and the FY2024/25 audited figures |
| How we invest › The investment policy | The IPS date "12/04/2020" is ambiguous; the medical-scheme IPS copy is truncated | The exact date, and whether a newer policy has replaced it |
| Investment hub › Landmarks | Regional retail complexes (Musanze, Karongi, Nyanza, Rwamagana, Kigali) come from the beta site, undated | Confirm the list and names |
| Impact claim | "300,000 jobs" from portfolio companies is not used | Q-25: source and method |

### Questions for Communications

| Where | Gap | Question |
|---|---|---|
| Stories | Only five stories can run: two RSSB pensioner videos, Inyange (a company fact), and two told with public figures (Mutuelle at 25, Zero paper, zero trip) | Q-03: consent for S-01 to S-09; commission a mother on maternity leave, an injured worker, an EjoHeza saver (informal sector, diaspora) and a health facility on Kwivuza |
| Pensioner stories | No quote is published for Kankindi or Pierre Celestin, so the pages carry none. In T8 each page was cut to who they are, the video and the one pension fact that applies to them, so they no longer pad | A short quote each, in their own words, approved by them; what each one did and how long they contributed, if they agree |
| "Faces of RSSB" (S-12) | Left out: no name, photo or detail in the library | The staff stories as published on LinkedIn, with consent |
| Key figures | Net Promoter Score 52.9 (target 70) left out | Q-12: may it be published? |
| Key figures › Members | "12 million+" adds overlapping scheme counts | Q-01: a dated count of people, and what it counts |
| `/impact/community` | Left unbuilt: no community work dated 2025–26 | Q-11 and csr.md gaps: recent community giving, with dates |
| `/impact` › Latest | Uses three news items (BK General Insurance, Rwf 3.9 trillion, Heza Estate); their pages are T7 | — |

### Content that could not be placed

- The equity split by sector for FY2022/23 (financial services 45%, real estate 18%, hospitality 8%): too old to show as today's (K-12).
- The rssb.rw "by destination" split (sums to 101%, C-22) and the rssb.rw/rw shares (37% government, 35% finance, 12% housing…): not used.
- The 2010 total assets (Frw 628bn, beta.rssb.rw): eight years before the audited series begins, so it is left out of the chart rather than drawn with a gap.
- Net assets for benefits and net income: in the Money by year table only.
- Facility partners over time (RAMA 810 → 1,152; CBHI 953 → 1,182) and Ishema employers (11,000+ → 21,846): shown as their latest figures, not as series.
- The approved Notion investment script ("How your contribution works", "RSSB as a catalyst"): its figures are out of date (C-13).
- Story pages keep their sources (topic files and headings) in the seed, not on the page.

## From T7 (About, resources and help)

### Items marked for review (`check: true`, shown with `?review=1`)

Leadership and board (`/about/leadership`):

| Item | Why | Ref |
|---|---|---|
| Regis Rugemanshuro, Michelle Umurungi | rssb.rw misspells both names in places ("Rugemansharo", "Umurunji"); the site uses the library's corrected spelling | C-17 |
| Patrick Marara Shyaka, Prof. Senait Fisseha, Alain Ndayishimiye | Spelling taken from the FY2023/24 statements, not rssb.rw | C-34, Q-04 |
| Marcel Mukeshimana (Acting Chair), Yves Gatsimbanyi, Kephers Usenge, Dr Violette Ayingeneye | Board as listed on rssb.rw on 2 Dec 2026; the current board is to be confirmed (the 2024 board also had Liliane Bwakira) | K-30, Q-04 |
| Board note | "RSSB is confirming the current board and the spelling of each name" | K-30 |
| Board portraits | Not shown: the chair's portrait file on rssb.rw is named "CHAIRMAN OF BOARD", so the board list is text only | Q-04 |

Governance and trust (`/about/governance-and-trust`), About and privacy:

| Item | Why | Ref |
|---|---|---|
| "A clean audit opinion" tile, FY2024/25 | From RSSB's results in the press; the audited statements are behind a sign-in | F-23, Q-83 |
| Complaints | No complaints or feedback route is published; the page says it is being confirmed | Q-02 |
| Fraud and whistleblowing | Policies exist (anti-fraud 2018; whistleblowing) but no public text | Q-83 |
| Organic Law 001/2016 | Status not confirmed | Q-82 |
| Mission | rssb.rw wording used; the law's wording is shorter | Q-13 |
| Privacy page | A short version of RSSB's published privacy notice; the full text is for RSSB Legal | Q-85 |
| Contact › opening hours, branches | Not published | Q-02 |
| Help › Kwivuza help centre | Public address being confirmed | Q-75 |

News articles: FY2024/25 return 15.06% vs 14.2% (K-31); "where the money is" (Q-23); SONARWA majority holding (reported, Q-20); the 2% occupational hazards base (Q-36); the financial statements file (Q-83).

### Decisions made

- News feed from 2020 on (41 entries); 1962–2019 milestones live on the history page. Rows marked ◐ in news-timeline.md are left out of both (ISSA 2011, EjoHeza start year, online pension applications, EjoHeza reform law status, Inyange and Ruliba full ownership).
- Five articles, the ones with enough in the library and already linked from the homepage and Impact: separate pension and OH declarations, the 2024/25 statements, BK General Insurance, Rwf 3.9 trillion, Heza Estate. Other entries lead to the page that already tells the whole story (a reform, a portal, a story) or stay feed-only.
- The mega-menu "Latest" cards and the homepage notice now lead to the article or page behind them.
- Help centre questions are reused by id from the scheme and portal pages (faq.md: answers come from the corrected scheme files).
- Publications: no row links to an rssb.rw file (all behind a sign-in, C-20, C-31); 22 rows say "An archived copy exists" (Internet Archive), for RSSB to re-host. Only the World Bank report links out.
- The PM Order on the Union of Beekeepers is left out of the laws library (not about RSSB; may be deliberate, C-25, C-42, Q-80).
- Names are shown in title case ("Regis Rugemanshuro"), as on the homepage, with the library's spelling; rssb.rw prints surnames in capitals.
- Careers shows no open roles: the five adverts on rssb.rw on 2 Dec 2026 had passed their closing dates (C-23).

### Questions for Communications

| Where | Gap | Question |
|---|---|---|
| Contact, help, every "visit a branch" task | No branch list, addresses or opening hours; no complaints route | Q-02 |
| Help centre | Is there a public help centre or live chat for members? "Chat with us" goes nowhere | Q-75 |
| News | Who writes and approves news in the CMS? Old news (2022–25) to recover and redirect | C-40, Q-84 |
| About › strategy | The 2026– five-year strategy and its goals are not public | Q-10 |
| Governance and trust | How to present the Auditor General's pension-management audit and the calls to disclose acquisition prices (stated as fact only for now) | Q-09, Q-27 |
| About › hero | "12 million+ members" is undated and overlaps across schemes | Q-01 |

### Questions for Legal

| Where | Question | Ref |
|---|---|---|
| Publications, laws | Every document as a file the site can host, including the FY2024/25 statements, the anti-fraud and whistleblowing policies | Q-83 |
| Privacy | The final privacy notice text for the site; who signs it off | Q-85 |
| Terms of use, accessibility | The texts (pages left unbuilt) | — |
| Laws | Law 05/2015 text; EjoHeza orders; 1974 decree title; Ministerial order "20/39"; Organic Law 001/2016; the Feb 2026 Mutuelle order | Q-30, Q-63, Q-81, Q-82, Q-45 |
| Laws › Beekeepers' order | Keep or remove? (left out) | Q-80 |

### Questions for HR

| Where | Question | Ref |
|---|---|---|
| Careers | Internships or graduate programmes? (the old FAQ answer is wrong) | Q-90 |
| Careers | Who owns vacancies in the CMS, and can expired adverts close automatically? | Q-91 |
| Careers | Consent to keep the staff collage from rssb.rw; more photos of staff at work | — |

### Content that could not be placed

- Leadership: Louise Kanyonga (former Deputy CEO) and Ivan Magwene (Head of Communications, press only) are not listed: not part of the current executive team on rssb.rw.
- The Strategic Plan 2020–25 progress figures (restructuring 76%, IT 70%) and the Net Promoter Score (Q-12): left for a strategy page.
- Regional role (ECASSA chair from Nov 2018) is in the history only; ISSA 2011 certificate (◐) left out.
- Community and remembrance (csr.md): Kwibuka 32 is a feed entry; the rest waits for `/impact/community`.
- Partnerships (partnerships.md): waits for `/about/partnerships` (P3).
- Tenders: no list exists (Q-95).
- The Kinyarwanda careers page (rw__career.md) and history paragraph: only the mission and existing menu labels are used in Kinyarwanda (TRANSLATION.md).
