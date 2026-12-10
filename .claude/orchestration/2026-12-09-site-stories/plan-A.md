# Plan A: the homepage and the six life moments

Batch A of `spec-site-stories.md`, step 1 (plan only). 9 Dec 2026.

- **Before screenshots** (1440 for all seven, 390 for home, starting work, retiring and losing a loved one; the schemes overview at 1440 for comparison): `/private/tmp/claude-501/s/427275932207/scratchpad/site-stories/A/before/`.
- **Dev server:** port 3320 was down when this round started. It was restarted with `npm run dev` on the same port.
- **Library paths** below are relative to `research/content/topics/`. "Seed" means the existing record in `content/seed/`.
- **Framer crops** are in `~/Documents/rssb-web-research/reference/framer/2026-12-08/library/`. I opened every crop named here, at 1440 and, for the types that change shape on phones, at 390.

---

## What is weak today

**Homepage (11 sections under the hero)**
- **Question 2 is answered three times:**
  - the audience doors;
  - the six-scheme grid, which is the schemes overview's subject;
  - the lifeline strip, which is the overview's journey told again.
- **Question 3 is answered three times:** RSSB in numbers, the stories, and "Who leads RSSB".
- **News and "Everything RSSB does"** answer none of the five questions. They repeat the menu and the footer.
- **The hero carousel is then repeated down the page:**
  - two of the three "numbers" (F-10, F-24) are hero tile captions;
  - all three portal panel figures (IMP-ISH, F-19, F-16) are hero tile captions;
  - the investment section reuses the hero's KCC aerial and Kigali aerial photos (the same files, checked side by side) with their figures (F-01, F-09);
  - Pierre Celestin and Kankindi appear in the hero and again in the stories.
- **Inyange**, a company fact, sits among the member stories.

**Life moments (six pages, one template)**
- **Every page has the same running order:** ink cards with big numerals → tint step cells with no visual → good-to-know cells → previous/next photo doors. Nothing on any page shows what happens to the person.
- **Losing a loved one** puts big numerals on ink ("For life", "Any age", "30%"), which is the opposite of calm.
- **Photos:**
  - hurt at work shows two men building a wall: building work, not care. It is also the hazards scheme's hero.
  - saving on your own uses the moto-taxi photo, which is also the EjoHeza page's "Moto drivers" card.
- **Retiring** puts its one human element, Kankindi's film, last.

---

## Shared across the batch

**Mechanism**
- The middle of `app/[lang]/life/[slug]/page.tsx` renders a per-moment composition, built the same way as the schemes:
  - `LifeMomentPage.story` becomes a union keyed by `kind` (the six slugs);
  - each composition lives in `components/site/life/<slug>-story.tsx`;
  - copy lives in `content/seed/life-moments.ts`.
- **Kept on every life page** (shared pieces, same positions):
  - `LifeHero` (stage, breadcrumb, MomentNav line, H1, lead, photo off the foot);
  - the closing MomentNav cards.

**New shared pieces**, content-agnostic, in `components/site/story/`. These go in the shared-pieces commit.
- `NumberedSteps`
  - Framer S70.
  - The H2 at the left; tint rows in one clipped object at the right, numbered in the title ("1. …").
  - A row with a link is the whole link.
- `SpecRows`
  - Framer S76.
  - The label at the left at 60% contrast, the text at the right.
  - Plain rows with hairlines, as the owner's 9 Dec correction allows. On phones the label sits over the text.
- `OutcomeCells`
  - Framer S14.
  - Tint cells with the key phrase in the primary colour and the rest in the secondary colour.
  - Each cell is a link. The quiet stamp goes under any figure.
  - The hubs' S14 cells are checked first and reused if they fit.
- `FadingCoverGrid`
  - Framer S41.
  - A photo cover masked to transparent at its foot, with the title and one line in the fade.
  - The whole card is the link.
- The batch's seven devices are listed under each page. Each is used once.

**Rules the plan keeps**
- **Dark band:** the homepage has one, the portals stage, which is not next to the hero. The life pages have none besides the hero and the help band.
- **Buttons:** no page adds a second white button. There is one quiet button per section at most.
- **Gradients:** at most two per viewport; the count is given with each device.
- **3D objects:** anchored to the layout and shown with `.site-glow`.
- **Check flags** are kept as they are, including Q-36, Q-55 and F-21.
- **Contrast:** stamps on ink use `QuietStamp` tone "ink".

**Variety**
- **Running orders** (H = hero, M = moment cards):

| Page | Order |
|---|---|
| Starting work | H → S28 cells → **swimlane** → S27 → M |
| Having a baby | H → S14 cells → **salary loop** → S70 steps → S27 → M |
| Hurt at work | H → **fork** → S21 pair → S27 → M |
| Saving on your own | H → **two jars** → S27 → S70 steps → M |
| Retiring | H → S13 film → **turn-over card** → S70 steps → S27 → M |
| Losing a loved one | H → S76 rows → S70 steps → M |

- No two orders match, and each key device appears once on the site.
- **Not reused:** none of the seven devices is a taken device: journey path, numeral bento, sticky chapters, tiers, bill split, dot field, staircase, week track, incident timeline, incapacity scale, family map, phone dial, area curve or goal picker.

---

## 1. Homepage `/en`

**Story:** RSSB is Rwanda's social security, there for you at each moment of life. You can see what it pays and who checks it, reach it from your phone, and see where your money is invested.

