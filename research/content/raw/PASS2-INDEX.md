# Pass 2 index — RSSB's own sites (read 2026-12-02)

Method: Claude in Chrome was not connected, so pages were fetched over HTTP. Hidden tabs/accordions came from the HTML source; client-rendered portals (Ishema, Kwivuza) were read from their public translation files and script bundles; Imisanzu and EjoHeza from their embedded page data. Nothing was signed into or submitted.

| Folder | What | Files |
|---|---|---|
| rssb-rw/ | rssb.rw — all 13 pages in English + 13 in Kinyarwanda (/rw), plus the full 3-page publications list (39 documents) | 27 |
| portals/ | Imisanzu (5 public pages + full EN/RW text catalogue); EjoHeza (3 RW pages + EN/RW/FR catalogues); Ishema (EN/RW interface text + bundle strings and routes); Kwivuza (EN/RW interface text + bundle strings); beta.rssb.rw (8 pages; stale public build) | 26 |
| apps/ | Apple App Store + Google Play search — no RSSB app found | 1 |
| irembo-ussd/ | Irembo Mutuelle payment (IremboApp article), USSD codes *506#, *909#, *876#, *125# | 1 |

Not reached: Irembo service catalogue pages (client-rendered; three Irembo help articles now 404); EjoHeza "Read more" benefit detail pages and the signed-in apps; Imisanzu /onboarding (empty without sign-in). The 39 publications were listed, not downloaded (pass 3).
