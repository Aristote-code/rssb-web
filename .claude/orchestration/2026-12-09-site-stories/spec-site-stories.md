# Spec: every remaining page tells its own story

## Why

The owner asked for the whole site to tell stories:
- Framer's variety: each page approaches its subject in its own way;
- sections that slide into each other;
- gradients and pictograms in the right place at the right time;
- no picture that isn't "visually giving".

The schemes overview and all six scheme pages now meet that bar (rollout F, commits f8adcc0 → 3af4cfa). The owner said "Yes, start it" for the rest of the site on 9 Dec 2026. This spec covers every other page.

## Read first

1. `CLAUDE.md`, `docs/BRIEF.md` ("Storytelling, gradients and pictograms" and "Design language, 8 Dec 2026"), `AGENTS.md`, `docs/handover/HANDOVER.md` (rollout F).
2. `.claude/orchestration/2026-12-08-storytelling/spec-scheme-stories.md`. Its **Hard rules**, **New 3D objects** and **Acceptance** sections apply here unchanged, except that "every scheme route" means every route in your batch.
3. The story code:
   - `components/site/schemes/*-story.tsx`;
   - `components/site/story/*`;
   - `lib/story-art.ts`, `lib/pictograms.ts`;
   - the story types in `content/types.ts`.
4. Framer reference `~/Documents/rssb-web-research/reference/framer/2026-12-08/`. It now covers all 101 pages, ids S01–S83:
   - `SECTION-LIBRARY.md`;
   - `census/coverage-103.md`;
   - crops in `library/`.
   Open the crop of every id you use before you build its section.
5. `.claude/orchestration/2026-12-08-framer-revamp/section-map.md`. Its RSSB translation table still binds. Its "By page" rows are the starting point; you may replace a row's ids with better ones from S01–S83 if you say why.
6. The content library for your pages, `research/content/topics/**`, and the existing seed. **No word, number or name from anywhere else.**

## What the owner's reviews of the scheme pages corrected (apply from the start)

**Design**
- **Icons:** no list of identical icons, and no icon in an empty cell. The icon set is small; where nothing fits, use plain rows with hairline rules or S26.
- **Charts:** no track backgrounds behind bars or charts.
- **Phones:** every key device keeps its point visible. Nothing important hides in a sideways scroll, and comparison tables stack their rows.
- **3D objects:** anchored to the layout, never floating alone in white space.
- **Contrast:**
  - text and stamps on ink at least 7:1; use `QuietStamp` tone "ink";
  - numerals on white and on ink at least 4.5:1 at the faintest 5%.

**Content**
- **Figures:** no figure or quote may visibly contradict its neighbour. Label each figure with its own measure and date.
- **Headings:** no heading repeats the H1.
- **No duplication:** the same list never appears twice on a page.
- **Photos:**
  - every photo shows what its section says;
  - check each at full size and at 2x; a source too small for its frame is soft, so pick another;
  - correct any alt text that doesn't match its picture.

**Variety across the site**
- **Siblings share pieces, never their running order or their key device.**
- **Don't reuse another page's key device anywhere on the site.** The devices already taken are listed in `docs/handover/HANDOVER.md` › rollout F:
  - the journey path;
  - the numeral bento;
  - the sticky chapters;
  - the tiers;
  - the bill split;
  - the dot field;
  - the staircase;
  - the week track;
  - the incident timeline;
  - the incapacity scale;
  - the family map;
  - the phone dial;
  - the area curve;
  - the goal picker.

  Batch A (9 Dec 2026) took these too:
  - the scroll-lit statement (homepage);
  - the two-lane swimlane (starting work);
  - the salary ring (having a baby);
  - the question fork (hurt at work);
  - the glass columns (saving on your own);
  - the turn-over card (retiring).

  Shared pieces (rise-in, numerals, photo cards, compact lists, outcome cells, spec rows, numbered steps, fading covers, link list) may be reused.

## What the batch A review corrected (apply from the start)

