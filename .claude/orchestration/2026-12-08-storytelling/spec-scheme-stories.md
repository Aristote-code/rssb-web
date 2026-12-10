# Spec: the five other scheme pages, each told as its own story

Branch `feat/framer-direction` in `/Users/ariga/Documents/rssb-web`. Commit on that branch. **Never push.**

## Why

The owner saw the showcase (schemes overview + pension, commits aca124c → 330c15f) and said "roll it out". The other five scheme pages still use the shared template: a heading on the left, then grey cells or cards. Every page must now tell its own story.

**The rule:** siblings share pieces (`components/site/story/*`), never their running order or their key device. The pension owns:
- the sticky chapter stage;
- tiers whose pictogram grows;
- rate bars on ink.

The overview owns the journey path and the bento of numerals. **None of the five pages below may use those as its key device.**

The work is built in three batches, one worker at a time, reviewed between batches. **Your batch is named in your brief.** Read the whole spec anyway, so the shared pieces you build fit the later pages.

## Read first

1. `CLAUDE.md`, `docs/BRIEF.md` (especially "Storytelling, gradients and pictograms, 8 Dec 2026 (late)" and "Design language, 8 Dec 2026"), `AGENTS.md`.
2. The showcase spec `.claude/orchestration/2026-12-08-storytelling/spec-schemes-showcase.md`. Its design-system rules, hard rules and acceptance rules all still apply.
3. The showcase code:
   - `components/site/schemes/pension-story.tsx`;
   - everything in `components/site/story/`;
   - `lib/story-art.ts`;
   - the `story` types in `content/types.ts`.
4. Framer reference `~/Documents/rssb-web-research/reference/framer/2026-12-08/`:
   - `SECTION-LIBRARY.md` and the crops in `library/`. **Open every crop named below before building its section.**
5. The content library for your schemes: `research/content/topics/schemes/<scheme>.md`. The copy below is checked against it. Use it word for word. Any other word comes from the library file or the existing seed, never from memory.

## Hard rules (unchanged from the showcase)

- **Facts.**
  - Facts come only from the library or the existing seed.
  - Copy lives in the seed, typed. Components hard-code no words.
  - Every figure carries its date and source stamp.
  - Keep each record's existing `check` flag. Never turn a `check: false` into `true`.
  - If a figure you need is not yet in `content/seed/figures.ts`, add a record with the library's value, date, confidence and source.
- **Language.** English only for new strings; the resolver falls back. Never machine-translate Kinyarwanda.
- **Off limits:**
  - Do not edit `components/ui/*`.
  - Do not push.
  - Use only the dev server already on port 3320.
  - Do not start other agents.
  - Leave the headed Chromium capture queue alone.
- **Gradients live inside visuals only:**
  - glows under 3D objects;
  - colour fields inside ink cards;
  - numerals that fade;
  - drawn lines and bar fills.
  - No section band, background or button gets a gradient.
  - At most **two gradient devices** in one viewport.
- **Surfaces and buttons:**
  - Hero on the stage. **One dark band per page at most** besides the hero, never adjacent to it, never two dark bands in a row.
  - One white button per page; one quiet button per section; the whole card is the link.
- **Pictograms:**
  - 3D objects appear only at story moments, bare with `.site-glow`, never on a tile.
  - Small 20px line pictograms (design-system line icons, mapped in `lib/story-art.ts`) sit above titles in cells.
- **Motion:** each page has **one signature motion**, named below, plus the shared rise-in. All of it is off under `prefers-reduced-motion`: everything visible and still.
- **Numerals:**
  - On ink: `.site-numeral-on-ink`, white top half fading to 45%.
  - On white: `.site-numeral-on-white`.
  - The accessible text is the plain figure.
- **Pictures.**
  - A photo stays only where it tells that section's story.
  - The photos inside the old benefit stacks and the number cards go, as on the pension page, unless a section below names them.
  - Credits come from `public/images/CREDITS.md`. Re-check the image-credits page after every move.

## Mechanism (batch 1 builds it)

