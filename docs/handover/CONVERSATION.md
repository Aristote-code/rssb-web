# Conversation log: RSSB website rebuild

Every prompt Aristote gave and every reply Claude wrote, in order, from 2 Dec 2026 to 4 Dec 2026 (Kigali time). Extracted from the Claude Code session "Website revamp". Tool calls and agents' working transcripts are left out; a short note marks when a background agent finished or files were sent. Read `HANDOVER.md` first for the current state.


---

## Prompt 1 — 2 Dec 2026, 13:13

**Aristote:**

> I want to do a website revamp


**Claude:**

Which website are you looking to revamp? I see a few projects in your Documents folder (TWIST, RSSB design system, NPSA tracker). Also, what's the scope you have in mind — a visual refresh of the existing site, a full rebuild with a new stack, or something else?


---

## Prompt 2 — 2 Dec 2026, 13:14

**Aristote:**

> RSSB website


**Claude:**

Let me look at what's already in place for RSSB before we plan the revamp.


You've got a mature design system with ~100+ components, foundations, screen patterns, and templates already built. Before I plan the revamp, I need to understand the scope.


**Claude asked:**

- Which RSSB website are you revamping — the public corporate site (rssb.rw or similar), the design system docs site, or are you building a new website using the DS components? Options: Public corporate site; Design system docs; New website project
- What's the main goal of the revamp — visual refresh, restructure content/IA, rebuild on a new stack, or a full ground-up redesign? Options: Visual refresh; Restructure + redesign; Full rebuild; Specific pages only

**Aristote answered:** Your questions have been answered: "Which RSSB website are you revamping — the public corporate site (rssb.rw or similar), the design system docs site, or are you building a new website using the DS components?"="Public corporate site", "What's the main goal of the revamp — visual refresh, restructure content/IA, rebuild on a new stack, or a full ground-up redesign?"="Full rebuild". You can now continue with these answers in mind.


**Claude:**

Full rebuild of the RSSB public site, using your design system. Let me research the current site and your existing screen templates to shape a solid plan.


I'm auditing the current rssb.rw site and inventorying your design system's page templates in parallel. Once both are back, I'll have a clear picture of what exists today and what building blocks you already have — then we can shape the rebuild plan together.


*[2 Dec 2026, 13:22 · Agent "Inventory DS screen templates" finished]*


**Claude:**

Design system inventory is back. Key finding: the DS has 128 components and 12 page layouts, but they're all built for the signed-in product app. For the corporate site you'll need new marketing patterns (hero, service cards, news/blog, about, etc.) — built on the existing tokens and primitives.

Still waiting on the current rssb.rw audit to complete, then I'll put the full rebuild plan together.


*[2 Dec 2026, 13:24 · Agent "Audit current rssb.rw site" finished]*


---

## Prompt 3 — 2 Dec 2026, 13:24

**Aristote:**

> https://app.notion.com/p/rssb-digital/RSSB-Website-Redesign-42a24abe2ad8800e8ffdddee5bdecf12?source=copy_link


**Claude:**

Both audits are back. Here's the full picture and my proposed rebuild plan.

---

## Current state of rssb.rw

**Platform**: Webflow (static, jQuery 3.5.1), bilingual EN/Kinyarwanda.

**Major problems**: hero images fail to load, mobile is severely broken (blank above the fold), dead links (Tenders, Blog, some "Learn More"), no search, no blog/news despite having a nav link for it, typos in content ("Benfits"), no accessibility, no portal entry from the main site — users must know subdomain URLs.

**What works**: the information architecture is solid — 6 schemes, audience-based nav (Individuals / Employers / Health Facilities), external portals (Imisanzu, Ishema, Kwivuza, EjoHeza). Impact stats (12M+ members, 6 schemes, RWF 3.9T AUM) and investment portfolio story are strong content.

---

## Rebuild plan

**Stack**: Next.js (App Router) + your DS tokens/Tailwind preset + static export to Netlify — same toolchain as the DS docs, so components and tokens flow in directly.

