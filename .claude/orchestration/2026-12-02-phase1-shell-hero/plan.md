# Phase 1 — repo, shell and homepage hero

## Goal

A standalone Next.js site at `~/Documents/rssb-web` for the new public rssb.rw. It is built on the RSSB design system (beside it at `~/Documents/rb-design-system`), and its content comes from a Sanity CMS. Phase 1 is done when the repo builds cleanly and serves `/en` and `/rw`. Each shows the site shell (top bar, main nav with menus, mobile menu, footer) and the homepage hero in the agreed direction. The hero is the first section we review before building the rest. A test pictogram rendered in Blender is reviewed alongside it.

**Direction ("calm institution, warm pictograms", pushed darker and bolder):**
- Mostly dark: the nav, hero and footer sit in the design system's dark theme (`data-theme="dark"` on the section) over the deep indigo gradient token `gradient.tokens.7` (#2a1d8f → #110b3c). Body sections alternate later.
- Headlines use a refined serif. Everything else uses DM Sans.
- One accent colour, strong contrast, short headlines, chips, hairline rules, a column about 1200px wide, generous space.
- No video heroes, letter-by-letter animation, logo walls or AI-hype tone.
- Inspiration screenshots: `~/Documents/rssb-web-research/inspiration/` (Legora for calm structure, Mistral and Framer for dark boldness, Wabi and Mistral for chips).

