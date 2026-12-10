# Spec: extend the Framer section library to every captured page

## Goal

`SECTION-LIBRARY.md` describes the section types on the first 23 framer.com pages. Since then, all 103 pages linked from framer.com's header and footer have been captured. Extend the library so that it covers all 103:

- Every section on every page is mapped to a library id.
- Each section type not yet in the library gets an entry, measured the same way as the existing ones.

## Where things are

Root: `~/Documents/rssb-web-research/reference/framer/2026-12-08/` ("the root"). This folder is not a git repository.

Read first:
- `INDEX.md`
- `SECTION-LIBRARY.md`, the whole file: its format, shared defaults and the 67 ids
- `LANGUAGE.md`, sections 1–9

**Captures**
- 93 pages are in `extract/<name>/`.
- 10 earlier pages are in `../<name>/`.
- Each capture holds `screenshots/desktop-full.png` and `mobile-full.png`. These are tall; slice them before viewing.
- `screenshots/sections/NN-<name>-{desktop,mobile,tablet}.png` holds per-section shots.
- Each capture also has `content/`, `dom/` and `motion/`.

**Already measured**
- The 23 pages in `tools/dissect-pages.txt` have `dissect/<page>-{1440,390}/dissect.json` and shots. They are already covered by the library.
- 80 pages are new to it.

**Tools** (read their headers)
- `tools/dissect.mjs` measures one page at one width, HEADED.
- `tools/dissect-queue.sh` runs a pages file at 1440 then 390. Copy it and point it at a new pages file; leave the original as it is.
- `tools/digest.py` and `tools/brief.py` produce per-section digests.
- `tools/crop.py` and `tools/crop390.py` write `library/` crops.
- The crop lists are `tools/crops-1440.txt` and `crops-390.txt`.

## Work, in order

### 1. Triage (no browser)

For each of the 80 new pages, look at its per-section shots (desktop and mobile) and its content. Map every section to one of:
- an existing id;
- "variant of Sxx", when the same type differs only in a detail;
- NEW.

Write `census/coverage-103.md`:
- one table row per page (all 103, including the 23 already covered), giving the page and its sections in order as ids;
- a count of how many pages use each id.

Be strict. A NEW type differs in structure (layout, what the visual is, how it is read or used), not just in copy or colour. The 17 compare pages, the 3 legal pages and the marketplace pages will mostly repeat existing ids.

### 2. Measure only what is new

Group the NEW sections into distinct types, and pick the clearest page for each. Write those pages to `tools/dissect-pages-2.txt` and run your copy of the queue at 1440 and at 390.
- A run takes about 2 minutes per width.
- Runs one at a time. HEADED Chromium only, as the tools require.

### 3. Write the entries

Add one entry per new type in the existing format, under the right group heading. Make a new heading only if none fits.
- **Ids** continue from S68.
- **Each entry carries:**
  - source URL and page index;
  - crops at 1440 and 390 in `library/`, named `Sxx-<name>-{1440,390}.jpg`, added to the crop lists;
  - anatomy;
  - visual and crop;
  - words;
  - what is clickable;
  - hover;
  - motion;
  - "At 390".
- **Numbers** come from `dissect.json`, as in the existing entries, never estimated from a picture. Where something could not be measured, say so in the entry.
- **Variants:** write them as the existing variants are (S65, S66, S67): only what differs.
- **Every existing entry** gets one line: `**Seen on:** N of 103 pages`, plus the 3 most typical pages.

### 4. Update the front matter

- **`SECTION-LIBRARY.md` header:** 103 pages, the new id count, the new distinct-type count.
- **`INDEX.md`:**
  - the library now covers all 103 pages;
  - the queue finished (ALLDONE, retry passes 1 and 2);
  - the new files.
- **`LANGUAGE.md`:** add a rule only if the new pages show something that holds across several pages and is not already there, or that contradicts a rule. Mark additions "(added 9 Dec 2026, from the 103-page census)". Don't rewrite existing text.

## Rules

- Only the files above change. Don't touch the `rssb-web` repository, its dev server on port 3320, or its `section-map.md`.
- You are the only agent on this Mac; start no others.
- One browser run at a time.
- Stop and report in either of these cases:
  - framer.com blocks or rate-limits;
  - free disk space falls below 10 GB (it is about 28 GB now).
- Look at every crop you make, at full size. A crop must show the whole section, without the sticky header over its top and without half of the next section.
- Write in plain, short English, like the existing entries.

## Done means

- `census/coverage-103.md` lists all 103 pages; every section has an id, and no NEW is left.
- Each new type has an entry, two crops that you have looked at, and numbers that trace to a `dissect.json`.
- Existing entries carry "Seen on".
- The `SECTION-LIBRARY.md` header, `INDEX.md` and, if needed, `LANGUAGE.md` are updated.

## Report back (short)

- How many new types, and how many variants. One line per new type: id, name, source page.
- The most common ids across the 103 pages (top 10 by count).
- Up to 6 new types that would serve an institution's site like RSSB's (scheme explainers, how-to steps, proof, help), each with one line on where. Suggestions only.
- Anything you could not measure, and why.
- Paths to the files you changed.
