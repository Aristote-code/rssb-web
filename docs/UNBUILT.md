# Unbuilt routes

Routes the nav, footer or homepage link to that do not exist yet. Their links render (so the site map is complete) but carry `aria-disabled="true"`, no `href`, and go nowhere (`components/site/site-link.tsx`; built paths are listed in `lib/routes.ts`). Remove a row and add the path to `builtPaths` when its page ships. Generated from the seed on 3 Dec 2026 (T2); updated in T3, when the schemes overview and the six scheme pages shipped and the scheme pages added five service links; updated in T4, when the portals overview, the four portal pages and phone and USSD shipped and the Imisanzu page added one service link (`/portals/digital-transformation` stays unbuilt); updated in T5, when the services overview, the 17 P1 service pages, the three audience hubs and the six life-moment pages shipped. The P2 and P3 service pages are content entries on the same template, added later (`content/seed/services.ts` lists every task; give one a `page` and add its path to `builtPaths`). Updated in T6, when the Impact overview, the investment hub, portfolio and how we invest, key figures, the stories hub with five story pages, and the four reform and project pages shipped; `/impact/community` stays unbuilt (P3) and the Impact overview added one news link. `/pensioners`, `/self-employed` and `/diaspora` are P2/P3 hubs. Updated in T7, when About (who we are, history, leadership and board, governance and trust), news with five articles, publications and laws, the help centre, contact, search, careers and privacy shipped. Left unbuilt in T7: `/tenders` (P2; the old page is dead and no tender list exists, tenders.md, Q-95), `/terms` and `/accessibility` (no text in the library), `/about/partnerships` (P3), `/videos` (P3). The scheme notice for medicines at home now leads to the ePrescription and home-delivery page. On 7 Dec 2026 (branch `header`) the footer's legal line gained "Image credits", which links the built `/image-credits`; no new unbuilt link.

34 paths. Search results live at `/search?q=` (T7). Checked in T8: every link to these paths on all 148 pages is `aria-disabled`, and no other unbuilt target is linked.

| Path | Task |
|---|---|
| `/about/partnerships` | P3, left unbuilt in T7 (partnerships.md; logos wanted) |
| `/accessibility` | P3, left unbuilt in T7 (no statement in the library) |
| `/diaspora` | T5 |
| `/impact/community` | P3, left unbuilt in T6 (csr.md has no community work dated 2025–26) |
| `/pensioners` | T5 |
| `/portals/digital-transformation` | T4 |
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
| `/tenders` | P2, left unbuilt in T7 (tenders.md, Q-95) |
| `/terms` | P2, left unbuilt in T7 (terms text from Legal) |
| `/videos` | P3, left unbuilt in T7 |