**Different from the schemes overview**
- The overview uses a 3D hero cluster, the six moments on one glowing line with their pictograms, a bento of scheme numerals, and the comparison table.
- The homepage has none of those:
  - nothing scheme by scheme;
  - the moments are photo covers, not stops on a line;
  - its numbers are sentences in cells, a film, and one investment row;
  - there is no 3D object below the hero.

### Running order

| # | Question | Section | Framer id, crop | Surface |
|---|---|---|---|---|
| 0 | — | Hero: the owner's design (docs/HERO.md), unchanged | (owner's) | stage |
| 1 | What is this? | **Statement that lights up as you scroll** (key device) | S75, `S75-scroll-lit-statement-1440.jpg`, `-390.jpg` | white |
| 2 | What does it do for someone like me? | Six moments as fading-cover cards, each linking to its life page; quiet button "Compare the schemes" (homepage.ts:238) to the overview | S41, `S41-topic-grid-1440.jpg`, `-390.jpg` | white |
| 3 | Can I trust it? | One object: Pierre Celestin's film (S-11) in the ink panel with the round play button, then four outcome cells under it; quiet button "Key figures" | S05's lower half = S13 + S14, `S05-hero-quote-film-outcomes-1440.jpg`, `S13-featured-quote-film-1440/390.jpg`, `S14-outcome-cells-1440/390.jpg` | white, with an ink panel |
| 4 | How do I reach it? | The four portals as 2×2 cards with their real screens as vignettes and "Sign in →", without the panel figures. Under them, one row of two soft cells: \*506# (EjoHeza) and \*909# (Mutuelle on Irembo), linked to the phone page | S21, `S21-feature-cards-2x2-1440.jpg`, `-390.jpg` | **stage (the one dark band)** |
| 5 | Where does the money go? | One wide picture card (KCC at night) carrying F-01 in white, with two ink cards beside it (F-02, F-09, fading numerals), then the portfolio logo row; quiet button "How RSSB invests" | S81 (a picture with a facts row, translated without rules), `S81-hero-facts-row-1440.jpg`; S09, `S09-logo-row-1440.jpg` | white |
| 6 | — | Closing band: search, popular tasks, 4044 (unchanged) | S50, `S50-closing-band-1440.jpg`, `-390.jpg` | stage |

Seven blocks in all, down from twelve. The closing band is the page's end furniture, as the help band is on inner pages. The white investment section keeps it apart from the portals band.

### Key device: the statement that lights up as you scroll (S75)

**What is drawn**
- No visual: the type is the visual.
- Two short paragraphs set large (`text-site-h1` size; 28/32 at 390) in a column about 840 wide at the container's left.
- The text:
  - **paragraph 1:** "RSSB runs Rwanda's social security. It was created in 2010, building on social protection that began in 1962. Today it serves the large majority of Rwandans and is the country's largest institutional investor."
  - **paragraph 2:** "Ni mwe tubereyeho! We exist for you."
- The hero's subheading already lists the schemes, so the statement does not list them again.
- The section has a visually hidden H2 (new, English: "What RSSB is").

**What moves**
- Every word starts in the unlit colour. As the section travels from 75% to 35% of the viewport height, the words light up in reading order and turn to the primary text colour.
- The two or three words at the lighting edge are brand indigo, Framer's blue edge.
- The last line, "Ni mwe tubereyeho! We exist for you.", stays indigo once lit.
- The lighting only moves forward: a word, once lit, stays lit. Nothing loops.

**Contrast**
- Unlit words use a grey that measures at least 4.5:1 on white, so the text reads at every point of the scroll. Framer's 6% white would fail.
- The effect is carried by the indigo edge sweeping through the text.

**Reduced motion and no JS**
- Everything is lit, and the last line is indigo.
- The unlit state is applied only once the script arms the section (`data-armed`).
- The words are spans inside one real `<p>`, so screen readers read plain text.

**Gradients:** none.

**On phones:** the same behaviour at 24–28px in a 350 column.

### 3D objects and photos

- **3D:** the hero's two pictogram tiles stay (the owner's carousel). No 3D object below the hero: the moments are told by photos here, and with pictograms on the overview.
- **Stay:**
  - the hero tiles;
  - Pierre Celestin's film poster, which plays the story his hero tile only names;
  - the portal screen vignettes;
  - the portfolio logos;
  - the six moment covers, which are the six life pages' hero photos, so each door shows the page it opens.
- **Change:** the investment picture becomes `places/kigali-convention-centre-night.webp` (CC0, 1920×1282: the dome lit at night with fountains).
  - Today's two investment photos are the same files as hero tiles 7 and 12.
  - Credit and alt: "Kigali Convention Centre, owned by RSSB" (investment.md:61; news-timeline.md:18), plus the CC0 credit line.
  - To check at 2x on build.
- **Go:**
  - the three audience door photos;
  - the three proof photos: `rssb-father-and-child`, `rssb-pension-woman-on-phone`, `elderly-woman-kigali`;
  - the CEO portrait, which belongs on leadership;
  - the Kankindi card, whose film moves to the retiring page;
  - `kigali-convention-centre-aerial` and `kigali-city-aerial` in the investment section;
  - the Inyange card.

### Facts

