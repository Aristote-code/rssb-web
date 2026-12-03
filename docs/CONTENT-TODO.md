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
- P2 and P3 tasks (24): listed on `/services` and the hubs with "Page coming"; their facts are in the library and each needs a page entry in `content/seed/services.ts`.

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
| Pensioner stories | No quote is published for Kankindi or Pierre Celestin, so the pages carry none | A short quote each, in their own words, approved by them |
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