- **A device must make its point in its finished state.** It must also make it under reduced motion and without scripts, not only mid-animation. For example, the skipped month has to be a visible empty slice, not a label pointing at nothing.
- **No device sits left-aligned with an empty half beside it.** Centre it, give it a companion, or put it on a tint stage.
- **No photo appears twice on one page,** including a film poster that repeats a hero tile.
- **No card line repeats the card's own name.**
- **No two dark blocks run back to back** (for example a navy film card followed by a navy device).
- **Contrast:** measure semi-transparent text colours too, composited over their real background. The batch A worker's first script skipped them.

## Carried to a final sweep (do not fix inside a batch unless it is your page)

These text items measure 6.3 to 6.98:1 in shared components:
- the homepage portals-stage lead and card body;
- the closing band's "Call 4044" line and Search button;
- the stamp on the investment picture card;
- the "Before this" labels on the life pages' Stages-of-life teasers.

One shared fix after batch F.

## How each batch runs

1. **Plan, then stop.**
   - Write `.claude/orchestration/2026-12-09-site-stories/plan-<batch>.md` with, for each page:
     - the story in one line;
     - the running order, with a Framer id per section;
     - the key device and the one signature motion;
     - any 3D objects;
     - which photos stay and which go, and why;
     - the library file each fact comes from.
   - Then stop and report the plan. Do not build until the orchestrator replies.
2. **Build** what was approved. Commit one shared-pieces commit, then one commit per page (or per template, where a template is shared on purpose).
3. **Prove it** with the acceptance checks and screenshots to `/private/tmp/claude-501/s/427275932207/scratchpad/site-stories/<batch>/<page>/`.

## Batches, in order

### A. Homepage and the six life moments

**Homepage** (`/en`)
- It is the front door and the site's thesis: "With you at every stage of life".
- It must not repeat the schemes overview, whose devices are the journey path and the numeral bento.
- Tell RSSB in the order a first-time visitor asks:
  1. what is this;
  2. what does it do for someone like me;
  3. can I trust it;
  4. how do I reach it;
  5. where does the money go.
- Cut or merge sections that answer the same question twice. It has 11 sections now.

**Life moments** (`/life/<slug>`): starting work, having a baby, hurt at work, saving on your own, retiring, losing a loved one.
- Each is told from the person's side: what happens to me and what I do, not how the scheme works.
- Each links to the scheme page for the mechanics instead of rebuilding them. In particular, don't redraw the maternity week track or the hazards incident timeline.
- **Losing a loved one** is the calmest page on the site:
  - no 3D object;
  - no numerals;
  - no gradient;
  - no signature motion beyond the rise-in;
  - a quiet, clear sequence of who can claim, what, and how.

### B. Portals

The portals overview, Imisanzu, Ishema, Kwivuza, the EjoHeza portal, and phone and USSD.
- Each portal shows its real product screens as the hero. Use the existing screens in `public/`; never redraw or invent UI with made-up data beyond what is already there.
- Each portal page has a different key device.
- The phone page must not reuse the EjoHeza phone dial.

### C. Audiences and tasks

The three audience hubs, the services index and the 17 service pages.
- **Service pages stay one shared template, on purpose.** People come to them to do one task, and the same layout every time helps.
- Upgrade that template once, for example with:
  - S70 numbered steps beside the heading;
  - S69 page head with one field, where a page has a lookup;
  - S73-style channels for "where to do it".
- The hubs and the services index each get their own story.

### D. Impact and investment

Impact, key figures, investment, how we invest, the portfolio and the four project pages.
- Numbers are the material here. Each page uses a different number device, and every number is stamped.

### E. Stories and RSSB itself

The stories index and the five story pages, About, history, leadership, governance and trust, and careers.
- Story pages are reading pages: S07 head, S43 body, S45, S44 (real quotes only), S47.
- The real people and films are the visuals.

### F. Reference pages

The news index and the five articles, publications, laws, help, contact, privacy, search, image credits and not found.
- Light passes using the new types where they fit:
  - S78 document with side navigation: privacy, laws;
  - S73 contact panel: contact;
  - S69 page head with one field: help, search.
- No signature motion is needed on reference pages.

## Rules

- **One agent at a time on this Mac.** You are it; start no others.
- **Dev server:** use only the one already on port 3320. If it dies, say so.
- **Never push.** Commit on `feat/framer-direction` only.
- **Pixel check:** pages outside your batch stay identical at 1440. A shared change that touches them must be named in your report, with a diff showing that only the intended lines changed.
