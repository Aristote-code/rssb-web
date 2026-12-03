# Review the new rssb.rw

The first build of the new public site: 74 pages in English and the same 74 in Kinyarwanda (with English where no Kinyarwanda text exists yet). It runs on this Mac only; nothing is published.

## Run it

```sh
cd ~/Documents/rssb-web
npm run dev -- --port 3320
```

Open http://localhost:3320/en. Stop it with Ctrl+C.

## Look at these first

1. Home: `/en`
2. A scheme: `/en/schemes/pension`
3. A portal: `/en/portals/ishema`
4. A task: `/en/services/individuals/apply-old-age-pension`
5. An audience: `/en/employers`
6. A life moment: `/en/life/retiring`
7. Investment: `/en/impact/investment`, then `/en/impact/key-figures`
8. About: `/en/about`, then `/en/about/leadership`
9. News: `/en/news`, then `/en/news/assets-reach-rwf-3-9-trillion`
10. Phone and USSD: `/en/portals/phone-and-ussd`
11. The same home in Kinyarwanda: `/rw`
12. On a phone width: any page, with the browser narrowed to about 390

## Review mode

Add `?review=1` to any address (for example `/en/schemes/pension?review=1`). Every fact the content library marks "needs check" then shows a small yellow "Check" marker, and a badge in the corner counts them on that page; its "Review notes" link explains the markers. Visitors never see this. Today 60 of the 74 pages carry at least one marker (412 in all).

## Real and sample

- **Facts, figures and dates** come only from the research library; each figure shows its date and source under it.
- **Product screens** (Imisanzu, Ishema, Kwivuza, EjoHeza) are the design system's example screens and RSSB's promotional images, with made-up names and numbers. Sample lines that could be read as real (a payment deadline, support hours, a patient's name) were cut out.
- **Photos** are stand-ins: RSSB's own from rssb.rw where they fit, otherwise free-licence photos of Rwanda, each credited in `public/images/CREDITS.md`.
- **Pictograms** (the nine glass-and-indigo objects) were rendered for this site and are final candidates.
- **Videos** are RSSB's own YouTube videos; the player loads only when you press Play.

## Decided on your behalf

From the brief (§3) and the review of each build step:

- Next.js and Tailwind on the RSSB design system, in its own folder; content as typed files now, ready for Sanity later (`docs/CMS.md`).
- `/en` and `/rw`; Kinyarwanda only where RSSB has its own text, English otherwise, never machine-translated. French later.
- Dark indigo for the hero, menu, footer and a few bands; light sections between. One indigo, not two.
- Serif (Newsreader) for headlines only, DM Sans for everything else.
- Menu: Schemes · Services · Portals · Impact · Resources · About. "Portals" names Imisanzu, Ishema, Kwivuza and EjoHeza.
- Governance and trust under About, in the footer, and as a band on the home and investment pages.
- Service pages: only the 17 most-used tasks have a page; the others are listed as "Guides on the way".
- Portfolio: company cards, no page per company; name plates where there is no logo.
- The source stamp under every number is the site's signature detail.
- Pictograms sit on an indigo tile everywhere (the renders read only on dark).
- The homepage lifeline keeps small icons, not pictograms: life moments are not schemes.
- News starts in 2020; older milestones are on the history page. Five news items have full articles.
- Stories: only RSSB's two published pensioner videos and three told with public figures; no other member stories until RSSB has consent.
- Careers shows no open roles (the adverts on rssb.rw had closed).

## Not built yet

34 linked pages are not built: their links show but go nowhere and are marked as unavailable for screen readers. The list, with the reason for each, is in [`docs/UNBUILT.md`](UNBUILT.md). Most are the 24 less-used service tasks (same template, content ready in the library), plus terms, accessibility, tenders, partnerships, community, videos, the digital transformation page and three audience hubs (pensioners, self-employed, diaspora).

## Top 15 things RSSB must supply

From `docs/CONTENT-TODO.md` and `docs/ASSETS-TODO.md`.

**Communications**
1. Consent for member stories (Q-03), so each scheme and life moment can show a real person, and a short quote from each pensioner in the videos.
2. The branch list with addresses and opening hours, and the complaints route (Q-02).
3. A dated count of members and what it counts, to replace "12 million+" (Q-01).
4. RSSB's own photos: members, staff at work, and the landmarks members' money built (Vision City, Heza Estate, Kigali Golf, Inyange, Ruliba).
5. Who writes and approves news, figures and vacancies once the CMS is live (C-40, Q-84, Q-91).

**Digital Factory (portals)**
6. Signed-in screenshots of Imisanzu, Ishema, Kwivuza and EjoHeza with test data, at desktop and phone size; Kwivuza has none today.
7. Whether Imisanzu has a USSD code, and the public address of Kwivuza's help centre (Q-76, Q-75).

**Investment**
8. The audited return for every year and the FY2024/25 statements as files (Q-22, K-31, Q-83).
9. The current portfolio list with stakes and sectors, and the date of the asset split (Q-20, Q-23).
10. Logos, with permission, for the portfolio companies shown as name plates.

**Benefits and operations**
11. The monthly declaration and payment deadline for employers (Q-77), and this year's life-certificate deadline.
12. The 2026 Mutuelle premium table and the *876# instalment code (Q-45, Q-50).
13. Fees and processing times for each service (only three are published).

**Legal**
14. Every law, order, policy and report as a file the site can host, including the anti-fraud and whistleblowing policies (Q-83).
15. The final privacy notice, terms of use and accessibility statement (Q-85).

**Leadership** (with Communications): plain portraits and a confirmed spelling of every executive and board member (Q-04, C-17, C-34).

## Checks run on this build

Build and types pass. Every page in both languages at 390, 768, 1024 and 1440: loads, no console errors, no sideways scroll, one H1, no skipped heading levels, every image has alt text, no broken internal link. Keyboard: menus, search, sign-in, phone menu, tabs, accordions, filters and video all work without a mouse. Lighthouse accessibility 100 on the ten pages tested; contrast passes AA everywhere. Details: `docs/AUDIT-T8.md`.