- `SchemeStory` becomes a union keyed by `kind`:
  - `"pension"` (the existing shape: add `kind: "pension"` to its seed);
  - `"medical"`, `"mutuelle"`, `"maternity"`, `"hazards"`, `"ejoheza"`.
- Each kind has its own type and its own composition in `components/site/schemes/<slug>-story.tsx`.
- `app/[lang]/schemes/[slug]/page.tsx` switches on `page.story.kind`. Pages without a story keep the template untouched.
- **The pension page and the overview must stay pixel-identical** after the refactor.
- Reuse the page's existing seed (figures, rates tables, how-to steps, proof, FAQ, documents, related) wherever a section is the same. Only story-specific copy goes in `story`.
- New shared pieces go in `components/site/story/`, content-agnostic, so later pages can reuse them.

---

## Batch 1: Medical scheme (RAMA) and Mutuelle de Santé

### RAMA (`/schemes/medical`): "One bill, two payers"

Story: you get care, RSSB pays most of it, and it works almost everywhere.

1. **Hero.** As now, with the vaccination photo and the notice bar if any.
2. **"One bill, two payers": KEY DEVICE, the bill that splits.**
   - Framer sources: S23 big-number cell (`library/S23-big-number-cell-1440.jpg`) and UI product vignettes (`library/UI04-*`).
   - On white. H2 "One bill, two payers". Lead: "When you get care, RSSB pays 85% of the bill and you pay 15%." Stamp: Law 24/2001.
   - **Left (6/12): a bill built in the DOM.** A white card, r24, soft border, slightly rotated (−2°), on a tint well.
     - A header row "Bill" with a 20px line icon.
     - Four generic line items: "Consultation", "Laboratory tests", "Imaging", "Medicines". These are the library's covered services. **No amounts.** Draw each amount as a grey placeholder bar, not digits.
     - At the foot: one full-width bar, "Total".
   - **The signature motion.** On enter, the total bar splits into two pieces that slide apart:
     - 85%, indigo gradient fill, labelled "RSSB";
     - 15%, pale violet, labelled "You".
     - 700ms with `--site-ease-rise`. Reduced motion shows the split state.
   - **Right (6/12): two numerals on white,** stacked:
     - **85%** at 160 with "paid by RSSB";
     - **15%** at 96 with "paid by you".
   - One quiet line under them: "Eligible services and prescribed medicines."
