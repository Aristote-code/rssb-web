# Unbuilt routes

Routes the nav, footer or homepage link to that do not exist yet. Their links render (so the site map is complete) but carry `aria-disabled="true"`, no `href`, and go nowhere (`components/site/site-link.tsx`; built paths are listed in `lib/routes.ts`). Remove a row and add the path to `builtPaths` when its page ships. Generated from the seed on 3 Dec 2026 (T2); updated in T3, when the schemes overview and the six scheme pages shipped and the scheme pages added five service links; updated in T4, when the portals overview, the four portal pages and phone and USSD shipped and the Imisanzu page added one service link (`/portals/digital-transformation` stays unbuilt); updated in T5, when the services overview, the 17 P1 service pages, the three audience hubs and the six life-moment pages shipped. The P2 and P3 service pages are content entries on the same template, added later (`content/seed/services.ts` lists every task; give one a `page` and add its path to `builtPaths`). Updated in T6, when the Impact overview, the investment hub, portfolio and how we invest, key figures, the stories hub with five story pages, and the four reform and project pages shipped; `/impact/community` stays unbuilt (P3) and the Impact overview added one news link. `/pensioners`, `/self-employed` and `/diaspora` are P2/P3 hubs.

51 paths. `/search?q=` is where the search forms submit (search results are out of scope for T2).

| Path | Task |
|---|---|
| `/about` | T7 |
| `/about/governance-and-trust` | T7 |
| `/about/history` | T7 |
| `/about/leadership` | T7 |
| `/about/partnerships` | T7 |
| `/accessibility` | T7 |
| `/careers` | T7 |
| `/contact` | T7 |
| `/diaspora` | T5 |
| `/help` | T7 |
| `/impact/community` | P3, left unbuilt in T6 (csr.md has no community work dated 2025–26) |
| `/news` | T7 |
| `/news/assets-reach-rwf-3-9-trillion` | T7 |
| `/news/financial-statements-2024-25` | T7 |
| `/news/heza-estate-unveiled` | T7 (linked from `/impact` › Latest, T6) |
| `/news/pension-and-work-injury-declared-separately` | T7 |
| `/news/rssb-buys-bk-general-insurance` | T7 |
| `/pensioners` | T5 |
| `/portals/digital-transformation` | T4 |
| `/privacy` | T7 |
| `/publications` | T7 |
| `/publications/laws` | T7 |
| `/search` | T7 |
| `/self-employed` | T5 |
| `/services/employers/arrears-and-penalties` | T5 (P2/P3) |
| `/services/employers/audits` | T5 (P2/P3) |
| `/services/employers/compliance-status` | T5 (P2/P3) |
| `/services/employers/declare-a-work-accident` | T5 (P2/P3) |
| `/services/employers/join-medical-scheme` | T5 (P2/P3) |
| `/services/employers/manage-users` | T5 (P2/P3) |
| `/services/employers/public-employers` | T5 (P2/P3) |
| `/services/health-facilities/add-practitioners` | T5 (P2/P3) |
| `/services/health-facilities/dispense-medicines` | T5 (P2/P3) |
| `/services/health-facilities/eprescription` | T5 (P2/P3) |
| `/services/health-facilities/get-support` | T5 (P2/P3) |
| `/services/health-facilities/invoice-rssb` | T5 (P2/P3) |
| `/services/health-facilities/visits-and-vouchers` | T5 (P2/P3) |
| `/services/individuals/apply-invalidity-pension` | T5 (P2/P3) |
| `/services/individuals/claim-ejoheza-benefits` | T5 (P2/P3) |
| `/services/individuals/declare-a-work-accident` | T5 (P2/P3) |
| `/services/individuals/estimate-pension` | T5 (P2/P3) |
| `/services/individuals/join-voluntary-pension` | T5 (P2/P3) |
| `/services/individuals/keep-medical-cover-after-retiring` | T5 (P2/P3) |
| `/services/individuals/medicines-at-home` | T5 (P2/P3) |
| `/services/individuals/report-missing-contributions` | T5 (P2/P3) |
| `/services/individuals/share-data-with-bank` | T5 (P2/P3) |
| `/services/individuals/update-details` | T5 (P2/P3) |
| `/services/individuals/use-cover-at-a-facility` | T5 (P2/P3) |
| `/tenders` | T7 |
| `/terms` | T7 |
| `/videos` | T7 |