**New marketing patterns to build** (these don't exist in the DS yet):
- Hero section (video/image + headline + CTAs)
- Scheme/service card grid
- Stats banner (impact numbers)
- Portal showcase (screenshots + links to Imisanzu/Ishema/Kwivuza/EjoHeza)
- Testimonial carousel
- Leadership/team grid
- Scheme info page template (tabs: benefits, eligibility, how to apply, FAQ)
- News/blog listing + article template
- Quick links row
- Marketing footer (richer than the product footer)

**Reusable from the DS**: tokens, typography, icons, illustrations, Card, PromoCard, Accordion, Carousel, Tabs, Alert, Announcement, VideoPlayer, LanguageSwitcher, LongForm, Chart, QrCode.

**Sitemap** (17 pages):

| Page | Priority |
|---|---|
| Homepage | P1 |
| About (mission, vision, values) | P1 |
| Leadership | P2 |
| Investment portfolio | P2 |
| Scheme pages x6 (Pension, EjoHeza, CBHI, OH, Maternity, Medical) | P1 |
| For Individuals hub | P1 |
| For Employers hub | P1 |
| For Health Facilities hub | P2 |
| News / Blog (listing + article) | P2 |
| Careers | P3 |
| Contact | P2 |
| Privacy / Terms | P3 |


*[2 Dec 2026, 13:25 · You ran `/model claude-opus-5-5`]*


**Claude asked:**

- Should the new site live in the rb-design-system repo (as a second Next.js app alongside docs) or as its own standalone repo? Options: Inside DS repo; Standalone repo
- How should content be managed — hardcoded for now (fastest to ship), or wired to a headless CMS from the start? Options: Hardcoded first; CMS from day one; MDX files
- What should we tackle first? Options: Homepage + shell; Scheme pages first; Full P1 batch

**Aristote answered:** Your questions have been answered: "Should the new site live in the rb-design-system repo (as a second Next.js app alongside docs) or as its own standalone repo?"="Standalone repo", "How should content be managed — hardcoded for now (fastest to ship), or wired to a headless CMS from the start?"="CMS from day one", "What should we tackle first?"="Homepage + shell". You can now continue with these answers in mind.


**Claude:**

The user shared a Notion brief for the redesign — I'll read it before going further, since it may override parts of my plan.


The Notion connector can't see that page — it hasn't been shared with the "Antigravity" integration. I'll try reading it through your Chrome instead, where you're likely signed in to Notion.


The prototype's source isn't on this Mac (that folder is empty). I'll close the tab and ask how the prototype fits in, since it changes the plan.


**Claude asked:**

- Your Notion brief points to a redesign prototype already live at rssb-website-redesign.vercel.app (task-first hero with search, audience picker, six schemes, life-stage journey, portals, stats, CEO, investment, help). How should the rebuild relate to it? Options: Evolve the prototype; Start fresh; Keep visuals, add CMS
- Where is the prototype's source code? It isn't anywhere in ~/Documents. Options: GitHub repo; Not needed; Somewhere else
- Which headless CMS should the site use from day one? Options: Sanity (Recommended); Payload; Contentful; Strapi

**Aristote answered:** The user answered: "Your Notion brief points to a redesign prototype already live at rssb-website-redesign.vercel.app (task-first hero with search, audience picker, six schemes, life-stage journey, portals, stats, CEO, investment, help). How should the rebuild relate to it?"="Start a fresh with reference to the Inspiration List in the notion page", "Where is the prototype's source code? It isn't anywhere in ~/Documents."="Not needed", "Which headless CMS should the site use from day one?"="[No preference]". Read the answers carefully — they may request clarification, changes, or that you not proceed — and follow what they actually say.


**Claude:**

I read your Notion brief. It links an existing redesign prototype and an inspiration list. You chose to start fresh with the inspiration list as the guide, so the prototype stays out of it and I don't need its code.

**Decided so far**
- **Repo:** a standalone repo that pulls in your design system's colours, fonts and spacing as a package.
- **CMS:** wired in from day one. You had no preference, so I'll use **Sanity** (free tier, fields for both English and Kinyarwanda, works well with Next.js and Vercel). Tell me if you'd rather use another one.
- **First build:** the homepage, top navigation and footer.

**One gap:** your design system only has screens for the signed-in apps. The public site needs new marketing sections, such as a hero, scheme cards, impact stats and news. They'll be built from your existing design system.

**In progress:** an agent is going through Rox, Wabi, Legora, Mistral, Framer and the pictogram post. It will save screenshots to `~/Documents/rssb-web-research/inspiration/` and propose one visual direction and a homepage section order, so we don't use stock photos.

**Next:** when it reports back, I'll show you that direction. Once you approve it, I'll build one homepage section for you to review before doing the rest.

I couldn't open the Notion page through the Notion connector because the page isn't shared with your "Antigravity" integration, so I read it in Chrome. Share the page with that integration if you want me to read or update it directly later.


*[2 Dec 2026, 13:34 · Agent "Study the Notion inspiration sites" finished]*


**Claude:**

The inspiration study is done. I'll check that its screenshots are really there and look at a few before passing on its direction.


The screenshots are there and match the agent's notes. Here is the proposed direction.

## Direction: "calm institution, warm pictograms"

**What the five sites share:** large, light headlines with very few words. One accent colour. Lots of empty space and thin divider lines. Chips. Real product screenshots. A big closing call-to-action. A wide footer that ends in the wordmark.

**What we take for RSSB:**
- **Legora:** its calm, institutional structure, and the CEO message with portrait and signature.
- **Wabi and Mistral:** pictograms and chips.
- **Rox:** its restraint.

**What we leave out:** video heroes (too heavy on slow mobile data), all-black pages, letter-by-letter animation, logo walls and the AI-hype tone.

- **Look:** warm off-white page, one deep RSSB indigo accent, thin divider lines, a column about 1200px wide.
- **Nav:** a thin top bar with the "Official Government of Rwanda" line, the free 4044 number and the language switch. Below it, the logo with Schemes / Services / About / News, a Search button and "Sign in to portals". Menus open as plain lists of links, with no pictures.
- **Homepage order:**
  1. Hero with a task search box and popular tasks.
  2. A switch between Individual, Employer and Health facility, each showing its top tasks.
  3. The six schemes as pictogram cards.
  4. The four portals (Imisanzu, Ishema, Kwivuza, EjoHeza) with real screenshots.
  5. Impact numbers.
  6. CEO message with signature.
  7. Investment, with one large photo.
  8. News and publications.
  9. Help (4044, branches, frequently asked questions) as the closing section.
- **Footer:** link columns, 4044 and branches, social links, a large RSSB wordmark, and a thin band in the Rwanda flag colours.
- **Pictograms instead of stock photos:** one per scheme and audience. For example a pension hourglass, a cradle for maternity, a helmet for work injury, a seedling for EjoHeza. Real photos only for leadership and investment.

**Two things to settle before I build:**

1. **Serif headlines don't match your design system.** It only uses DM Sans. Every inspiration site gets much of its character from its headline font, so this is a real trade-off.
2. **I can't hand-draw the 3D frosted-glass pictograms well enough.** Hand-drawn SVG would fall short of that reference. I can render them in Blender, but glass renders are slow (about 100s each), or generate them with an image tool and clean them up. Flat 2D versions in SVG I can draw well.


**Claude asked:**

- Proposed RSSB homepage direction, "calm institution, warm pictograms": warm off-white page, one deep indigo accent, thin divider lines, Legora-style calm structure. Homepage order: task-search hero, audience switch, six scheme pictogram cards, portals, impact numbers, CEO message, investment, news, help (4044). Go with it? Options: Yes, go with it; Darker / bolder; Change the order
- Headline font: the inspiration sites use a refined serif for big headlines, but the RSSB design system only uses DM Sans. Which should the public site use? Options: Add a serif (Recommended); DM Sans only
- Pictograms for schemes and audiences (pension hourglass, maternity cradle, work-injury helmet, EjoHeza seedling, etc.): hand-drawn SVG can't match the 3D frosted-glass reference. How should we make them? Options: Flat 2D SVG first; Render in Blender; AI-generate + clean up

**Aristote answered:** Your questions have been answered: "Proposed RSSB homepage direction, "calm institution, warm pictograms": warm off-white page, one deep indigo accent, thin divider lines, Legora-style calm structure. Homepage order: task-search hero, audience switch, six scheme pictogram cards, portals, impact numbers, CEO message, investment, news, help (4044). Go with it?"="Darker / bolder", "Headline font: the inspiration sites use a refined serif for big headlines, but the RSSB design system only uses DM Sans. Which should the public site use?"="Add a serif (Recommended)", "Pictograms for schemes and audiences (pension hourglass, maternity cradle, work-injury helmet, EjoHeza seedling, etc.): hand-drawn SVG can't match the 3D frosted-glass reference. How should we make them?"="Render in Blender". You can now continue with these answers in mind.


**Claude:**

Got it: darker and bolder, serif headlines, and pictograms rendered in Blender with one test object first. This is a multi-file build, so I'm switching to your orchestrate workflow.


I'll read the design system's agent rules, brand tokens and font setup first, since the specs depend on them.


Dark mode can be switched on per section with `data-theme="dark"`, so the darker sections need no new colours. Writing the phase 1 plan now.


I've written the phase 1 plan to [plan.md](../../rssb-web/.claude/orchestration/2026-12-02-phase1-shell-hero/plan.md). It runs in three steps, one agent at a time, and I review each step before the next starts.

1. **Repo setup**
   - A new repo at `~/Documents/rssb-web`, beside the design system.
   - It uses the design system's colours, fonts and components, and Newsreader for headlines only.
   - Sanity is built into the site at `/studio`, with English at `/en` and Kinyarwanda at `/rw`.
   - Until you create a Sanity project, the site reads real RSSB text stored in the repo. It's laid out the same way as the CMS, so switching over later is just a setting.
2. **Nav, hero and footer**
   - **Top bar:** "official Government of Rwanda" line, free 4044 number, language switch.
   - **Main nav:** sticky, with plain text menus and a "Sign in" menu listing the four portals. Below 1024px it opens as a full-screen menu.
   - **Hero:** on the deep indigo gradient, with a serif headline, task search box and popular-task chips. The pictogram will go on the right.
   - **Footer:** dark, ending in a huge serif "RSSB" and a Rwanda flag band.
   - Dark sections use the design system's own dark theme, so no new colours are needed.
3. **Test pictogram:** the pension hourglass rendered in Blender, in frosted glass and indigo, plus a flat SVG version for small sizes. You review it together with the hero.

**Assumptions to confirm:**
- **Headline font:** Newsreader. It's free on Google Fonts and reads as refined and institutional. The serif fonts Rox and Wabi use are paid.
- **Kinyarwanda text:** taken from the current rssb.rw/rw pages, never machine-translated. Anything missing falls back to English and is listed in `TRANSLATION.md`.

The agents will stop and report rather than improvise in two cases. One is if there's no real RSSB logo file in the design system. The other is if the Rwanda flag colours aren't design system tokens.

You'll need to sign in to create the Sanity project yourself; the README will explain how.


---

## Prompt 4 — 2 Dec 2026, 13:42

**Aristote:**

> Okay, so here's what we are going to do in the first place. So we want to do a redesign, but it's a big one. It's for the content, it's for like literally everything. So the problem that is there with the current site, there is not much information about everything that we do. And I believe we have lots and lots of things which are really important in RSSP that we've been working on for years, and we want to do one website that has everything that has to do with RSSP. So that's why I gave you those inspirations, because mostly it's how they present everything that they do, every feature, everything in really good context. And that's literally what we want to do with ours. And there will be also, so first thing that I want to do is to kind of have content about everything, and you collect all the content that we use and also map them the way they'll be like. And please take inspiration from those sites that I gave, especially Framer and yeah, those sites that I gave you, how they present everything, how everything looks, how the whole map site looks like. Yeah, I would really love that. And then you will, yeah, after that we'll keep talking and talking and talking and talking. So literally get all the data in a well presentable way, and then we'll take on from that. It's something big, so don't rush into anything. We'll take it step by step, and build something which is incredible. Thank you.


**Claude:**

Understood. The first job is content, not code: collect everything RSSB does, then map it into a site the way Framer and the other inspiration sites lay out their products. I've put the phase 1 build plan on hold; nothing gets built until we've worked through the content together.

I'll start with how the inspiration sites organise their whole site, which is safe to begin now. Then I'll ask where RSSB's internal material lives.


---

## Prompt 5 — 2 Dec 2026, 13:44

**Aristote:**

> Okay, so you will get it from Notion. You get it from all the sites, everything. Like you will do a deep research on anywhere. You could get all the information about anything that you do. LinkedIn, X, every place. You have to correct it, all of it. Yeah. So collect everything that you think we can use. Yeah.


**Claude asked:**

- To collect everything RSSB does (not just what's on rssb.rw today), where does RSSB's internal material live that I'm allowed to read? Pick all that apply. Options: Notion (rssb-digital); Microsoft 365; Figma; Public only for now

**Aristote answered:** The user answered: "To collect everything RSSB does (not just what's on rssb.rw today), where does RSSB's internal material live that I'm allowed to read? Pick all that apply."="[User did not answer this question — they sent a message instead. Treat that message as their response; do not re-ask.]". Read the answers carefully — they may request clarification, changes, or that you not proceed — and follow what they actually say.


**Claude:**

I'll collect content from your Notion and from everywhere public. The plan is in [PLAN.md](../../rssb-web-research/content/PLAN.md). Five passes, one agent at a time:

1. **Notion (rssb-digital):** every page you can see. The connector can't open those pages, so the agent reads them in your Chrome.
2. **RSSB's own sites:** every page of rssb.rw in English and Kinyarwanda. Also the public pages of Imisanzu, Ishema, Kwivuza and EjoHeza, the app store listings, USSD codes and Irembo services.
3. **Official documents:** annual reports, financial statements, strategy documents, and the laws behind each scheme.
4. **Press, social and partners:** news coverage, RSSB's LinkedIn, X, Facebook, YouTube and Instagram, ISSA, ILO and World Bank pages, and the investment portfolio companies.
5. **Merge:** everything sorted by topic: history and leadership, each of the six schemes, services for each audience, every digital product, investment, impact, laws, a news timeline, contacts and FAQs, plus a fact sheet of headline figures with year and source.

**How the content is handled:**
- Every fact keeps its source and date.
- Errors and out-of-date figures are fixed, and each fix is logged with its evidence.
- Where sources disagree, both versions are kept and flagged rather than guessed.
- Kinyarwanda is copied as written, never machine-translated.

**What you get:** a proposed sitemap with every piece of content placed on a page, shaped by how Framer and the others present their features. Gaps where RSSB teams need to provide content will be marked. You'll get it as a page you can open and share.

**Right now:** an agent is mapping how Framer, Legora, Rox, Mistral and Wabi organise their whole sites: menus, page types and the section-by-section layout of feature pages. The Notion pass starts as soon as it finishes.


*[2 Dec 2026, 13:54 · Agent "Map inspiration sites' full structure" finished]*


**Claude:**

The structure study is done: about 15 page types and roughly 100 pages, all built on Framer's "one page per capability" approach. I'll check the files, then start the Notion pass.


The files are there. Pass 1 (Notion) is starting now.


I've finished mapping how the inspiration sites are organised, and the Notion pass has started.

**What the inspiration sites do that rssb.rw doesn't**
- **Every capability gets its own page.** On Framer, each feature page has a short headline and a big live product screen. Then come rows of one heading plus 20–30 words beside a real visual, and it ends with links to every other feature.
- **The same offer is told again for each audience.** Each audience gets its own headline, a quote with a number, and its top tasks.
- **Overview pages lead to detail pages, and nothing is a dead end.** Every page ends with links onward. The footer is the full sitemap, about 110 links on Framer, so the top menu can stay small.
- **The site shows it's alive.** Dated updates, timelines and running numbers.
- **Copy is short.** Headlines run 4–12 words.

**First sketch for RSSB:** 15 page templates covering roughly 100 pages:
- One page per scheme, per task (such as "Apply for a pension"), per audience and per portal.
- Life-moment pages: starting work, having a baby, injured at work, retiring, losing a loved one.
- Member and investment stories, and digital transformation projects.
- The investment portfolio with a page per company.
- A news feed, a publications library and a help centre.
- About with a timeline, plus careers and tenders.

Everything is in `~/Documents/rssb-web-research/sitemaps/`; start with [synthesis.md](../../rssb-web-research/sitemaps/synthesis.md).

The study didn't capture phone-width views, and Wabi only has a homepage and a download page to learn from.

**Now:** the Notion pass. The agent reads the rssb-digital workspace without changing anything. It saves each page's text with its source, starts the topic files, and lists anything it couldn't open. Next comes rssb.rw, the portals and the apps.


*[2 Dec 2026, 14:31 · Agent "Harvest RSSB content from Notion" finished]*


**Claude:**

The Notion pass is done: 58 pages, with strong material on Ishema, Kwivuza, Imisanzu, EjoHeza and investment. I'll check the files, then start pass 2.


The Notion pass is done: 58 pages read and saved with their sources, nothing edited. The material has been sorted into 21 topic files, with 14 corrections and 12 conflicts logged. Everything is in `~/Documents/rssb-web-research/content/`.

**Best finds:**
- **Ishema:** full product requirements doc (built from July 2021, about 28,000 employers) and a brochure aimed at other countries.
- **Kwivuza:** how it works, facility roles, ePrescription in 2025, and its own brochure for other countries.
- **Imisanzu:** ready landing-page copy, 1.5 million members, and online pension applications launched in late 2024.
- **EjoHeza:** standing orders, Save As You Spend, and saving groups.
- **Investment:** the approved web script, asset charts by year, and the Investment team's FY2024 corrections (11.08% return, 35+ companies).

**Problems found:**
- The Kinyarwanda web script reads like a bad machine translation. "Equity" came out as *UBUJURA*, which means theft. It needs a professional writer.
- I left out commercial terms (Irembo, Airtel Money, agent franchises) and staff contact details.
- About 9 Notion pages say "No access", including the Ishema roadmap and the Imisanzu launch materials.
- The Notion connector can't open any page, so everything was read in Chrome.
- Some linked material wasn't read: the Figma files, a OneDrive UX audit, a Miro board and a GitHub project.

**Questions for you (answer whenever; the harvest keeps going):**
1. Can you open the "No access" Notion pages to me, or share the workspace with the Antigravity integration?
2. Is IHBS the "Integrated" or the "Intelligent" Health Benefits System? The two brochures disagree.
3. The affordable housing project nearing completion: is it Batsinda Phase II or Vision City Phase Two?
4. What are the latest official figures for assets under management, return, and number of portfolio companies, and for which year? Sources say RWF 3.9T vs US$1.72bn, 11.08% vs 12.8%, and 32 vs 35+.
5. Did the blood drive and the CESTRAR trade-union session in Notion actually happen? I won't publish them as news until confirmed.
6. Should I read the Figma files, the OneDrive UX audit and the Miro board linked from Notion?

**Now running:** pass 2 covers every page of rssb.rw in English and Kinyarwanda, the public pages of the four portals, the app store listings, and RSSB's USSD codes and Irembo services.


*[2 Dec 2026, 15:06 · Background agent "Harvest rssb.rw, portals and apps" didn't finish before the previous session ended]*


---

## Prompt 6 — 2 Dec 2026, 15:06

**Aristote:**

> how far


**Claude:**

Pass 2 (rssb.rw, portals, apps) was cut off when the last session ended. I'll check how much it saved before restarting it.


We're on pass 2 of 5. The second pass was cut off when the last session ended, so I've restarted it from where it stopped. Nothing is lost.

**Done:**
- **Inspiration study:** how Framer, Legora, Rox, Mistral and Wabi organise their whole sites, with about 15 page types for RSSB.
- **Pass 1, Notion:** 58 pages read and saved into 21 topic files, with 14 corrections and 12 conflicts logged.
- **Pass 2, part done:** 27 rssb.rw pages saved, including the pension and work-injury pages, senior management and the full publications list.

**Next in pass 2:** the rest of rssb.rw in English and Kinyarwanda, the public pages of Imisanzu, Ishema, Kwivuza and EjoHeza, the app store listings, and Irembo and USSD services. Then it all gets merged into the topic files.

**After that:**
- Pass 3: annual reports, laws and official documents.
- Pass 4: press, LinkedIn, X and partners.
- Pass 5: merge and correct everything.
- Then the sitemap page for us to discuss.

The six questions from the Notion pass are still open whenever you have a moment. They cover the "No access" pages, the IHBS name, Batsinda vs Vision City, the latest investment figures, the blood drive and CESTRAR session, and the Figma, OneDrive and Miro files.


*[2 Dec 2026, 15:18 · Agent "Harvest rssb.rw, portals and apps" finished]*


**Claude:**

Pass 2 is done. I'll check its files, then start pass 3 (official documents and laws).


The files check out. The publications list has 39 documents, all hosted on a staff member's personal OneDrive, and there's no annual report. Starting pass 3.


Pass 2 is done: every rssb.rw page in English and Kinyarwanda, the four portals, the app stores, and Irembo/USSD. There are now 27 topic files.

**Key new content:**
- **Pension rules:** 12% contribution now and 14% from January 2027. The pension is 30% of the 5-year average salary after 15 years, plus 2% for each extra year. The pass also captured the survivor, voluntary and invalidity rules.
- **From November 2026,** employers declare pension and occupational hazards separately.
- **EjoHeza:** 4.8 million members and RWF 69.8 billion saved. It pays a 25% bonus at 55 and allows 40% withdrawals for housing or education.
- **Leadership:** full board and management bios, plus investment by asset class.
- **Kinyarwanda:** the rssb.rw Kinyarwanda pages are good human writing we can reuse, unlike the Notion script.

**Problems worth knowing (16 more corrections, 12 more conflicts):**
- The pension FAQ says 15%, which is actually the medical rate.
- All 39 publications are hosted on one staff member's personal OneDrive, so they break if that account goes. One of them is an unrelated beekeepers' order.
- There's no annual report anywhere.
- beta.rssb.rw is still public, with raw labels and old figures.
- Expired job adverts still show "Open". Tenders, Blog and Chat link nowhere.
- The English and Kinyarwanda homepages disagree: 32 vs 35+ portfolio companies.
- RSSB has no app in either app store, and the branch list and opening hours aren't published anywhere.

**Now running, pass 3:**
- The financial statements FY2019/20 to FY2024/25, the 2024 investment portfolio, and every law and order.
- Auditor General and parliament reports, plus World Bank and IMF material.
- A figures-by-year table from official sources. That table will settle the investment number conflicts and may answer your question 4.


*[2 Dec 2026, 15:36 · Agent "Harvest reports, laws and official docs" finished]*


**Claude:**

Pass 3 is done. Most conflicts are settled with year-by-year official figures. Two cautions: every OneDrive publication link now asks for a sign-in, and the financial statements were read by OCR, so exact digits need a check before publishing. I'll verify the files, then start pass 4 (press, LinkedIn, X and partners).


Pass 3 (official documents) is done. 21 documents are saved with their sources, and the fact sheet now has a figures table by year from audited statements.

**Documents read:**
- Audited financial statements for FY2019/20 to FY2023/24.
- Strategic Plan 2020–25 and Investment Policy 2020.
- The key laws: RSSB, maternity, pension rate, CBHI and RAMA.
- The World Bank's EjoHeza report, plus press releases.

**Conflicts settled (this partly answers your question 4):**
- **Assets:** the figures were from different years. Frw 1.16 trillion (2019), 2.48 trillion (2024, audited), 3.9 trillion (June 2026).
- **Return:** one figure per year: 11.08% (2024), 14.2% (2025), then 12.8%. The 15% in Notion is a target, not a result.
- **Pension rate:** 12% from January 2025, rising 2 points a year to 20% in 2030.
- **History:** 1962 → 1974 → 2001 → 2010 → 2021, so "62 years" and "since 2010" are both right.
- **Notion blood drive:** it did happen, starting 22 March 2021.

**Strong new facts:**
- **FY2024/25:** Rwf 515bn in contributions, Rwf 223bn in benefits paid, and RSSB's first clean audit opinion.
- **Health facilities:** paid in 23 days.
- **2026 acquisitions:** Inyange, Ruliba Clays and BK General Insurance.
- **2026 CBHI reform:** premiums from Rwf 0 to 20,000, payable in instalments.
- **Recognition:** ISSA award in 2019.

**Caveats:**
- **Publication links now need a sign-in.** Every one of the 39 links behind rssb.rw publications now opens a Microsoft sign-in page. I used Internet Archive copies instead. That's a live problem on the current site.
- **Figures need checking.** The financial statements are scans read by text recognition, so exact figures must be checked before publishing.
- **Still not found:** FY2024/25 statements, Auditor General reports and actuarial valuations.
- **New conflicts (K-25 to K-30):** a few more to settle, such as EjoHeza member counts, the FY2024/25 profit, and who owns Inyange.

**Now running, pass 4:**
- Press coverage from 2020 to 2026, to build a dated news timeline.
- RSSB's LinkedIn, X, Facebook, YouTube and Instagram. YouTube explainers may be reusable on the site.
- ISSA, ILO, World Bank and IMF material.
- Portfolio companies' own pages, for an investment table.
- Any public member, employer or saver stories.

Then the merge, and then the sitemap page.


*[2 Dec 2026, 15:51 · Agent "Harvest press, social and partner content" finished]*


**Claude:**

Pass 4 is done, with strong launch stories, investment news and videos we can embed. I'll check its files, then start pass 5: merging everything into clean, corrected topic files.


Pass 4 (press, social media and partners) is done: 67 press articles, 13 old rssb.rw news pieces recovered from the Internet Archive, and RSSB's YouTube and LinkedIn.

**Best new material for the site:**
- **Launch stories with real numbers:**
  - Imisanzu: 46,000 members in the pilot (2023).
  - Kwivuza: health facilities paid in 15 days instead of 80.
  - Ishema: "Zero paper, zero trip", with 23 manual steps cut to 2.
  - ePrescription (Oct 2025), then home delivery of medicines with KASHA.
- **Mutuelle at 25:** member stories, such as a farmer who paid Rwf 52,000 for surgery that would have cost over Rwf 3 million.
- **Investment:** 100% of Inyange and Ruliba, BK General Insurance for Rwf 31.7bn, a US$100m SME fund, and housing at Heza Estate and Vision City II.
- **Videos to embed:** the Ishema tutorials (about 30,000 views), pensioner stories, the RAMA medical scheme explainer and the EjoHeza series.
- **13 public stories,** with names left out. People would need to consent before we feature them.

**Your Notion questions now answered:**
- IHBS means the **Intelligent** Health Benefits System.
- "Batsinda" is **Heza Estate**, a separate project from Vision City II.
- EjoHeza has 4.7 million registered members and about 4 million active savers.
- The FY2024/25 return is 15.06% according to the CEO. That still needs checking against the audited statements.

**Couldn't read:** X, Facebook, Instagram and the full LinkedIn feed all need a sign-in, and Chrome wasn't connected. If you connect Claude in Chrome while signed in, I can read them later.

**Now running, pass 5:** cleans all 30 topic files so each has a plain summary, the latest checked facts with sources, Kinyarwanda text, and proof. It also produces a fact sheet, a full content inventory, and one list of open questions grouped by RSSB team. After that I'll map everything into the sitemap and publish it as a page.


---

## Prompt 7 — 2 Dec 2026, 15:56

**Aristote:**

> can you put the content in notion as well


**Claude:**

Yes. One snag: the Notion connector ("Antigravity" integration) can't see any rssb-digital page, so it has nowhere to write yet. Let me check whether that's changed.


Yes, I'll put it in Notion. First you need to let the Notion connector in, because right now it can't see any page in rssb-digital.

**What you need to do (about 30 seconds):**
1. Open the page you want the library under, for example **RSSB Website Redesign**.
2. Click **•••** (top right), then **Connections**, then **Connect to**, and pick **Antigravity**.

That lets me write under that page only, not the rest of the workspace.

**What I'll build there:**
- **A "Content library" database** with one page per topic: each scheme, each service audience, each digital product, about, investment, impact, laws, news timeline, stories, FAQ, careers, tenders and contact. Each page has the summary, facts with sources, Kinyarwanda text, proof, and open questions. Columns show group, status (ready / needs check / missing), languages and the RSSB team that owns it, so your team can filter and assign.
- **Five reference pages:** Fact sheet, Open questions by team, Conflicts, Corrections, and the full Inventory.

The upload waits for the merge pass to finish, so Notion gets the clean, corrected version rather than the rough notes. The files in `~/Documents/rssb-web-research/content/` stay the master copy, and I can sync again when they change.


---

## Prompt 8 — 2 Dec 2026, 16:00

**Aristote:**

> Under Website Redesign


**Claude:**

I'll check that the connector can now see the Website Redesign page.


The library will go under **RSSB Website Redesign**. I tried that page just now and the connector still gets "not found", so the connection isn't on yet.

**To connect it:** open RSSB Website Redesign, click **•••** (top right), then **Connections**, then **Connect to**, and choose **Antigravity**. Confirm when Notion asks.

**If Antigravity isn't in that list,** it was probably created in a different Notion workspace. Integrations only show up in the workspace they belong to. Two ways round that:
- An admin of rssb-digital creates an integration there and adds its key to the Notion connector.
- I prepare the whole library as a folder of Markdown files. You use Notion's **Import → Markdown & CSV** on the Website Redesign page, and it arrives as pages with the same structure. It just won't sync automatically later.

Either way, the upload waits for the merge pass, which is still running, so Notion gets the corrected version.


---

## Prompt 9 — 2 Dec 2026, 16:02

**Aristote:**

> check again


**Claude:**

A second Notion connector just appeared, signed in as you, which should reach rssb-digital directly. Checking with it, and with the old one.


Notion works now. A new Notion connector signed in as you can open the RSSB Website Redesign page, so I'll create the content library under it. The old "Antigravity" connector still can't see that page, but we don't need it.

Two changes on the page since I last read it:
- **Harvey** (harvey.ai) is now in the inspiration list. I'll include it when we shape the sitemap.
- **A "Data About RSSB & Products" section** links the RSSB Website, Imisanzu, EjoHeza, Ishema and Kwivuza pages. The Notion pass already read these and their sub-pages: the Ishema product requirements doc and brochure, the Imisanzu story and launch brief, the EjoHeza and Kwivuza pages.

**Next:** the merge pass is still cleaning the 30 topic files. As soon as it's done, I'll create the "Content library" database plus the Fact sheet, Open questions, Conflicts, Corrections and Inventory pages under Website Redesign, and send you the link.


*[2 Dec 2026, 16:06 · Agent "Merge and correct all harvested content" finished]*


**Claude:**

The merge pass is done: 605 content items (310 ready, 186 need checking, 109 missing), 20 of 34 conflicts resolved, and one list of open questions grouped by team. Next I'm putting it all into Notion, using one agent, so you can see it there.


The content is now merged and checked. An agent is putting it into Notion.

**What we have:** 605 content items across 29 topics. 310 are ready, 186 need checking and 109 are missing. Each topic has a plain summary, facts with their source, usable Kinyarwanda text, proof, and open questions.

**Things you should know:**
- **Publication links are broken.** Every link on rssb.rw's publications page now asks for a Microsoft sign-in.
- **No product screenshots.** We have none for Imisanzu, Ishema, Kwivuza or EjoHeza, and Framer-style product pages depend on them.
- **Wrong pension rate in official FAQs.** Two give the wrong rate (15% is the medical rate; another says 3% + 3%).
- **No narrative annual report** has been published since 2018–19.
- **"Rwf 69.8 billion"** appears as both EjoHeza savings and Mutuelle contributions. One is probably a copy error.

**Top questions for RSSB teams** (the full list, grouped by team, will be in Notion):
1. What does "12M+ members" count, and as of when?
2. The branch list, opening hours and a complaints channel. None of these is published anywhere.
3. Every publication as a file we can host, including the FY2024/25 audited statements.
4. The current portfolio company list, and RSSB's stakes in BK Group, MTN and Bralirwa.
5. The February 2026 Mutuelle premium order.
6. Retirement ages, and whether the EjoHeza reform law has passed.
7. Consent to feature real people's stories, and new stories for maternity, work injury and health facilities.
8. A professional Kinyarwanda writer. Should the site also be in French?

**Going into Notion now,** under RSSB Website Redesign:
- An **"RSSB content library"** page holding a **Topics** database with one row per topic. Columns show group, status, languages, owner team and counts, so your team can filter and assign.
- Five reference pages: Fact sheet, Open questions, Conflicts, Corrections and Inventory.

I'll send the link when it's done. After that, the last step is mapping all of this onto the proposed sitemap.


*[2 Dec 2026, 16:25 · Agent "Put the content library into Notion" finished]*


**Claude:**

The Notion library is done. I'll check it myself before sending you the link.


The content is in Notion: [📚 RSSB content library](https://app.notion.com/p/42a24abe2ad881508990c356ad372ef7), under RSSB Website Redesign. I opened it to check.

**What's there:**
- **Intro and totals:** where the content came from and the headline numbers. It also says which copy is the master: the files on your Mac. Notion is a synced copy, so edits go into the files and get synced across. Otherwise the next sync would overwrite them.
- **Topics database,** one row per topic (28). Your team can filter by group, status (Ready / Needs check / Gaps), language and owner team. Each row opens to the full write-up: summary, facts with sources, Kinyarwanda text, proof, and open questions. 193 links between topics open the matching Notion page.
- **Five reference pages:**
  - [Fact sheet](https://app.notion.com/p/42a24abe2ad88172a7c1e9fd29935db0)
  - [Open questions for RSSB teams](https://app.notion.com/p/42a24abe2ad88128a444e135636d84ff)
  - [Conflicts between sources](https://app.notion.com/p/42a24abe2ad88186b80fe8fc13221d76)
  - [Corrections](https://app.notion.com/p/42a24abe2ad881c2a8afe98f937d8fa7)
  - [Content inventory](https://app.notion.com/p/42a24abe2ad8817ab785f16ddbce17a8)

**Small differences from what I described:**
- There are 28 rows, not 29, because the fact sheet is a reference page instead.
- Maternity leave and Occupational hazards were added as owner teams.

Nothing else on the Website Redesign page changed except the new link at the end.

**Now running:** the sitemap mapping. It studies Harvey first, since that was new on your list. Then it builds the full page tree with URLs, templates and priorities, the nav and footer, and the section-by-section layout for each page type. Every section is filled with content from the library, and anything missing is marked. When it's back, I'll turn it into a visual, clickable sitemap you can share, and add it to Notion too.


*[2 Dec 2026, 16:33 · Agent "Map RSSB content onto a proposed sitemap" finished]*


**Claude:**

The sitemap mapping is done: 112 pages (49 for launch), a proposed nav, and every section filled from the library or marked missing. I'll check the data, then turn it into a clickable sitemap page.


The data is complete and well structured. Next I'm turning it into a shareable interactive page.


I'll build it as a plain interactive page. The data is about 196 KB, so it ships beside the page as `sitemap.json`. First, a closer look at the remaining fields so the page renders them properly.


I have the full data shape. One more input: the open-question numbers mapped to their RSSB team, so the gaps view can group by team.


I'll pack the sitemap, the team questions and the Notion page links into one data file beside the page, so each content item can open its topic in Notion.


The page is written. I'll fix one leftover line in the routing code, then open it in the preview to test it.


The preview reads the launch file in `~/Documents`, so I'll add the entry there instead.


The local server can't read files in `~/Documents` (likely a macOS privacy restriction), so I'll serve a copy from the scratchpad folder instead.


It loads cleanly in dark mode with no console errors. Next I'll test the page detail panel, the navigation view and the gaps view.


The real counts: the branch list (Q-02) affects 44 pages, story consent 17, and product screenshots several. I'll count each question once per page and merge all the screenshot gaps into one line.


Light mode and phone width look right, with no sideways scrolling. The gaps chart still shows the old counts because the browser cached the old file. I'll reload it fresh.


The counts are right now: branch list 44 pages, story consent 17, product screenshots 15. One small fix trims labels like "Early-retirement age (55" cleanly, then I'll publish the page.


The sitemap page is published. Now I'll add a "Proposed sitemap" page in Notion, next to the content library. First, Notion's formatting rules.


Next I'll generate the Notion page from the sitemap data: principles, menus, every page by group with its status, what holds up the most pages, and the decisions for you.


The content is about 20 KB. I'll read it back so I can send it to Notion exactly as generated.


The Notion page is up. I'll record both new links in the sync map and in memory so future syncs and sessions find them.


The content step is done. Everything we collected is mapped onto a proposed sitemap that you can view in three places:

- **[RSSB sitemap](https://claude.ai/artifact/TJPG13L5JPGVE4DQfySvCg)**, an interactive page:
  - **Sitemap:** all 112 pages grouped like the menus, each with a bar showing how much content is ready, needs checking or is missing. Click a page to see its sections, which content fills each one (with a link to the Notion topic), what's still missing, and where it links next.
  - **Navigation:** the six proposed menus and the full footer.
  - **Page templates:** the 17 templates, each laid out section by section, Framer-style.
  - **Gaps and questions:** what holds up the most pages, and all 66 questions grouped by RSSB team.
  - **Principles:** the rules behind the structure.

  It's private for now. Use its **Share** menu if your team should open it.
- **[Proposed sitemap](https://app.notion.com/p/42a24abe2ad881f4ab17f5df2f152e2e)** in Notion, under RSSB Website Redesign: the same structure as plain pages and tables.
- **[RSSB content library](https://app.notion.com/p/42a24abe2ad881508990c356ad372ef7)** in Notion: all the content behind it.

**The proposal:**
- **Size:** 112 pages from 17 templates. 49 are for launch, 44 come next and 19 later.
- **Top menu:** Schemes · Services · Platforms · Impact · Resources · About, plus Search, Help 4044, EN/RW and Sign in.
- **One page per capability:** every scheme, task, portal, portfolio company and reform gets its own page, as Framer and Harvey do.
- **Life-moment pages:** starting work, having a baby, hurt at work, saving, retiring, losing a loved one.
- **Proof everywhere:** every figure dated and sourced.
- **Content status:** 413 items ready, 93 needing a check, 104 missing.
- **The biggest blockers:** the branch list (44 pages), consent for member stories (17), and product screenshots of the four portals (15).

**Five decisions for when we talk it through:**
1. Should Platforms be its own menu? If so, is it "Platforms" or "Online services"?
2. Should Trust and governance be more visible, given public scrutiny of audits and deal prices?
3. Do we launch all 41 single-task service pages, or only the most used first?
4. Full pages for each portfolio company, or company cards only at launch?
5. Can the diaspora page wait until later, and is French really not needed?

Nothing has been built.


*[3 Dec 2026, 01:58 · You ran `/model claude-fable-5-2`]*


---

## Prompt 10 — 3 Dec 2026, 01:58

**Aristote:**

> Hi, so I think we've collected a lot of data, and this won't be a one straight way forward approach because we'll have to have lots and lots of work to do on this website. But I need you right? I need you to help me and make the website. The best you can make. Right? The best you can make. I need you to make the best way you can do it. Right? I think I'll be taking time to fix I'll need you to search content, search images, things like that. The right approach of pictograms. And yeah, I'll really need you to act like a senior brand strategist and senior product and UI UX designer and web designer. Because I really need this to be like best of the best. Like top notch up there. Right? And I need all the content presented I don't know if you can use the MCP of awwward And also the MCP of Mobin. To look at their sites and look at the best of the best. And remember, I have a repo https://github.com/stephenhungg/extract-site. And you will use this repository. You use this repository to extract anything you need from any website, right? Anything you need from any website, you have to use this repository. So I will need one platform that I really love is Framer, but Framer they present a tool, but for us it's not about a tool, right? The one thing I love about Framer is how they present everything, like their clients, testimonials, teams, like everything. They have lots and lots of pages, and they have a way they approach to present it, right? Which is really amazing. Yeah, and I also need like good stuff. Really, like I really need you to do the best work that you can do on this website. If you need anything from any website, extract it, right? Extract that thing. Make sure you work on it. Make sure like you give me something good, really good storytelling. Use images, and even if an image is wrong, at some point I'll find the better one, and look at places where we could use videos, because we have like some videos that we can use, good placements of things. There is also this repository of Unslope. So I don't want to see like funny colors and spacing and what. I need you to take care of all those things. Yeah, and I'm going to sleep, so I'll really need you to be a good decision maker on this one.


**Claude:**

Understood: you're asleep, I decide, and I build the best site I can. I'll act as brand strategist and design lead, run builders one at a time, and review everything myself. First I'm loading your extract-site and unslop tools and checking the Awwwards and Mobbin connectors.


The design brief is written. Next is the build plan with a spec for each wave.


The overnight build is under way. I'm making the decisions and running one builder at a time.

**Decisions I've made** (all in [BRIEF.md](../rssb-web/docs/BRIEF.md)):
- **Story:** "With you at every stage of life". A lifeline from first job to retirement ties the homepage and life-moment pages together.
- **Character:** steady, generous, exact. Dark indigo hero, nav and footer with light sections between; serif headlines; one accent colour; no gradients between hues, glows or decorative blobs.
- **Signature detail:** every number on the site carries its date and source in small type under it.
- **Menu:** Schemes · Services · Portals · Impact · Resources · About. "Portals" is the name for Imisanzu, Ishema, Kwivuza and EjoHeza.
- **Your five open questions:**
  - Trust stays under About and the footer, plus a band on the homepage and investment hub.
  - Only the launch-priority service pages are built now.
  - Portfolio companies are cards, not pages, at launch.
  - Diaspora and French come later.
- **Pictograms:** one family behind one swappable component. Design system two-tone icons go in first; I'll test a 3D Blender render and swap it in only if it's good enough.
- **Images and video:** real photos (RSSB's own first, then free-licence photos of Rwanda), every one logged with its source. RSSB's YouTube videos load on click.

**Running now:** the reference study. It uses your extract-site tool on Framer (home, feature, customers, a customer story, teams, about, updates), Harvey, Legora and Mistral, plus Mobbin's website sections. There's no Awwwards connector, so it browses awwwards.com directly. It also looks at pension and sovereign-fund peers such as NBIM, Temasek and CPP. The output is a pattern book with measured sizes, spacing and motion.

**Queue after that** (in [plan.md](../rssb-web/.claude/orchestration/2026-12-03-site-build/plan.md)):
1. Repo scaffold
2. Photos, product screens and videos
3. Shell and homepage, which I review before anything else
4. Scheme pages
5. Portal pages
6. Audience and service pages
7. Impact and investment
8. About, news, publications and help
9. An unslop pass and QA

Everything stays local: commits only, nothing pushed or deployed. You'll find a review page with screenshots in the morning.


*[3 Dec 2026, 02:56 · Agent "Extract and study best-in-class references" finished]*


**Claude:**

The pattern book is ready, with measured Framer values. Mobbin's sign-in has expired, so the study used Refero and the live sites instead. Starting the repo scaffold now.


The reference study is done and the repo scaffold is now building.

**From the reference study** ([PATTERNS.md](PATTERNS.md)):
- **Extracted with extract-site:** 12 pages. Eight are Framer (home, a feature page, the stories hub, the Zapier story, a solutions page, about, updates, enterprise); the rest are Harvey, Legora and Mistral.
- **Measured for builders to follow:** a 1200px container, generous section spacing, two font weights only, and short fade-and-rise entrances with nothing looping.
- **Presentation recipes:** a featured story card (quote beside a square video, then a four-number strip), Harvey-style menu rows with one-line descriptions, and a footer that lists the whole site.
- **Peers checked:** NBIM, Temasek, AustralianSuper and Nest, for how pension and sovereign funds present numbers and trust.

**Problems:**
- **Mobbin** search failed on every call because its sign-in has expired. It needs `npx mobbin-mcp auth` run by you. Refero and the live sites were used instead.
- **Awwwards** picks are mostly described from their listings and first-screen screenshots, not full studies.

**Running now:** the scaffold. It sets up Next.js with the RSSB design system, the serif type layer, English and Kinyarwanda routes, the content layer with dated figures, a review mode that flags unverified facts, and a styleguide page I'll use to check the foundation.

**Next:** photos, product screens and videos, then the shell and homepage.


*[3 Dec 2026, 03:14 · Agent "T1 scaffold RSSB site repo" finished]*


**Claude:**

The scaffold is done and builds cleanly. I'll check its screenshots and settle the three decisions it raised.


The scaffold is built and approved, and the asset pass is running.

**Scaffold (local commit `1f3b55a`):**
- **Stack:** Next.js with the RSSB design system set up by its own tooling. Build and type checks pass.
- **Type:** the serif headline sizes were measured in a browser at phone and desktop widths and match the brief. Text on the dark indigo band is readable (contrast 4.8:1 or better).
- **Languages:** English at `/en` and Kinyarwanda at `/rw`. Kinyarwanda uses RSSB's own text where it exists and falls back to English elsewhere; gaps are listed in `TRANSLATION.md`.
- **Content:** all 25 headline figures are in, each with its date and source. Adding `?review=1` to a URL marks the figures that still need RSSB to confirm them.
- **CMS:** the Sanity studio is embedded at `/studio`, ready for when you create a project.

**Decisions I made on what the builder raised:**
- **Bold:** load the bold weight of DM Sans for design system buttons only. Site copy stays at regular and medium.
- **Buttons on dark bands:** use the design system's existing `on-brand` button; no new variant.
- **Lint:** accept the design system lint findings for the serif type layer. They were expected.

**Running now:** the asset pass.
- **Photos:** RSSB's own from rssb.rw and the portals, taken with extract-site, plus free-licence photos of Rwanda.
- **Product screens:** captures of the real screens in your design system, one set per portal.
- **Videos:** the YouTube list with posters.
- **Pictogram:** one Blender test of the pension hourglass, copied into the site only if it matches the reference.
- **Credits:** every image is logged with its source and licence.

Then the shell and homepage.


*[3 Dec 2026, 03:46 · Agent "Gather photos, screens, videos, pictogram" finished]*


**Claude:**

The assets are in. I'll look at the pictogram and a few key picks myself before the homepage build uses them.


The assets are in the repo and the shell and homepage build is running.

**Assets gathered** (local commit `32b09cb`, 143 files, 20 MB):
- **Photos:** 38 of people, 14 of places, 17 leadership portraits and 14 portfolio logos. RSSB's own images were taken from rssb.rw with extract-site. The rest are free-licence photos from Wikimedia Commons; Unsplash and Pexels blocked scripted search.
- **Product screens:** 32 captures of the real screens in your design system, named by portal, plus RSSB's own promotional mock-ups and three live portal landing pages.
- **Videos:** 15 YouTube posters with a list of what each video explains.
- **Credits:** every file is logged with source, author and licence in `public/images/CREDITS.md`, and mapped to page slots in [ASSETS.md](docs/ASSETS.md).

**Pictogram verdict:** the Blender test of the pension hourglass (frosted glass and indigo) works. It reads clearly at large and small sizes on indigo but fades on white. So every pictogram will sit on an indigo tile. I'll render the other five schemes and three audiences after the homepage; each takes seconds once modelled.

**For you to check later:**
- **Product screens use made-up data.** They are design system examples. Real signed-in screenshots would be better, and there is no Kwivuza product screen at all.
- **People in photos:** a free licence is not consent from the people shown.
- **rssb.rw images:** several look like stock, so RSSB's licence for them should be confirmed.
- **Leadership:** names were matched from file names and need confirming.

**Running now:** the shell and homepage builder. It covers the top bar, mega-menus, mobile menu and footer, then the eleven homepage sections from the hero to the help band. It must screenshot every section at phone and desktop widths and compare them with the Framer references. I review those screenshots before any other page is built.


*[3 Dec 2026, 04:21 · Agent "T2 shell and homepage build" finished]*


**Claude:**

The homepage is built and all checks pass, including 100 on accessibility. Now my own review of the screenshots.


The shell and homepage are built (local commit `5099567`). I reviewed them and sent them back for one round of fixes.

**What works:**
- **Hero:** the serif headline "With you at every stage of life" on indigo, with the task search, five popular-task chips and the Blender hourglass.
- **Shell:** six mega-menus with one-line descriptions and a dated "Latest" card, a mobile menu, and a footer that lists the whole site.
- **Ten homepage sections:** proof figures with date-and-source stamps, an audience switch, six schemes, the lifeline, four portals with product screens, stories with RSSB's pensioner videos, investment over the Convention Centre photo, the CEO message, news, and help.
- **Checks:** build passes, accessibility scores 100, there is no sideways scrolling at any width, and nothing shifts as images load. Unbuilt pages are greyed-out links listed in `docs/UNBUILT.md`.

**What I sent back (12 fixes):**
- **Two different darks.** The menus, top bar, search box, chips and the "Sign in" and "Search" buttons use the design system's blue-grey dark surfaces on top of indigo. Everything dark must be indigo, with the bright button for the main action.
- **Too timid in places.** The proof figures and the pictogram tiles on scheme cards are too small.
- **Weak cards.** The featured story is half empty. The Inyange card is just a logo on a blank plate. The EjoHeza screen is a cluttered collage.
- **Jargon.** "Unqualified" audit opinion becomes "A clean audit opinion".
- **Details.** The giant footer wordmark is clipped at the edges, and the hero's lead line wraps badly.

The same builder is fixing these now. After I approve the result, I'll render the remaining pictograms and start the scheme pages.


*[3 Dec 2026, 04:35 · Agent "T2 shell and homepage build" finished]*


**Claude:**

Round 1 fixes are verified. The shell is one indigo now, the main action is the bright button, the menus read well, and the weak cards are fixed. T2 is approved. Starting the scheme pages.


*[3 Dec 2026, 04:36 · Claude sent files: after-first-screen-1440x900.png, after-menu-services-1440.png, after-home-1440.png — Homepage after my review round: first screen, the Services menu open, and the full page.]*


**Claude:**

The shell and homepage are approved (local commit `7f48c30`), and I've sent you three screenshots: the first screen, the Services menu open, and the full homepage.

**What the fix round changed:**
- **Dark surfaces:** the top bar, nav, menus, search and mobile menu now share the hero's indigo.
- **Buttons:** Search is the bright main action and Sign in is a quiet outlined button.
- **Proof figures and scheme cards:** the figures are larger, and each scheme card carries a 96px pictogram tile.
- **Stories:** the featured story is a composed column with a summary. The Inyange card now leads with its stamped figure.
- **Audit card:** it now reads "A clean audit opinion".
- **Portal screens and footer:** each portal row shows one clean screen, and the footer wordmark fits at every width.

Accessibility still scores 100, and a script confirmed no grey fills remain on indigo.

**Two polish items left for the final pass:**
- A gap in the featured story's left column.
- One figure wraps onto two lines at tablet width.

**Running now:** the scheme pages builder. It covers the schemes overview with a comparison table and one page each for Pension, Medical (RAMA), Mutuelle, Maternity leave, Occupational hazards and EjoHeza. Each page is built from the content library with corrected rates, stamped figures, real photos and FAQs. It also builds the reusable sections that the portal, service and impact pages will use.

**After that:** portal pages, the remaining pictogram renders, audience and service pages, impact and investment, about and resources, then the unslop and QA pass.


*[3 Dec 2026, 05:06 · Agent "T3 scheme pages build" finished]*


**Claude:**

The scheme pages are built (local commit `1f9f8c9`) and I've sent them back for three small fixes.

**What exists now:**
- **Schemes overview:** six larger scheme cards in three groups, each showing who it covers, what you get and what it costs, plus a side-by-side comparison table.
- **Six scheme pages:** Pension, Medical (RAMA), Mutuelle, Maternity leave, Occupational hazards and EjoHeza. Each has a plain promise as its headline, stamped figures, who it covers, what it pays, rates, how to apply, documents and FAQs.
- **Scheme-specific sections:**
  - Pension: the 2025–2030 rate schedule as a chart and table.
  - Mutuelle: the 2026 premium table.
  - Maternity: a diagram of the 14 weeks.
  - EjoHeza: the withdrawal rules.
- **Corrected facts:** pension shows 12% now, rising to 20% by 2030. The wrong rates from the old FAQs appear nowhere.
- **Reusable sections:** 13, all shown on the styleguide page, ready for the portal, service and impact pages.
- **Checks:** accessibility scores 100, and no page overflows at any width.

**The three fixes under way:**
- Benefit rows without a photo leave an empty left column.
- The comparison table is cut off on desktop.
- The pension hero photo shows men and boys at a board game, not a retiree. Each scheme's hero should show the person it's for.

**Gaps the builder flagged, for you later:**
- **No stories for three schemes:** maternity, work-injury and EjoHeza savers have no public story or video, so those pages are text-heavy in their second half.
- **No document downloads:** documents can't link to files because RSSB's copies sit behind a sign-in.
- **Facts still to confirm:** several are marked for RSSB, and they show up with `?review=1`.

Next are the portal pages, then the remaining pictograms.


*[3 Dec 2026, 05:10 · Agent "T3 scheme pages build" finished]*


**Claude:**

The fixes hold: the retiree portrait leads the pension page, the text rows fill both columns, and the tables fit. T3 is approved. Starting the portal pages.


*[3 Dec 2026, 05:11 · Claude sent files: schemes-pension-en-1440.png, schemes-en-1440.png — Scheme pages, approved: the pension page and the schemes overview.]*


**Claude:**

The scheme pages are approved (local commit `44cd486`), and I've sent you screenshots of the pension page and the schemes overview.

**Fixed in the review round:**
- **Hero photos:** the pension page now opens with a retiree's portrait and Mutuelle with a health post. The other four already showed the person the scheme is for.
- **Benefit rows:** rows without a photo now fill both columns.
- **Tables:** they wrap and fit on desktop. On phones the wide ones scroll inside their own box with the scheme name frozen in place.

**Running now:** the portal pages builder. It covers the portals overview, a page each for Imisanzu, Ishema, Kwivuza and EjoHeza, and a phone and USSD page. This is the most Framer-like part of the site. Each portal is presented as a product:
- a plain promise with a large product screen
- stamped numbers and a before-and-after from its launch
- feature rows, each with its own screen
- the roles that use it, tutorial videos, and how to get started

**Still queued:** the remaining pictograms, audience and service pages, impact and investment, about and resources, then the unslop and QA pass.


*[3 Dec 2026, 05:40 · Agent "T4 portal pages build" finished]*


*[3 Dec 2026, 05:41 · Claude sent files: en-portals-ishema-1440.png, en-portals-1440.png — Portal pages, approved: the Ishema page and the portals overview.]*


**Claude:**

The portal pages are approved with no fix round (local commit `5c67566`), and I've sent you the Ishema page and the portals overview.

**What the portal pages do:**
- **Portals overview:** a "which portal is yours" chooser, the no-internet route by phone, a dated line of launch milestones, and three stamped before-and-after figures.
- **Ishema, Imisanzu, Kwivuza, EjoHeza:** each opens with its own promise over a large product screen. Ishema's is "Upload your payroll once, file in a few clicks". Then come stamped numbers (21,846 employers on Ishema) and a before-and-after ("From 23 manual steps to 2"). Feature rows follow, each with its own screen beside a list that stays in view. Then the roles that use it, tutorial videos, and how to get started.
- **Phone and USSD:** every dial code and toll-free line in one table. Unconfirmed codes are marked.
- **Checks:** accessibility scores 100. Product screens are cropped to their key area, not shrunk, so they stay readable on phones.

**Noted for the final polish pass:**
- **Phone and USSD:** the page is a plain table and needs a stronger visual.
- **Kwivuza:** only two feature screens, both from RSSB's promotional images. It needs real screenshots from you.
- **EjoHeza:** the English headline currently shows the Kinyarwanda one.

**Running now:** the pages most visitors will use.
- Three audience hubs: individuals, employers, health facilities.
- A services overview with a task filter.
- 17 single-task pages, such as "Check my contributions" and "Declare contributions". Each shows where to do the task, what you need, the steps and what happens next.
- Six life-moment pages that continue the homepage lifeline.

The builder may not pad thin pages with invented steps. It will list what RSSB still needs to supply.


*[3 Dec 2026, 06:21 · Agent "T5 audience, service, life pages" is waiting on its own background work]*


**Claude:**

The audience and service pages builder is still finishing its accessibility and link checks. I'm waiting for its final report before reviewing.


*[3 Dec 2026, 06:22 · Agent "T5 audience, service, life pages" finished]*


*[3 Dec 2026, 06:23 · Claude sent files: en-employers-1440.png, en-services-individuals-apply-old-age-pension-1440.png, en-life-retiring-1440.png — Approved: the employers hub, a single-task service page (apply for an old-age pension), and the "Retiring" life-moment page.]*


**Claude:**

The audience, service and life-moment pages are approved with no fix round (local commit `1cb0230`). I've sent you three screenshots: the employers hub, the "Apply for an old-age pension" page, and the "Retiring" page.

**What exists now (27 new pages):**
- **Three audience hubs:** individuals, employers and health facilities. Each has its own promise, top tasks, the schemes that apply, its portal, what's changing, and proof. The three share no sentences.
- **Services overview:** the task search and all 41 tasks, with a filter by audience and scheme.
- **17 single-task pages:** the first screen shows the task, where to do it and the action, at phone and desktop sizes. Below are what you need, numbered steps (with tabs for online, phone or branch), what happens next, and questions.
- **Six life-moment pages:** each continues the homepage lifeline in its hero, with the moments before and after linked.
- **Checks:** accessibility scores 100, and a crawl of every built page found no broken links.

**Where content is thin:**
- The five thinnest pages are listed in `docs/CONTENT-TODO.md` with what RSSB needs to supply. They are: clearance certificate, life certificate, check eligibility, create RSSB numbers, and get an RSSB number.
- The content library has no fees, almost no processing times, no branch list and no in-portal menu paths. The pages leave those out; nothing was invented.

**Noted for the final polish pass:**
- The health facilities hub has six of its eight tasks still unbuilt.
- A Kwivuza sample screen shows the patient name "Sheldon Cooper". I'll crop it out.

**Running now:** the impact section.
- The investment hub, with assets over time as its main chart.
- The portfolio as filterable company cards.
- How RSSB invests.
- A key-figures page with every headline number dated and sourced.
- The stories hub and story pages.
- Four reform pages.

**Then:** about, news, publications and help, the pictogram renders, and the final unslop and QA pass.


*[3 Dec 2026, 07:00 · Agent "T6 impact and investment pages" finished]*


*[3 Dec 2026, 07:02 · Claude sent files: impact-investment-1440.png, impact-key-figures-1440.png, impact-stories-1440.png — Approved: the investment hub, the key-figures page, and the stories hub.]*


**Claude:**

The impact section is approved with no fix round (local commit `dd683be`). I've sent you the investment hub, the key-figures page and the stories hub.

**What exists now (15 new pages):**
- **Investment hub:** the Convention Centre photo, then three stamped figures. Assets by year are the page's one chart, with a table under it. Returns are a ranked list by year. Allocation is one bar (63% fixed income, 28% equity, 9% real estate). The projects members' money paid for follow.
- **Portfolio:** 27 companies and projects as cards with a sector filter. Stakes appear only where they are public.
- **How we invest, and key figures:** key figures holds every headline number on the site with its date and source, plus tables by year.
- **Stories:** a hub and five story pages: two pensioners, Inyange, Mutuelle at 25, and Ishema's "zero paper, zero trip".
- **Four reform pages:** pension rates to 2030, the 2026 Mutuelle reform, the 2024 maternity law, and ePrescription.

**Kept off the site on purpose:** the 15% return target, the "300,000 jobs" claim, the Net Promoter Score and the disputed "32 companies" count. None could be shown honestly as a result.

**Where it is thin:**
- **Pensioner stories:** the two pages read alike, because the library has only a video, a first name and a role.
- **Portfolio:** 15 of the 27 cards have no logo, and 12 say only that the stake isn't published. The Investment team needs to supply these.
- **Unconfirmed numbers:** many are marked for RSSB to confirm; `?review=1` shows them (72 on the key-figures page).

**Running now:** the last content wave.
- About, history as a dated timeline, leadership and board, and governance and trust.
- A news feed with article pages.
- The publications and laws libraries.
- The help centre and contact.
- A working site search.
- Careers.

It lists no stale jobs, dead document links, invented branch addresses or made-up policy text.

**Then:** the pictogram renders and the final unslop and QA pass, with a review page for you.


*[3 Dec 2026, 07:43 · Agent "T7 about, resources, help pages" finished]*


*[3 Dec 2026, 07:44 · Claude sent files: about-1440.png, about-leadership-1440.png, news-1440.png — Approved: About, Leadership and board, and the news feed.]*


**Claude:**

Every launch-priority page now exists: 74 routes in each language (local commit `ccd3b4b`). I've sent you the About page, the leadership page and the news feed.

**The last content wave added:**
- **About:** RSSB in one sentence over a Kigali photo, the mission and vision as RSSB words them, and what the law asks of RSSB.
- **History:** 25 dated and sourced entries from 1962 to 2026.
- **Leadership:** the CEO, seven executives in a portrait grid with bios that expand, and the board as a list.
- **Governance and trust:** the law, who oversees RSSB, the clean audit opinion, and how the site sources its numbers.
- **News:** 41 dated entries with a topic filter, and five full articles.
- **Libraries:** 42 publications and 27 laws, both filterable.
- **Help, contact and search:** search returns grouped results in milliseconds from an index built with the site.
- **Careers, privacy, 404.**
- **Checks:** accessibility scores 100, and a crawl of the whole site found no broken links.

**What the builder would not invent:**
- **Jobs:** no stale adverts are listed.
- **Branches:** no addresses or hours.
- **Documents:** no dead links. Only one publication has a public file, so the rest say the file is to be supplied by RSSB.
- **Privacy:** a short notice marked for Legal, not a made-up policy.
- **Board:** all seven members are marked for RSSB to confirm, and no board portraits are shown because the photo files aren't named.

**Running now:** eight more pictograms rendered in Blender in the hourglass style: medical, Mutuelle, maternity, work injury, EjoHeza, individuals, employers and health facilities. Each is swapped in only if it reads clearly at small size. Any that fails keeps its icon.

**Last:** the unslop and QA pass over the whole site with the polish items I've collected, then a review page for you.


*[3 Dec 2026, 07:52 · Agent "Render remaining pictogram family" finished]*


*[3 Dec 2026, 07:53 · Claude sent files: contact-sheet.png — The full pictogram family, rendered in Blender: six schemes and three audiences, at large size, 64px, and on the site's tile.]*


**Claude:**

The pictogram family is done and live in the site (local commit `b90d7f9`). I've sent you the contact sheet.

**Pictograms:**
- **The set:** nine objects in frosted glass and RSSB indigo. Six are schemes (pension hourglass, medical cross, Mutuelle house with a heart, maternity cradle, work-injury hard hat, EjoHeza seedling on coins). Three are audiences (person, office tower, clinic).
- **One family:** all come from one Blender script with the same materials, lights and camera. All read at 64px. Each file is about 20 KB.
- **Where it falls short:**
  - Some thick glass pieces (the medical tile, the person's card, the employer wing) render flat white rather than frosted like the hourglass.
  - The cradle is the weakest at small size.

  Both are fixable in the script if you want another pass.

**Running now:** the final pass over the whole site.
- **Unslop audit:** every page is screenshotted and checked against the unslop signs. A script also measures spacing, type sizes, radii and number formats across pages to catch outliers.
- **Polish fixes I collected during reviews:**
  - Crop sample names and unconfirmed text out of product screens.
  - Give the phone and USSD page a visual moment.
  - Write an English headline for EjoHeza.
  - Stop the two pensioner stories reading alike.
  - Tidy the health facilities hub and the publications list.
  - Check Kinyarwanda pages for mixed-language sentences.
- **Full QA:** every route in both languages at four widths, keyboard checks, Lighthouse on ten pages, contrast and a link crawl.
- **Hand-over notes:** a `docs/REVIEW.md` for you covering how to run it, what's real and what's sample, every decision I made for you, and the top things RSSB must supply.

When it finishes I'll build your review page with screenshots and open the site in the preview.


*[3 Dec 2026, 08:34 · Agent "T8 unslop pass and full QA" finished]*


**Claude:**

The final pass is done: 20 audit findings fixed, 592 page loads clean, and accessibility at 100 on all ten tested pages. I'll verify it myself, then build your review page and open the site.


The review page is written. Publishing it now with the 27 captures.


The first build of the new rssb.rw is done and running on your Mac: 74 pages in English and the same 74 in Kinyarwanda. It's committed locally only; nothing is pushed or deployed.

**Start here:** [RSSB Site Review](https://claude.ai/artifact/KXTEDxuCfWveeoWXwSiUfX). It's a private page with scrollable captures of 24 pages, what's real and what's a stand-in, every decision I made for you, and what RSSB needs to supply. The site itself is open in the preview at `http://localhost:3320/en`. To start it yourself later:

```bash
cd ~/Documents/rssb-web && npm run dev -- --port 3320
```

**What was built:**
- **Shell and homepage:** indigo hero with "With you at every stage of life", a task search, mega-menus, and a footer that lists the whole site.
- **Schemes:** an overview and six scheme pages with corrected rates.
- **Portals:** Imisanzu, Ishema, Kwivuza and EjoHeza presented like Framer product pages, plus phone and USSD.
- **Services:** three audience hubs, 17 single-task pages and six life-moment pages.
- **Impact:** investment, a 27-card portfolio, key figures, five stories and four reform pages.
- **About and resources:** history, leadership, governance, news, publications and laws, help, contact, a working search and careers.
- **Pictograms:** nine, rendered in Blender for the site.

**Checks:**
- **Clean loads:** every page in both languages at four widths, with no errors, no sideways scroll and no broken links.
- **Accessibility:** 100 on all ten pages tested.
- **Review mode:** adding `?review=1` to any address marks the 412 facts RSSB still has to confirm.

**Where it falls short:**
- **Product screens are not real.** They are design system examples and RSSB promotional images with made-up data. Kwivuza has no real screen. Signed-in screenshots of the four portals would lift the site the most.
- **Few real people.** Only two pensioners appear, and several photos are free-licence stand-ins. A free licence is not consent from the people shown.
- **Slow first paint on phones.** Mobile performance scores 80 to 88 because the serif headline font delays the first paint to about 4–5 seconds on a slow phone. Trimming the font file would fix most of it.
- **Kinyarwanda is partial.** Only RSSB's own text is used and the rest falls back to English. Nothing is machine-translated.
- **The CMS is half wired.** Sanity is embedded, but content still lives in files until you create a Sanity project.
- **34 linked pages are not built yet.** Most are the less-used task pages; they're listed in `docs/UNBUILT.md`.
- **Mobbin search didn't work.** Its sign-in has expired and needs `npx mobbin-mcp auth` from you. There is no Awwwards connector, so I browsed awwwards.com directly.

Tell me what to change after you've looked. The direction, the menu names and the decisions in the review page are all open.


---

## Prompt 11 — 4 Dec 2026, 12:32

**Aristote:**

> puch the changes and deploy on vercel


**Claude:**

I'll check where this can be pushed and how Vercel is set up on this Mac before touching anything.


The clean clone installs and builds. Creating the private GitHub repo and pushing.


Pushed to a private repo. Now the Vercel deployment.


The first deploy failed because Vercel didn't recognise the project as Next.js. I'm setting the framework explicitly and redeploying.


The live site answers on every route I checked. I'm taking one look at it in the browser to confirm it renders.


The site is pushed and live.

- **Live site:** https://rssb-web.vercel.app (it's open in your Chrome)
- **Code:** https://github.com/Aristote-code/rssb-web, a private repo on the same GitHub account as your design system
- **Vercel project:** `rssb-web` under aristote-code's projects, on the hobby plan

**What I checked on the live site:** the homepage, the Kinyarwanda homepage, a scheme, a portal, a task page, investment, leadership, search and the CMS studio all respond. A missing page returns a proper 404. The homepage renders correctly in the browser.

**What I changed to get there:**
- **Removed a local-only dependency.** The design system checker was installed from a folder on this Mac, which would have broken Vercel's install. It's now installed on demand; the README says how. A clean clone installs and builds.
- **Stripped review screenshots from the git history.** About 170 MB of them had been committed. Nothing had been pushed yet, so I removed them before the first push (190 MB down to 24 MB). The screenshots are still on disk, and the old history is kept in a local branch, `backup/before-history-trim`.
- **Added a `vercel.json`.** The first deploy failed because Vercel didn't recognise the project as Next.js. Setting the framework fixed it.

**Things to know:**
- **The link is public.** Anyone with the URL can open it. Search engines are told not to index it, but it isn't password-protected, and Vercel's password protection is a paid feature.
- **It's still a first build.** It carries the 412 facts awaiting RSSB's confirmation, sample product screens, and stand-in photos of people who haven't given consent. Be careful who you send it to.
- **Pushes don't deploy by themselves.** I deployed from the command line. Until the repo is connected to Vercel, a new deploy needs `vercel deploy --prod` run from the project folder.


---

## Prompt 12 — 4 Dec 2026, 12:40

**Aristote:**

> Yes, connect it


**Claude:**

Connecting the GitHub repo to the Vercel project now.


Vercel says the repo was already connected; it linked itself when the project was created. I'll check whether the last push actually triggered a deploy.


The repo is connected, and pushes now deploy by themselves. I was wrong earlier when I said they didn't: Vercel had already linked the GitHub repo when the project was created.

The proof is the last push. My commit adding the Vercel config triggered its own production deployment, which finished in 28 seconds, and GitHub shows Vercel's "Deployment has completed" check on that commit. The live site at https://rssb-web.vercel.app still responds.

Every push to `main` now goes straight to that public URL. For changes you want to see before they go live, push to another branch: Vercel builds a separate preview link for it and leaves the main site alone.


---

## Prompt 13 — 4 Dec 2026, 12:41

**Aristote:**

> and one more thing I want to have all the prompts I have been making and the answers I got so when some one else give it to claude they can know what is happejining


**Claude:**

I'll export this session's real transcript, so nothing is retold from memory, and add a short briefing file a new Claude can read first.

---

## Prompt 14 — 4 Dec 2026, 12:47

**Aristote:**

> push it as well it should have a file as well.

**Claude:**

Claude exported the session, built this log and `HANDOVER.md` from it, added a `CLAUDE.md` at the top of the repository so a new Claude session reads the handover first, and pushed all three to GitHub.

*[This log was generated during prompt 13, so it ends here. Later conversation is not included.]*
