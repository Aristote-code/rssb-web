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