| Fact | Library | Seed |
|---|---|---|
| Statement: runs Rwanda's social security; created 2010; social protection since 1962; serves the large majority of Rwandans; largest institutional investor | about.md:6 | — |
| "Ni mwe tubereyeho!" ("We exist for you!"), the CEO's line | about.md:20 | — |
| Moment titles and one-line promises | services/individuals.md:33–40 | life-moments.ts (hero titles) |
| S-11 Pierre Celestin, RSSB video | stories.md:20 | stories.ts S-11 |
| F-05 Rwf 223 billion benefits paid, FY2024/25 | fact-sheet.md:16 | figures.ts F-05 (check: true) |
| F-14 853,000 pension and occupational hazards members, FY2024/25 | fact-sheet.md:25 | figures.ts F-14 (check: true) |
| F-20 1,152 RAMA and 1,182 Mutuelle de Santé partner facilities, 2025 | fact-sheet.md:31; schemes/medical-rama.md:32 | figures.ts F-20 (check: true) |
| F-23 RSSB's first unqualified audit opinion, FY2024/25; audited by the Office of the Auditor General | fact-sheet.md:34; about.md:83 | figures.ts F-23; homepage.ts trust.auditBody |
| Four portals built by RSSB's Digital Factory | about.md:96 | homepage.ts portals.lead; portals.ts |
| \*506# EjoHeza; \*909# Irembo for Mutuelle | digital/ussd.md:11, 12 | — |
| Investment lead (grows contributions, largest institutional investor) | investment.md:6 | homepage.ts investment.lead |
| F-01 Rwf 3.9 trillion assets under management, 30 Jun 2026 | fact-sheet.md:12 | figures.ts F-01 (check: false) |
| F-02 12.8% return, about Rwf 438 billion, FY2025/26 | fact-sheet.md:13 | figures.ts F-02 (check: false) |
| F-09 ~90% of assets invested in Rwanda, Sep 2025 | fact-sheet.md:20 | figures.ts F-09 (check: true) |
| KCC owned by RSSB, opened Jul 2016 | investment.md:61; news-timeline.md:18 | — |
| Portfolio companies (Inyange, BK, MTN Rwanda, Zipline, Katapult, TDB) | investment.md:55, 66, 67, 71 | homepage.ts investment.companyIds |
| 4044 free line; 5006 for EjoHeza | contact.md:6, 9; digital/ussd.md:16 | site-settings (closing band) |

The four outcome cells avoid every figure the hero tiles already caption (F-10, F-24, F-16, F-19, IMP-ISH). F-01 and F-09 still appear both as hero captions and in the investment section, as its answer. They are the same values with the same dates, so nothing contradicts.

### What goes

**Sections**
- 1 "Start with who you are": the audience hubs are in the menu, and the S41 quiet button leads on.
- 2 "The six schemes RSSB runs": the overview's subject.
- 3 "RSSB at every stage of life": replaced by S41. Its heading also echoed the H1.
- 4 "RSSB in numbers": F-05 moves into the trust cells; F-10 and F-24 are hero captions.
- 6 "Stories": S-11 becomes S13; Kankindi goes to retiring; Inyange stays on the investment pages.
- 8 "Who leads RSSB…": F-23 moves into the trust cells; the CEO goes to leadership.
- 9 "Latest from RSSB" and 10 "Everything RSSB does": they answer none of the five questions and repeat the menu and footer.

**Inside sections**
- The portal panel figures.
- The Kigali aerial side picture.

---

## 2. Starting work `/en/life/starting-work`

**Story:** Your first job quietly starts your pension and your cover, and from day one you and your employer each have a part to play.

**Questions, in order**
1. What does a job give me? → §2.
2. Who does what, my employer or me? → §3, the key device.
3. What should I not miss? → §4.
4. What comes later? → moment cards.

### Running order

| # | Section | Framer id, crop |
|---|---|---|
| 1 | `LifeHero`; photo `builders-carrying-bricks` stays | S68 head on the stage, `S68-text-head-1440.jpg`, `-390.jpg` |
| 2 | **What a job gives you:** three tint cells, each with a distinct 20px line icon, a title and one sentence holding its stamped figure; the whole cell links to the scheme. Pension; work-injury cover; medical cover (RAMA) | S28, `S28-use-case-grid-1440.jpg`, `-390.jpg` |
| 3 | **Key device: you and your employer, side by side** | own device; rows built on S70's rhythm, `S70-numbered-steps-1440.jpg` |
| 4 | **Good to know:** two cells. "Your transport allowance counts." "Working on your own later? You can keep paying in", which links to saving on your own | S27, `S27-paragraph-grid-1440.jpg`, `-390.jpg` |
| 5 | Moment cards (shared) | S30, `S30-cross-link-grid-1440.jpg` |

### Key device: the swimlane, "You and your employer, from day one"

**What is drawn**
- Two lanes, "Your employer" (left) and "You" (right), headed in 14px secondary text. Each lane is 560 wide, with an 80px gutter between them.
- Four rows, each with a 14px meta label across both lanes. Each step is a tint cell (radius 16):

| Row | Your employer | You |
|---|---|---|
| Your first days | creates your RSSB number in Ishema, from your national ID | keep it: it's yours for life, at every job |
| Every month | declares your salary and pays its share and yours | check in Imisanzu that each payment arrived, employer by employer |
| If a payment is missed | RSSB can fine an employer that doesn't pay | Imisanzu alerts you, so you don't find out at retirement |
| If you're hurt | can declare it in Ishema | declare it in Imisanzu, or your next of kin can |