3. **"Who it covers"**, on white, S27 paragraph grid (`library/S27-paragraph-grid-1440.jpg`).
   - Four cells with line pictograms. Copy from the library / existing audience seed:
     - public servants (automatic);
     - private employers can enrol their staff (keep the seed's wording and check flag on the 7-employee rule, Q-41);
     - families: spouses and children;
     - pensioners keep it for 7.5% of their pension.
   - Over the four cells, the `family` 3D object at 160px, centred, with its glow. This is the page's one 3D story moment besides the hero.
4. **"What it covers": the care map**, S22 ruled bento (`library/S22-ruled-bento-1440.jpg`) on white.
   - Three groups from the library, each a column of the bento:
     - **Care:** consultations; imaging, including CT and MRI; dental care and prostheses; surgery; hospitalisation; comprehensive check-ups.
     - **Medicines and treatment:** medicines, including chemotherapy; dialysis; physiotherapy; laboratory tests.
     - **Devices:** eye care, including lenses and frames; limb prostheses and orthoses.
   - Each item is a row: 20px line icon + text.
   - No photos. The old scanner photo goes.
5. **"Where you can use it": THE DARK BAND, the network of facilities.**
   - Framer sources: S59 / N06 giant years on the stage.
   - **Left:** the statement.
     - "Partner facilities" with **810 → 1,152** as numerals on ink at 128px, years 2020 and 2025 under each.
     - Under it in 18px at 60%, the four kinds from the library:
       - public health centres and district, provincial, referral and specialised hospitals;
       - pharmacies nationwide;
       - private polyclinics, clinics and hospitals under contract.
     - Stamp: press, FY2024/25 results.
   - **Right: a dot field of exactly 1,152 dots**, one per facility: 48 columns × 24 rows at 1440, about 6px dots.
     - The first 810 dots (reading order) are lit pale white at 50%.
     - The 342 added since 2020 light up in the glowing-line gradient (indigo → violet → cyan).
     - **Signature motion:** they light in a wave, about 1.2s, when the band enters.
     - Phones: 24 × 48, smaller dots.
     - Accessible text: "810 partner facilities in 2020, 1,152 in 2025."
   - rssb.rw's undated "785+" is not used.
6. **"Medicines, now without paper"**, S25 split (`library/S25-external-tools-split-1440.jpg`) on white.
   - **Left: rows with line icons:**
     - "ePrescription since October 2025: no paper prescription needed."
     - "Medicines at home since 11 March 2026, with KASHA."
     - "Order by app, WhatsApp, *911# or the toll-free line 9111."
     - "Delivery in all 30 districts, for a fee of Rwf 590–1,770 paid by the patient."
   - **Right:** the pharmacist photo (`pharmacist-kigali.webp`), r24, 4:5.
7. **"What you and your employer pay".** The existing rates table (7.5% + 7.5% = 15% of basic salary) and its points, as now.
8. **How to use it** (existing steps and their visual), **proof** (existing "RAMA explained" video), **FAQ**, **documents** and **related**: existing, unchanged.

Removed: the photo number cards (the Butaro hospital photo goes from this page) and the old benefit stack.

### Mutuelle de Santé (`/schemes/mutuelle`): "A household, not a person"

Story: your household's income sets a small yearly price per person; then care from Rwf 200 a visit; 25 years that took Rwanda from 7% to about 9 in 10.

1. **Hero.** Change the photo to `rssb-family-planting.webp` (a family planting together; the household is the story). Its current use on the EjoHeza page moves in batch 3.
   - Take its alt text from the existing seed record. RSSB's own photo has no CC credit; check `CREDITS.md`.
   - The health-post photo leaves the hero (used in section 4).
2. **"Cover starts when the whole household has paid"**, on white.
   - H2 that line. Body from the library: "Membership is per household: cover starts when every member of the household has paid." Stamp: Law 03/2015.
   - **Visual:** a row of five DOM person tokens (20px line icons in tint circles), each with a check. The last one shows its check arriving.
   - **Under it, one quiet line:** "Instalments allowed, with care available before the full amount is paid." [press]
3. **"What each person pays a year": KEY DEVICE, the staircase.**
   - Framer sources: S37 plan cards (`library/S37-plan-cards-1440.jpg`) and N07 survey bars.
   - On white. Lead: "Your household's category follows its income in the national social registry, confirmed by local authorities. For the year starting July 2026."
   - **Five columns, one per category, I to V, rising like stairs.**
     - Each column is a stacked bar whose height is proportional to the premium per person per year (Rwf 4,000 / 4,000 / 5,000 / 8,000 / 20,000; V is about 360px tall).
     - The member's share is the indigo gradient; the government's share is pale violet:
       - I: all government;
       - II: 3,000 member + 1,000 government;
       - III–V: all member.
     - Above each bar, the premium as a numeral on white at 40px: "Rwf 4,000" etc.
     - Under each bar: "Category I" and the monthly household income ("none", "under Rwf 30,000", "Rwf 30,001–60,000", "Rwf 60,001–120,000", "over Rwf 120,000").
     - A two-key legend: "You pay" / "Government pays".
   - Quiet line: "Over 90% of members are in the Rwf 4,000–8,000 categories." [press]
   - Stamp: rssb.rw; Prime Minister's Order of 16 Feb 2026, in effect from July 2026.
   - **Keep the existing table record's `check` flag** (K-29 / Q-45: KT Press lists a Rwf 10,000 tier). If the seed shows the table as unconfirmed, show the same caveat line it shows now.
   - **Signature motion:** the bars grow from 0 in order I → V, 60ms stagger, 600ms. Reduced motion shows them still.
   - Phones: the staircase stays horizontal and scrolls inside its card, with a fade at the right edge, or the bars narrow to fit 358px. Pick whichever keeps the labels readable; report which.
4. **"Then care from Rwf 200 a visit"**, on white. Two big-number cells, S23 (`library/S23-big-number-cell-1440.jpg`), side by side:
   - **Rwf 200** · "a visit at a public health centre";
   - **10%** · "of hospital bills".
   - Numerals on white at 128px. Stamp: rssb.rw, KT Press.
   - Under them, the health-post photo (`health-post-rugobagoba.webp`) as a wide 21:9 picture card. Its caption sits outside the photo, as a quiet line: "Care at all public health facilities."
5. **"Added in 2026"**, S28 use-case grid (`library/S28-use-case-grid-1440.jpg`) on tint.
   - Nine cells, each a 20px line pictogram + title:
     - cancer diagnosis and treatment;
     - haemodialysis;
     - kidney transplants;
     - interventional cardiology;
     - neurosurgery;
     - advanced orthopaedics;
     - blood products;
     - nutrition support;
     - more medicines.
   - Stamp: press, Feb 2026.
   - One quiet line under it: "CT scan and MRI at more facilities." (March 2024 notice).
6. **"25 years, from 7% to about 9 in 10": THE DARK BAND.**
   - Framer sources: S33 giant-number timeline / N06 giant years (`library/S33-giant-number-timeline-1440.jpg`, `library/N06-giant-years-1440.jpg`).
   - **One glowing line rises across the band** through the coverage points from the existing trend seed (about 7% in 2003, 77.9% in 2018/19, 88.3% in 2024/25; use the seed's values, labels and stamp exactly).
     - Each point has its year in small type and its percentage as a numeral on ink (the last one at 128px).
     - The line is the glowing-line gradient; the last point carries the gold "now" marker.
   - **Signature motion of the band:** the line draws itself on enter (1.4s).
   - **Under the line, a giant quote**, S59 / S44 (`library/S44-pull-quote-1440.jpg`): ISSA called coverage of more than 90% "in such a short time frame… exceptional from a global perspective".
     - Attribution: "ISSA Outstanding Achievement Award, awarded to Rwanda for its CBHI, Brussels, 18 Oct 2019."
     - Keep the library's note: the award went to the country.
   - This replaces the old trend bars section.
7. **How to join and pay.** The existing steps (registry → register every member → pay) and the payment channels from the seed, unchanged except: remove the steps visual if it is the market-hall photo and it no longer earns its place. Report your call.
8. **Proof** (the Mutuelle-at-25 stories from the seed), **FAQ**, **documents**, **related**: existing.

Removed: the photo number cards (the tea-farmers photo), and the old benefit stack photos (father and child, surgical team).

---

## Batch 2: Maternity leave and Occupational hazards

### Maternity leave (`/schemes/maternity-leave`): "14 weeks, week by week"

1. **Hero.** As now (pregnant woman with friends).
2. **"14 weeks on full salary": KEY DEVICE, the week track.**
   - On white. H2 that line. Lead: "Your employer keeps paying your salary the whole time. RSSB then pays your employer back for the last 8 weeks." [Law 049/2024, Art. 11–12]
   - **A horizontal track of 14 week cells** across the 1200 container (about 80px each, 8px gaps, r12), numbered 1–14.
     - Weeks 1–6: tint fill, with a label under the run: "Your employer pays".
     - Weeks 7–14: the glowing gradient fill, labelled "RSSB pays your employer back".
     - A gold marker at the start of week 7: "From week 7".
   - **Above all 14, one continuous thin line** labelled "Full salary, every week".
   - **Signature motion:** the cells fill one by one, 50ms stagger, on enter.
   - **Under the track: the special cases as branches.** Short connector lines drop from the track to four rows with line icons (copy from the library):
     - "Delivery complications: one extra fully paid month."
     - "Premature birth: extra leave while the baby is cared for, partly reimbursed, then the full 14 weeks."
     - "Stillbirth from week 20: 8 weeks' salary, 2 of them reimbursed by RSSB."
     - "If the mother dies during leave: RSSB pays the rest to the father or legal guardian."
   - Phones: the track becomes 2 rows of 7, the branches a list.
3. **"How the amount is worked out"**, on white. An equation in large type, N-style, built in the DOM:
   - [Average monthly salary] ÷ 30 × [reimbursable days]
   - The two bracketed terms sit in tint pills of text, not pills of buttons: squared r8 chips. The operators are numerals on white.
   - Under it: "Capped at the declared salary." [Law 049/2024, Art. 11]
4. **"Paid within 30 days": THE DARK BAND.**
   - Before/after: **63 → 30 days** as numerals on ink at 160. Under them, two bars to scale: 63 units, pale at 35%, and 30 units with the glowing gradient. The 63 bar shrinks to 30 on enter.
   - Lines:
     - "A complete claim is paid within 30 days. It used to take up to 63." [rssb.rw; press]
     - "Maternity payouts rose 47% in FY2024/25 with digital claims." [press FY2024/25]
   - One more numeral: **838,000+** "members covered" [FY2024/25, press].
   - The pre-digital "10 papers" figure is **not** used (its year is unconfirmed).
5. **"How your employer claims".** Steps in Ishema (existing seed and visual, the Ishema claim screen if the seed has one).
   - Then the documents to upload as a checklist card: the payslip; the child's birth certificate; a leave or consent form signed by employer and employee; a medical certificate if needed.
   - Stamp: since 10 Jan 2025.
6. **"What it costs".** The existing contribution table (0.3% + 0.3%; keep its check flag, Q-52).
7. **FAQ, documents, related**: existing. There is no mother's story in the library: no proof section.

Removed: the photo number card (couple in an office) and the ultrasound photo, unless you find a section where it tells the story. I don't see one.

### Occupational hazards (`/schemes/occupational-hazards`): "The day an accident happens, and after"

1. **Hero.** As now (builders at a brick wall).
2. **"Covered on the job, on the way, and on the road"**, on white, S22 ruled bento, four cells with line pictograms:
   - "While doing your job"
   - "On the way to or from work"
   - "On an authorised work trip"
   - "An illness your work causes"
   - The `occupational-hazards` 3D object (hard hat) at 200px with its glow, in the bento's first, larger cell. The page's 3D story moment.
3. **"If it happens": KEY DEVICE, the incident timeline.**
   - A vertical timeline on white: a 2px line down the left of a 760px column, with six steps from the library:
     1. "Report the incident."
     2. "Declare it." With the note: the employee, the employer or next of kin; employees in Imisanzu, employers in Ishema; no branch visit.
     3. "Get a medical report from the treating doctor, who can submit it digitally."
     4. "Get the employer's acknowledgement."
     5. "Add next-of-kin details."
     6. "Add medical bills if you've already paid them."
   - **Signature motion:** the line fills with the glowing gradient as you scroll (scroll-linked, `IntersectionObserver` or a scroll progress value). Each step's dot lights when the fill passes it.
   - Reduced motion: the line full, all dots lit.
   - This replaces the steps canvas on this page. Keep the road-repair photo only if it sits beside the timeline as a sticky picture without crowding. Otherwise it goes; report your call.
4. **"What you get": THE DARK BAND, the incapacity scale.**
   - A horizontal scale across the band from "You recover" to "You can't work again", drawn as a glowing line with markers.
   - Four stops, each with a numeral on ink and a short line:
     - **75%** · "of your average daily earnings over the last 3 months, while you recover, for up to 180 days";
     - **Under 15%** permanent incapacity · "a lump sum equal to 3 years of that pension";
     - **15% or more** · "a pension in proportion to your incapacity";
     - **85%** · "of your average monthly earnings over the last 3 months, if you can never work again".
   - Plus one line: "Medical care for the injury or illness, throughout."
   - Stamp: rssb.rw.
5. **"If the worst happens, your family"**, on white. A family diagram.
   - The `family` 3D object at 180px in the centre with its glow. Four branches out to cells, each with a numeral on white at 72px:
     - **30%** · "to the widow or widower";
     - **15%** · "for each child, if one parent survives";
     - **20%** · "for each child, if both parents have died";
     - **10%** · "for each dependent parent".
   - Use the seed's or library's exact wording. Do not add "of the pension" unless the seed already says it.
   - Quiet line: "Annuitants send a life certificate every year."
   - Phones: the object on top, the four cells in a 2×2 grid.
6. **"Your employer pays for it".** **2%** numeral on white · "of gross salary, paid by your employer only. Nothing is taken from your salary."
   - Line: "From the November 2026 declaration, it is declared and paid separately from the pension." [Ishema]
   - Keep the seed's check on the salary base (Q-36). The existing table if the seed has one.
7. **Figures** (the reserves figure from the seed, if it is on the page now), **FAQ**, **documents**, **related**: existing. No proof: the library has none usable.

Removed: the photo number card (bricks) and the old benefit stack photos (site workers, nurse).

---

## Batch 3: EjoHeza (`/schemes/ejoheza`): "Save from your phone, for life at 55"

1. **Hero with the product.** Framer S02 hero with product window (`library/S02-hero-product-window-1440.jpg`).
   - Stage, H1 and lead as now.
   - Instead of the photo, `PageHero`'s `aside` holds a large phone (the existing `phone-dial.tsx`, scaled to about 320 × 640) with "*506#" on its screen and the call button. Invent no menu text.
   - The phone is offset to the right and cut off by the stage's bottom edge.
   - **Signature motion:** the code types in, one character every 120ms, once.
   - Reduced motion shows it typed.
   - The hillside photo leaves the hero (section 2).
2. **"Made for people without a payslip"**, S29 story cards with image (`library/S29-story-cards-image-1440.jpg`).
   - Three tall photo cards, 4:5:
     - **Farmers:** `woman-working-hillside.webp`;
     - **Traders:** `market-tomatoes.webp` or `market-stalls.webp`, your pick at full size;
     - **Moto drivers:** `moto-taxi.webp`.
   - Each card has a one-word title under the photo, not on it.
   - Then one line from the library: "Rwandans and foreign residents, roughly 18 to 55. Parents can open accounts for children under 16, and the diaspora can save from abroad. Salaried workers can also save."
3. **"Any amount, any time"**, S24 "Name." bento (`library/S24-name-dot-bento-1440.jpg`) on white. The ways to save, from the library:
   - "*506# on MTN and Airtel."
   - "Mobile money or banks."
   - "Online at ejoheza.rssb.rw."
   - "Standing orders."
   - "Save As You Spend."
   - "Saving groups."
   - "Saving for others."
4. **"How it grows": THE DARK BAND.**
   - **A glowing area curve** (an SVG path with the gradient stroke and a fill fading to transparent below it) through the audited savings: Frw 0.1bn (2019) → 4.1 → 14.8 → 27.7 → 38.8 → 48.7bn (30 Jun 2024).
     - Take the year of each point from the raw source (`research/raw/documents/fs-2023-24.md`). If the years are not explicit there, label only the two ends.
     - Keep the figure's check flag ("check against PDF").
     - The end value is a numeral on ink at 128px.
   - **Signature motion:** the curve draws on enter.
   - **Beside it, two numerals:**
     - **4.7 million** "registered members" (11 Dec 2025, press);
     - "Membership eleven-fold since 2020" (press, 2025).
   - **This is not bars:** bars belong to the pension.
5. **"What your savings can do": KEY DEVICE, the goal picker.** S31 role explorer (`library/S31-role-explorer-1440.jpg`).
   - **Left:** a list of goals as tabs:
     - "At 55"
     - "A house"
     - "School fees"
     - "Your family"
     - "If you fall ill or are disabled"
   - **Right:** a panel with the goal's 3D object at 200px with its glow, a numeral on white, and the rules from the library:
     - **At 55** (`pension` object): **25%** · "Savings over Rwf 4,000,000: an immediate 25% bonus, then the rest paid monthly over 20 years, indexed to inflation. Less than that: a lump sum with interest."
     - **A house** (`mutuelle` house object: check at full size that it does not read as the Mutuelle scheme; if it does, render a plain `house` object with `research/pictograms/build_all.py`, same materials): **40%** · "Withdraw 40% of your savings and interest as a lump sum."
     - **School fees** (a new `book` object rendered the same way; if it does not read clearly at 120px, use no object): **40%** · "For your own or your children's education, as long as Rwf 4,000,000 stays in the account."
     - **Your family** (`shield` object): "Life insurance and funeral cover" with the four conditions as a checklist. "Heirs receive benefits if a member dies, before or after 55."
     - **If you fall ill or are disabled** (`family` or `shield`): "Permanent illness or disability benefits, before and after 55."
   - The tabs are real buttons with `aria-controls`; keyboard arrows move between them.
   - Phones: tabs become a horizontal scroll row above the panel.
   - **The reform** (Cabinet, 28 Jan 2026) is **not** shown as current. Leave whatever the seed has now (a notice or FAQ) as it is.
6. **How to start** (existing steps), **proof** (World Bank 2023 and the ISSA merit certificate, existing), **FAQ**, **documents**, **related**: existing.
   - The EjoHeza line 5006 stays where the seed has it.

Removed: the photo number card (tea farmer); the basket and family-planting photos from the old benefits (both now live elsewhere).

---

## New 3D objects (only if your batch needs them)

`research/pictograms/build_all.py` holds the Blender scene and the builders.
- Run: `"/Applications/Blender.app/Contents/MacOS/Blender" -b --factory-startup --python research/pictograms/build_all.py -- <name> 800 <samples> <out.png>`. Drafts at about 13s; final at the samples the existing objects use.
- Materials: GLASS, INDIGO, PALE, SAND, GLOW, as existing.
- Build from simple primitives in the style of `briefcase` and `calendar`.
- Look at every render at full size and at 120px. **If it does not read at once, leave it out.** A missing object is better than a weak one.
- Add new names to `PictogramName` and `lib/pictograms.ts`.
- Include the renders in your screenshots.

## Acceptance (per batch)

- `npm run typecheck` and `npm run build` pass.
- Every scheme route returns 200 in `/en` and `/rw`.
- **Pixel check at 1440:** pages outside your batch are identical to before your batch. That covers the overview, the pension page, `/en`, and the scheme pages of later batches. Compare against a `git worktree` of your starting commit in a NEW empty scratch folder; remove the worktree afterwards.
- **Screenshots** to `/private/tmp/claude-501/s/427275932207/scratchpad/stories/<slug>/`:
  - full page at 1440 and at 390 (`/private/tmp/claude-501/s/427275932207/scratchpad/progress/full.mjs <outDir> <width> <paths…>`; it scrolls first);
  - a 1440 close-up of every new section, after its motion has finished;
  - the key device also mid-motion once;
  - the before full page at 1440 for comparison.
- **Reduced motion:** every new section visible and still; screenshot the key device that way.
- **Contrast:** text on ink at least 7:1; numerals' darkest 5% at least 4.5:1. Measure one of each kind.
- No console errors or hydration warnings.
- **Unslop self-check on the rendered shots:**
  - no gradient backgrounds;
  - no pills;
  - no object on a tile;
  - no more than two gradient devices per viewport;
  - spacing on the 8px grid;
  - type from the site scale;
  - **no two adjacent sections that look alike**.
- **Commits** on `feat/framer-direction`: one for shared pieces or the mechanism, one per page. Each ends with:
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`

## Report back

- Per section: what you built, the Framer id, and what you adapted and why.
- Every fact you were unsure about and what you did.
- Every photo decision.
- What did not reach the bar, plainly.
- Screenshot paths and commit hashes.