## Assumptions (for the user to confirm)
- Serif: **Newsreader** (Google Fonts, variable weight, optical sizes, latin-ext), used only for display and headline styles on the public site. It is a public-site addition, not a design system change.
- CMS: **Sanity**, with the Studio embedded at `/studio`. Until a Sanity project exists (it needs the user's own sign-in), the site reads typed seed content from the repo with the same shape as the CMS.
- Languages: English at `/en`, Kinyarwanda at `/rw`. Kinyarwanda copy is taken from the current rssb.rw/rw pages where it exists. Any string still missing falls back to English and is listed in `TRANSLATION.md`; machine translations are never invented.
- Hosting: Vercel, configured later. Phase 1 only needs `next build` to pass.

## Tasks

### T1 — Scaffold repo, design system setup, CMS and languages
**Spec**
- `~/Documents/rssb-web`: `git init`. Next.js (App Router, TypeScript, React 19), Tailwind CSS 3.4, Node 22+.
- Design system setup exactly as `~/Documents/rb-design-system/AGENTS.md`, "Set up a product": `npm install --save-dev ../rb-design-system/checker`, `npx rssb init`, `tokens.css` imported before Tailwind, the RSSB preset as the only preset, `@/` path alias, `lib/cn.ts`. Copy each component with `npx rssb add <id>` when it is first needed. Never hand-copy a component, and never edit one.
- Fonts with `next/font/google`: DM Sans 400/500/700 → `--font-dm-sans`; Newsreader (variable, with `opsz`) → `--font-serif`. Add a `font-serif` family to `tailwind.config.ts` via `theme.extend` (the only extension allowed). Display and heading sizes still come from the preset classes (`text-display-1`, `text-heading-1`, …).
- Languages: `app/[lang]/…` with `en` and `rw`; `/` redirects to `/en`. Set `<html lang>` per route. Keep a small typed dictionary for interface strings.
- Sanity: `next-sanity` with an embedded Studio at `/studio`. Schemas: `siteSettings` (top-bar text, toll-free number, nav groups with links, footer columns, social links, address) and `homepage` (hero eyebrow, headline, sub-headline, search placeholder, popular tasks: label + href + icon name). Text fields hold both languages (`{ en, rw }`).
- `lib/content.ts`: one typed fetch layer. When `NEXT_PUBLIC_SANITY_PROJECT_ID` is unset, it returns `content/seed/*.ts`, typed with the same shape as the schemas. `.env.example` lists the variables.
- Seed content is real RSSB content, not lorem ipsum:
  - Nav groups: About RSSB (Mission & vision, Leadership, Investment, Careers), Our schemes (Pension, EjoHeza, Medical (RAMA), Maternity leave, CBHI (Mutuelle), Occupational hazards), Services for individuals, Services for employers, Services for health facilities, News.
  - Portals: Imisanzu imisanzu.rssb.rw, Ishema ishema.rssb.rw, Kwivuza kwivuza.rssb.rw, EjoHeza ejoheza.rssb.rw.
  - Toll-free 4044. HQ in Kiyovu, Kigali.
  - Take the text from https://rssb.rw and https://rssb.rw/rw, and fix typos such as "Benfits".
- `README.md`: how to run, and how to connect Sanity (create the project and set the env vars). `AGENTS.md` comes from `rssb init`.

**Out of scope:** any page content beyond an empty homepage, any visual design, deploying, and creating a Sanity account or project.

**Acceptance criteria**
1. `npm run build` and `npx tsc --noEmit` pass with no errors or warnings from our code.
2. `/` → `/en`; `/en` and `/rw` render with the correct `<html lang>`; `/studio` loads the Studio shell (a "configure project ID" state is fine).
3. `lib/content.ts` returns the seed when no project ID is set; types are shared between schemas, seed and pages.
4. The `rssb init` files are present and unmodified; the preset is the only preset; the serif is wired as `font-serif`.
5. There are no hard-coded colours or px values anywhere: `npm run lint:usage` (run from `../rb-design-system/docs` against this repo's `app/**` and `components/**`) passes.
6. A git commit exists on `main` and `.env*` files are not committed.

**Depends on:** none.

### T2 — Site shell and homepage hero
**Spec**
- **Top bar** (dark, thin): Rwanda flag (`Flag`) + "An official website of the Government of Rwanda", toll-free 4044 as a `tel:` link, and `LanguageSwitcher` (EN/RW).
- **Main nav** (dark, over the hero):
  - RSSB logo + wordmark.
  - Groups: Schemes, Services, About, News. Each group opens a menu of plain text links in columns, no images. Mega-menu grouping for Services: Individuals, Employers, Health facilities.
  - Right side: Search button (opens a search field; no results logic yet) and "Sign in" (a menu listing the four portals, each with a one-line description of who it is for).
  - Sticky. Becomes a solid dark surface after scrolling past the hero.
  - Below 1024px: a full-screen menu drawer with accordions.
  - The logo must be the real RSSB logo. Use the design system's asset if present; if no RSSB logo asset exists, stop and report rather than drawing one.
- **Hero** (dark, `gradient.tokens.7`):
  - Small eyebrow chip.
  - Serif headline at `display-1` (desktop) / `display-2` (below 768), light weight, tight tracking, at most two lines. Seed headline: "Protection for every stage of life".
  - One-line sub-headline (DM Sans).
  - A large task search field ("What do you need to do today?") with a submit Button.
  - A row of popular-task chips, each with an RSSB `Icon`: Check my contributions, Get an RSSB number, Pay Mutuelle, Apply for a pension, Declare and pay.
  - Leave a right-hand slot on desktop for the scheme pictogram (rendered in Blender separately). Until that is approved, the slot shows a quiet decorative composition of hairline rings built from tokens, aria-hidden. Never a stock photo.
  - Generous vertical space. The hero must fit above the fold at 1440×900 together with the nav.
- **Footer** (dark):
  - Link columns: Schemes, Services, About, Help.
  - 4044, HQ address and branches link, social links (Icon + label for screen readers).
  - A very large "RSSB" wordmark set in the serif, low-contrast.
  - A thin band in the Rwanda flag colours at the very bottom. Only if the design system has those colours as tokens; otherwise report the gap and leave the band out.
  - Legal line with privacy and terms links.
- All content comes from `lib/content.ts`; there is no copy in components. Use design system components (`npx rssb add`): Button, Icon, Input/SearchField, LanguageSwitcher, Flag, Accordion, Drawer, DropdownMenu or Popover, Tag/Badge for chips, Link, SkipLink. Use a pattern only if the component exists, and follow its spec.
- Add a skip link, landmarks (`header`, `nav`, `main`, `footer`), one `h1`, visible focus, and `prefers-reduced-motion` respected (motion limited to subtle fades and the nav background change).

**Out of scope:** homepage sections below the hero, search results, any portal sign-in logic, and new design system components (where one is missing, leave an `RSSB-GAP` marker and report it).

**Acceptance criteria**
1. Renders at 390, 768, 1024, 1440 widths with no horizontal scroll and no overlap; the hero fits above the fold at 1440×900.
2. All states: nav links hover/focus-visible/active; menus open by click and keyboard (Enter/Space/Escape, arrow keys where the component supports them); the mobile drawer traps focus and closes on Escape; search field focus/filled; chips hover/focus-visible.
3. Contrast of every text pair on the dark gradient meets WCAG AA (body 4.5:1, large 3:1). Report the measured values.
4. `lint:usage` and `rssb check` pass on all new files. No hard-coded colours, px, or arbitrary values; icons only via `Icon`.
5. `/rw` shows Kinyarwanda strings where they exist, with the rest listed in `TRANSLATION.md`.
6. No console errors or hydration warnings; Lighthouse accessibility ≥ 95 on `/en`.
7. Committed.

**Depends on:** T1.

### T3 — Blender test pictogram (one object)
**Spec**
- One pictogram, the **pension hourglass**, in the style of `~/Documents/rssb-web-research/inspiration/x-pictogram.png`: folded frosted-glass panels plus a strong RSSB indigo (primary from tokens: #4023ff / #2c1e9f), soft studio light, no faces.
- Transparent background, so it sits on the dark hero. Export a 1200×1200 PNG and a compressed AVIF (target under 60 KB), plus a 2D flat SVG version for chip sizes (made from the render's silhouette, design-system colours).
- Save the `.blend` and outputs to `~/Documents/rssb-web-research/pictograms/pension/`.
- Follow the memory notes: measure transforms, never assume; glass renders are slow, so keep samples low for drafts and render the final once.

**Out of scope:** the other pictograms, and placing it in the site.

**Acceptance criteria:** the files exist; the render reads as an hourglass at 64px and 400px; the glass is clean (no fireflies or black artefacts); the composition matches the reference's lighting and material.

**Depends on:** none (but it runs after T2 because only one agent runs at a time on this Mac).

## Waves
1. T1
2. T2
3. T3

Each wave is followed by a checker pass and a boss review. The user reviews the hero and the pictogram before phase 2 (the remaining homepage sections and the other pictograms).

## Review log