- In the third row the person acts first, so the order flips.
- The last row's cells link to hurt at work.
- A glowing line (`lineColour`, indigo → violet → cyan) connects the cells in the order things happen, zig-zagging across the gutter.
- The 3D **briefcase** (the moment's object, 120px with glow) sits at the line's start, anchored at the top of the gutter.
- Quiet button: "Check my contributions".

**What moves (signature motion)**
- On entry, the line draws segment by segment: 400ms each on `--site-ease-rise`, once.
- Each cell rises as the line reaches it.

**On phones**
- One column. Each row shows its two cells stacked, each with its lane tag above it.
- A short vertical segment joins the two cells, and the line runs through every cell from top to bottom, so who acts, and in which order, stays visible.
- The briefcase is 80px.

**Reduced motion:** everything is drawn and still.

**Gradients:** two (the line and the glow).

**Not a taken device:** two parties' actions, not stops on a life path. Nothing sticks, there are no numerals, and no split.

### 3D objects and photos

- **3D:** the briefcase, at the swimlane's origin. It is the moment's own object (`MOMENT_PICTOGRAMS`) and marks "the job" where the story starts.
- **Photos:** `builders-carrying-bricks` stays. It shows young men at work on a building site, a first job. The alt is tightened to "Young men carrying bricks on a building site".
- **Go:** no photos go. The ink numeral cards go (see What goes).

### Facts

| Fact | Library |
|---|---|
| Pension 6% + 6% of gross salary from 1 Jan 2025 (Presidential Order 086/01); 7% each from 1 Jan 2027 | schemes/pension.md:19, 20 |
| After 15 years, a monthly pension for life from 60 | schemes/pension.md:6, 31 |
| Work-injury cover: at work, on the way, on a work trip; 2% paid by the employer only (stamp check Q-36 kept) | schemes/occupational-hazards.md:14, 18 |
| RAMA: automatic for public servants, private employers can enrol staff; family covered; RSSB pays 85% | schemes/medical-rama.md:11, 12, 13, 19 |
| RSSB number created by the employer in Ishema from the national ID; lifelong | services/individuals.md:12; digital/ishema.md:22 |
| Same RSSB number across jobs | schemes/pension.md:85 |
| Check contributions employer by employer in Imisanzu | services/individuals.md:13; digital/imisanzu.md:6 |
| Imisanzu alerts you when an employer misses a payment | schemes/pension.md:86; digital/imisanzu.md:39 |
| RSSB can fine defaulting employers | schemes/pension.md:88 |
| You, your employer or next of kin can declare an accident; Imisanzu or Ishema | schemes/occupational-hazards.md:37; services/individuals.md:23 |
| Transport allowance counts | schemes/pension.md:24 |
| Voluntary pension for former members aged 55 or under | schemes/pension.md:60 |

### What goes

- The three ink numeral cards (6%, 85%, 75%). Their facts become sentences in §2. The 75% leaves this page and lives on hurt at work and the hazards page.
- The steps canvas: it becomes the swimlane.
- The good-to-know cells "Changing jobs changes nothing" and "You'll hear about a missed payment": both become swimlane rows.

---

## 3. Having a baby `/en/life/having-a-baby`

**Story:** Having a baby doesn't cost you your income or your job. Your salary keeps coming for 14 weeks, and your baby can be covered from the start.

**Questions, in order**
1. How long, and am I paid? → §2.
2. Who pays me? → §3, the key device.
3. What do I do? → §4.
4. Is my baby covered? → §5.
5. Next → moment cards.

### Running order

| # | Section | Framer id, crop |
|---|---|---|
| 1 | `LifeHero`; photo `pregnant-woman-with-friends` stays | S68, as above |
| 2 | **Outcome cells** straight under the hero, three cells, each linking to the maternity page: "**14 weeks** of leave on full salary"; "**One extra month**, fully paid, after a difficult delivery"; "**More leave** for a premature baby, then the full 14 weeks". Lead: "RSSB warns employers against paying for fewer weeks than the law requires." | S14 (as in S05), `S14-outcome-cells-1440.jpg`, `-390.jpg` |
| 3 | **Key device: the salary loop, "Your salary keeps coming"** | own device |
| 4 | **What you and your employer do:** four numbered steps. 1 Sign the leave form together. 2 Get your child's birth certificate from Irembo. 3 Your employer claims in Ishema (links to the service). 4 Make sure your baby is covered (links to §5) | S70, `S70-numbered-steps-1440.jpg`, `-390.jpg` |
| 5 | **Your baby's health cover:** two cells. "If you're a RAMA member": your children are covered; RSSB pays 85%. "If not, Mutuelle de Santé": the household joins together, cover starts when every member has paid; Rwf 200 a visit. Quiet button "Join and pay for Mutuelle" | S27, `S27-paragraph-grid-1440.jpg` |
| 6 | Moment cards | S30 |

### Key device: the salary loop

**What is drawn**
- A ring, about 440 across on desktop, with three nodes on it. Each node is a tint disc carrying its name, with no icons:
  - **You**, at the top;
  - **Your employer**, at the bottom right;
  - **RSSB**, at the bottom left.
- Three arcs, each labelled outside the ring:
  - employer → you: "Your full salary, every month of your leave";
  - employer → RSSB: "Claims it back in Ishema";
  - RSSB → employer: "Repays 8 of the 14 weeks, within 30 days of a complete claim", with its stamp.
- The 3D **maternity-leave** object (160px with glow) sits in the ring's centre, anchored by the ring.
- Beside the ring on desktop:
  - the lead: "Having a baby doesn't cost you your income or your job.";
  - quiet button "How maternity leave works", to the scheme page, where the week track shows which weeks.

**What moves (signature motion)**
- On entry, the employer → you arc draws first, with one glowing dot riding it, and the "You" node lights.
- Then the other two arcs draw, and the dot ends back at the employer.
- Three steps of 400ms, once.

**On phones**
- The ring is about 300 across.
- The three arc labels move under it as a short list. Each item starts with a short line segment in the same colour as its arc.

**Reduced motion:** all arcs drawn; no dot.

**Gradients:** two (the arcs and the glow).

**Not a taken device:** no weeks are drawn, so it is not the week track; nothing is split, so it is not the bill split.

### 3D objects and photos

- **3D:** maternity-leave, at the loop's centre. The loop is about this moment's money, and the object anchors it.
- **Photos:** `pregnant-woman-with-friends` stays. It is the only library photo that shows a pregnancy at hero size (1920×1280), and its alt is correct. It is also the maternity scheme's hero (see open questions).

### Facts

| Fact | Library |
|---|---|
| 14 weeks on full salary; the employer pays throughout; RSSB reimburses 8 weeks (Law 049/2024) | schemes/maternity-leave.md:6, 18 |
| One extra fully paid month for complications | schemes/maternity-leave.md:19 |
| Premature birth: extra leave, then the full 14 weeks | schemes/maternity-leave.md:20 |
| Paid within 30 days of a complete claim | schemes/maternity-leave.md:24 |
| RSSB warns employers against paying fewer weeks | schemes/maternity-leave.md:25 |
| Employers claim in Ishema with the birth certificate and the signed leave form | schemes/maternity-leave.md:27–33 |
| Birth certificate "from Irembo" | seed (life-moments.ts, having-a-baby › steps.birth) |
| RAMA covers members' children; RSSB pays 85% | schemes/medical-rama.md:13, 19 |
| Mutuelle per household, cover starts when every member has paid; Rwf 200 a visit | schemes/cbhi-mutuelle.md:12, 38 |

### What goes

- The three ink numeral cards ("8 of 14", 85%, Rwf 200). The values become sentences in §3 and §5.
- The steps canvas: it becomes S70.
- The good-to-know grid: its three items become §2's cells and lead.

---

## 4. Hurt at work `/en/life/hurt-at-work`

**Story:** If you're hurt at work, your care comes first and your income carries on, and you don't have to report it yourself.

**Questions, in order**
1. What do I do now? Can someone do it for me? → §2, the key device.
2. Who pays for my care, and what do I live on? → §3.
3. What else counts? → §4.
4. Next → moment cards.

### Running order

| # | Section | Framer id, crop |
|---|---|---|
| 1 | `LifeHero`; **new photo** `rssb-nurse-thumbs-up` | S68 |
| 2 | **Key device: the fork, "Can you declare it yourself?"** | own device |
| 3 | **Care first, then your income:** two cells. Tint "Your treatment": medical care for the injury or illness; bills you've already paid can be added to your claim. Ink `FigureCard` "75%": of your average daily earnings over the last 3 months, while you recover, for up to 180 days, with its stamp. Quiet button "What you get", to the hazards page, where the incapacity scale stays | S21 (two cells of the 2×2), `S21-feature-cards-2x2-1440.jpg`, `-390.jpg` |
| 4 | **Good to know:** two cells. "The journey counts." "Nothing comes from your salary: your employer pays the whole 2%" (check flag Q-36 kept) | S27 |
| 5 | Moment cards | S30 |

### Key device: the fork

**What is drawn**
- A question cell at the top: "Can you declare it yourself?"
- A glowing stem runs 80px down from it and splits into two branches, each ending at a tint cell:
  - **left, "Yes":** "Declare it in Imisanzu". The whole cell links to the "Declare a work accident" service.
  - **right, "Not right now":** "Your employer declares it in Ishema, or your next of kin can."
- Under both cells:
  - one quiet line, "No branch visit is needed." (check flag Q-55 kept);
  - quiet button "What the claim needs", to `/schemes/occupational-hazards#how-to`. The documents stay in the incident timeline there and are not drawn again here.

**What moves (signature motion)**
- The stem draws (400ms), then the branches (400ms), then the two cells rise (60ms stagger). Once.

**On phones**
- It stays a fork. The question cell is full width; the stem splits.
- The left branch turns down into cell 1 (full width).
- The right branch runs down the right edge, past cell 1, into cell 2.
- Both routes are visible from the split.

**Reduced motion:** drawn and still.

**Gradients:** one (the line). §3's fading numeral can share the viewport, which makes two.

**Not a taken device:** no sequence of steps, so it is not the incident timeline; one source splitting into two, not a merge; no stops, so not the journey.

### 3D objects and photos

- **3D:** none. The fork's line is the only visual, which keeps this page plain.
- **Photo goes:** `builders-brick-wall`. It shows building work, not care, and it is already the hazards scheme's hero.
- **Photo comes:** `rssb-nurse-thumbs-up`.
  - RSSB's own photo from its occupational-hazards page; 1920×1280; unused on the site today.
  - It shows the page's first promise: treatment.
  - Alt: "A nurse in scrubs giving a thumbs up in a clinic room".
  - To check at 2x on build.
  - CREDITS.md notes it "looks like stock" (see open questions).
  - Fallback: `vaccination-kigali`. It shows a vaccination, not an injury, so it is the weaker choice.

### Facts

| Fact | Library |
|---|---|
| Covered at work, commuting, on an authorised work trip; occupational illness | schemes/occupational-hazards.md:6, 18, 19 |
| Who can declare (employee, employer, next of kin); Imisanzu or Ishema; no branch visit (Q-55) | schemes/occupational-hazards.md:37; services/individuals.md:23 |
| Medical care for the injury or illness | schemes/occupational-hazards.md:24 |
| Bills already paid can be added | schemes/occupational-hazards.md:44 |
| 75% of average daily earnings over the last 3 months, up to 180 days | schemes/occupational-hazards.md:25 |
| 2% of gross salary, employer only (seed stamp Nov 2026, check: true, Q-36) | schemes/occupational-hazards.md:14 |

### What goes

- The ink numeral cards for 2% (now a sentence in §4) and 85% (left to the hazards page's scale).
- The steps canvas: "who declares" becomes the fork, and the documents are linked, not repeated.
- The good-to-know cell "No branch visit": it becomes the fork's line.
- The hero photo `builders-brick-wall`.

---

## 5. Saving on your own `/en/life/saving-on-your-own`

**Story:** No employer saving for you? Choose how you save: any amount by phone with EjoHeza, or a pension on a salary you pick.

**Questions, in order**
1. Can I save without an employer, and how? → §2, the key device.
2. What else does it give me? → §3.
3. How do I start? → §4.
4. Next → moment cards.

### Running order

| # | Section | Framer id, crop |
|---|---|---|
| 1 | `LifeHero`; **new photo** `basket-weaving-window` | S68 |
| 2 | **Key device: two jars, "Two ways to save on your own"** | own device |
| 3 | **More from EjoHeza:** two cells. "Save for a child." "Life and funeral cover", with its four conditions | S27 |
| 4 | **How to start:** three numbered steps. 1 Open an EjoHeza account: dial \*506# on MTN or Airtel, or go to ejoheza.rssb.rw (links to the service). 2 Make it a habit: a standing order, Save As You Spend, or a saving group. 3 Want a pension too? Join the voluntary pension in Imisanzu, or at a branch for a new RSSB number (links to the service) | S70 |
| 5 | Moment cards | S30 |

### Key device: two jars

**What is drawn**
- Two glass jars side by side, SVG, about 280×360 each on desktop.
  - The outline is a 1.5px stroke in the secondary text colour. It is the drawing itself, not a frame.
  - The inside is empty: no grey fill, so no track.
- The fill is the bar-fill gradient (indigo → violet → cyan).
- Under each jar, its name and three short lines; the whole block links to its scheme page:
  - **EjoHeza:** "Any amount, whenever you like, by phone" / "For Rwandans and residents, roughly 18 to 55" / "From 55: a pension or a lump sum".
  - **Voluntary pension:** "12% of a salary you choose, each month" / "Former members up to 55; self-employed up to 50" / "A pension for life from 60, after 15 years".
- No amounts, no axis, no level comparison between the jars.

**What moves (signature motion)**
- On entry, drops fall and each landing raises the level:
  - **EjoHeza:** five drops of three sizes at uneven moments ("any amount, any time");
  - **Voluntary pension:** six equal drops on an even beat, the fourth beat empty, with a small label at the gap: "A month skipped is allowed; it lowers your pension."
- 400ms per drop, once.

**On phones:** each jar stacks with its lines under it, EjoHeza first; each one's rhythm reads on its own.

**Reduced motion:** both jars shown at their final level, the skipped-month label visible, no drops.

**Gradients:** two (the two fills). Nothing else with a gradient shares the viewport.

**Not a taken device:** no time axis or curve, so not the area curve; no phone, so not the dial; no choosing, so not the goal picker; no cells in a row, so not the week track.

### 3D objects and photos

- **3D:** none. The jars are the page's illustration.
- **Photo goes:** `moto-taxi`. It is already the EjoHeza page's "Moto drivers" card, and the source is old and dull at hero size.
- **Photo comes:** `basket-weaving-window`.
  - A woman weaving a basket by a window: self-employed work.
  - 1920×1280, Masako Kato, CC BY-SA 4.0; unused on the site today.
  - Alt: "A woman weaving a basket by a window".
  - To check at 2x on build; if soft, fall back to `moto-taxi`.

### Facts

| Fact | Library |
|---|---|
| Save any amount, any time, by phone; interest and incentives | schemes/ejoheza.md:6, 16 |
| Roughly 18 to 55; parents can open accounts for children under 16 | schemes/ejoheza.md:11 |
| For farmers, traders, moto drivers, the self-employed | schemes/ejoheza.md:12 |
| \*506# (MTN, Airtel); web ejoheza.rssb.rw | schemes/ejoheza.md:17, 18; digital/ussd.md:11 |
| Standing orders, Save As You Spend, saving groups | schemes/ejoheza.md:19 |
| From 55: a pension or a lump sum | schemes/ejoheza.md:6, 25–27 |
| Life and funeral cover conditions | schemes/ejoheza.md:30–34 |
| Voluntary pension: former members 55 or under; self-employed never members 50 or under | schemes/pension.md:60, 61 |
| 12% of a voluntary salary you choose, monthly; skipping lowers your pension | schemes/pension.md:62, 63 |
| Join in Imisanzu, or at a branch for a new RSSB number | schemes/pension.md:66; services/individuals.md:22 |
| Pension for life from 60 after 15 years | schemes/pension.md:6, 31 |

### What goes

- The ink numeral cards 25% and 12%. The 12% becomes a jar line. The 25% bonus over Rwf 4,000,000 is left to the EjoHeza page, because its conditions need that page's room.
- The steps canvas: it becomes S70.
- The good-to-know cell "You can skip a month": it becomes the jar's gap.
- The hero photo `moto-taxi`.

---

## 6. Retiring `/en/life/retiring`

**Story:** At 60, your salary turns into a pension paid on the first of every month. Here is what changes, and the few things you do so it keeps coming.

**Questions, in order**
1. What is it like? → §2.
2. What changes for me? → §3, the key device.
3. What do I do, and when? → §4.
4. What should I watch out for? → §5.
5. Next → moment cards.

### Running order

| # | Section | Framer id, crop |
|---|---|---|
| 1 | `LifeHero`; photo `elders-playing-igisoro` stays | S68 |
| 2 | **Kankindi, a retired teacher:** the featured-story object (ink panel and film, round play). It moves up from last place. No quote: the library has none | S13, `S13-featured-quote-film-1440.jpg`, `-390.jpg` |
| 3 | **Key device: the turn-over card, "From your salary to your pension"** | own device |
| 4 | **What to do, and when:** four numbered steps, each linking to its service. 1 Estimate your pension: Imisanzu's calculator is public, no sign-in. 2 Apply within 6 months of becoming eligible: you're paid from that month; later, only from the month after you apply. 3 Choose to keep RAMA, in the same application. 4 Each January, send your life certificate through Irembo; Imisanzu checks it | S70 |
| 5 | **Good to know:** two cells. "There is a minimum pension: about Rwf 33,000 a month in 2026, up from Rwf 13,000 in 2018" (stamped, check flag kept). "Under 15 years of contributions, a lump sum instead" | S27 |
| 6 | Moment cards | S30 |

### Key device: the turn-over card

**What is drawn**
- One ink card, about 720×420 on desktop, with a grain colour field (`FieldCard` style).
- **Front, "While you work":** three rows:
  - Income: your salary, each month;
  - Medical cover: RAMA through your employer, if you're a member;
  - Work: you and your employer contribute every month.
- **Back, "When you retire":** the same three rows, turned:
  - Income: a pension on the first day of each month, for life;
  - Medical cover: keep RAMA for 7.5% of your pension; your dependants stay covered;
  - Work: going back to work stops the pension; it's worked out again when you retire again.
- Text and stamps on ink at 7:1 or more (`QuietStamp` tone "ink").

**What moves (signature motion)**
- When the card's centre crosses the middle of the viewport, it turns over once (`rotateY` 0 → 180, 400ms on `--site-ease-rise`).

**On phones:** the card is full width (350); the rows stack label over text; it turns the same way.

**Reduced motion and no JS**
- No rotation. The two faces sit side by side (stacked on phones), the front at the secondary contrast.
- Both faces stay in the accessibility tree as one two-column list.

**Gradients:** one (the card's field).

**Not a taken device:** no percentages climbing, so not the tiers; no days or month window, so not the pension calendar; nothing sticky, no numerals.

### 3D objects and photos

- **3D:** none. Kankindi's film is the human visual, and the card is the device.
- **Photos:**
  - `elders-playing-igisoro` stays: older men at igisoro with younger men watching, life after work; alt correct.
  - Kankindi's film poster stays.

### Facts

| Fact | Library |
|---|---|
| S-10 Kankindi, retired teacher, RSSB video | stories.md:19 |
| 15+ years → monthly pension for life at 60; under 15 → lump sum | schemes/pension.md:30–32 |
| You and your employer contribute every month | schemes/pension.md:6 |
| Paid on the first day of each month | schemes/pension.md:39 |
| Keep RAMA: monthly pensioners, 7.5% of the pension, dependants covered | schemes/pension.md:53–55; schemes/medical-rama.md:14 |
| Working again stops the pension; recalculated on retiring again | schemes/pension.md:56 |
| Public calculator, no sign-in | services/individuals.md:16 |
| Apply within 6 months / later | schemes/pension.md:37, 38 |
| Keep RAMA during the pension application | services/individuals.md:20 |
| Life certificate each January via Irembo; Imisanzu checks it | services/individuals.md:21; schemes/pension.md:82 |
| Minimum pension ~Rwf 33,000 (2026), Rwf 13,000 (2018) | schemes/pension.md:40; fact-sheet.md:32 (F-21, check: true) |
| RAMA for public servants and enrolled staff | schemes/medical-rama.md:11, 12 |

### What goes

- The ink numeral cards 30% (the formula belongs to the pension page's tiers) and 7.5% (now on the card's back).
- The steps canvas: it becomes S70.
- The good-to-know cells "Applying late costs months" (now in step 2) and "Working again stops the pension" (now on the card's back).

---

## 7. Losing a loved one `/en/life/losing-a-loved-one`

**Story:** When someone dies, their family may be owed a pension and other benefits. This page says, quietly, who can claim, what they receive and how to start, when they are ready.

**Questions, in order**
1. Who in the family can claim, and what? → §2.
2. How do we start, and who can help? → §3.
3. Next → moment cards.

**Calm rules**
- No 3D object.
- No numerals: no figure is set large, and no percentages appear.
- No gradient below the hero.
- No motion but the shared rise-in.
- No ink cards.

### Running order

| # | Section | Framer id, crop |
|---|---|---|
| 1 | `LifeHero`; photo `kinigi-misty-hills` stays | S68 |
| 2 | **Who can claim, and what:** six plain rows, the label at the left and the text at the right, hairlines between rows, no icons (detail below) | S76, `S76-spec-rows-1440.jpg`, `-390.jpg` |
| 3 | **Where to start:** lead "When you are ready. RSSB's free line, 4044, can help." Three numbered steps (detail below) | S70 |
| 4 | Moment cards | S30 |

**§2 rows**
- **A husband or wife:** a survivors' pension for life, unless they remarry.
- **Children:** a survivors' pension until adulthood, or to 25 while in school.
- **Dependent parents:** a survivors' pension when there is no husband, wife or child.
- **Heirs of an EjoHeza saver:** the saver's benefits, whether they died before or after 55. Some savers also had life insurance and funeral cover.
- **When work caused the death:** the work-injury scheme also pays the widow or widower, each child and each dependent parent.
- **If a mother dies on maternity leave:** RSSB pays the rest of her leave to the father or the child's guardian.

**§3 steps**
1. Get the certificates from Irembo: death, birth, marriage and succession certificates, and certificates of being alive. Bring proof of school for children aged 18 to 25.
2. Start a survivors' pension claim in Imisanzu, without signing in, or at a branch. Links to the service.
3. Claim EjoHeza benefits, or life insurance, on the EjoHeza portal. Links to the service.

### Key device

None, as the spec asks. The page's form is the device: a short list of who and what, then three steps.

### 3D objects and photos

- **3D:** none.
- **Photos:** `kinigi-misty-hills` stays. It has no people, it is calm, its alt is correct and it is sharp at 1920×1285.

### Facts

| Fact | Library |
|---|---|
| Spouse for life or until remarriage; children to adulthood or 18–25 in school; dependent parents if no spouse or child | schemes/pension.md:49–51 |
| Survivors' claim started in Imisanzu without signing in; or at a branch | schemes/pension.md:52; services/individuals.md:18 |
| Heirs receive EjoHeza benefits before or after 55 | schemes/ejoheza.md:35 |
| Life insurance and funeral cover | schemes/ejoheza.md:30 |
| EjoHeza portal claim flow for heirs and life insurance | services/individuals.md:30; digital/ejoheza.md:13 |
| Work-injury scheme pays widow or widower, children, dependent parents | schemes/occupational-hazards.md:30 |
| Mother dies during leave: RSSB pays the rest to the father or guardian | schemes/maternity-leave.md:22 |
| Documents (death certificate; marriage, birth, guardianship; proof of school 18–25; certificates of being alive) | schemes/pension.md:76–79 |
| "Succession certificates" and "from Irembo" | seed (life-moments.ts, losing-a-loved-one › steps.certificates) |
| 4044 free line | contact.md:6; digital/ussd.md:16 |

### What goes

- The three ink cards with display values ("For life", "Any age", "30%"), and the work-injury percentages.
- The tint steps canvas: it becomes S70.
- The good-to-know grid: "parents" becomes a row; "school" goes into step 1; "maternity" becomes a row.

---

## Build and proof, after approval

**Commits**
1. One shared-pieces commit: the life `story` union and route, `NumberedSteps`, `SpecRows`, `OutcomeCells`, `FadingCoverGrid` and the seven devices.
2. One commit per page (seven).

**Proof**
- Screenshots at 1440 and 390 to `/private/tmp/claude-501/s/427275932207/scratchpad/site-stories/A/<page>/`.
- Each device in its default, reduced-motion and no-JS states.
- Contrast measured: the S75 unlit words, stamps on ink, numerals at their faintest 5%.
- Every photo checked at full size and at 2x.

**Pixel check**
- `/services` uses the MomentNav cards and must stay identical at 1440, as must every page outside the batch.
- `LifeHero` and MomentNav are not changed.

---

## Open questions and assumptions

1. **Closing band.** I treat the homepage closing band as end-of-page furniture, as the help band is on every inner page, not as the page's dark band. The portals stage is the homepage's one dark band, and the white investment section keeps the two apart.
2. **Photo shared with the maternity page.** `pregnant-woman-with-friends` stays as the having-a-baby hero although it is also the maternity scheme's hero. The library has no other pregnancy photo sharp enough. RSSB's ultrasound photo is 960×768, which is soft at hero width.
3. **Nurse photo rights.** `rssb-nurse-thumbs-up` is RSSB's own photo but "looks like stock" (CREDITS.md). It needs the same rights check as the Mutuelle hero.
4. **The calm page's hero.** Losing a loved one keeps the shared stage hero with its purple glow from the top right. I read "no gradient" as applying below the hero. If the owner wants it stricter, this page's hero can drop the glow.
5. **MomentNav line.** The line in every life hero (six small nodes on a hairline) is shared navigation that existed before rollout F. I keep it; it is not the overview's journey path, which has 3D stops and a glowing drawn line.
6. **The statement's closing line.** S75 ends on the CEO's line "Ni mwe tubereyeho!" with the library's English, "We exist for you!". The Kinyarwanda is RSSB's own words, not a translation. If the owner would rather not quote the CEO without his name, the statement ends after paragraph 1.
7. **New English strings** (headings, the hidden H2, cell titles, device labels) are short UI copy built from the library's facts. On `/rw` they fall back to English.
8. **Employers and facilities on the homepage.** The homepage loses its audience doors. Employers reach their hub from the menu and the popular task "Declare and pay". If the owner wants a door back, the S41 grid can take a seventh and an eighth tint cell, without photos.
