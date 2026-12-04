# Framer — site structure (framer.com)

Studied 2026-12-02. The Notion brief links to framer.com/design/. Screenshots in this folder: `framer-menu-platform.jpg`, `framer-menu-solutions.jpg`, `framer-menu-resources.jpg`, `framer-feature-page-collaborate.jpg`.

## Sitemap

```
Top nav
├── Platform ▾  (mega-menu: 4 verb columns + an "Updates" card)
│   ├── Create:    AI · Agents · Design · Skills
│   ├── Build:     CMS · Hosting · Performance · Collaborate
│   ├── Grow:      SEO · AEO · Convert · Publish
│   ├── Automate:  Automations · Connectors · Slack Agent · MCP
│   └── [card] Updates → latest release ("Agents: Design Controls", with thumbnail)
├── Solutions ▾  (mega-menu: 4 audience columns)
│   ├── Creators:  Designers · Agencies
│   ├── Marketing: Marketers · Growth
│   ├── Code:      Builders · Engineers
│   └── Business:  Site Teams · Founders
├── Resources ▾
│   ├── Marketplace: Templates · Components · Plugins · Vectors
│   ├── Learn:       Academy · Articles · Stories · Blog
│   ├── Community:   Gallery · Experts · Help
│   └── [card] Community updates
├── Enterprise
├── Pricing
└── Log in · Sign up

Footer (≈110 links)
├── Product:     AI · Agents · MCP (NEW) · Automations (NEW) · Connectors (NEW) · Slack Agent (NEW) · Design · Collaborate · CMS ·
│                Hosting · Performance · Analytics · SEO · Skills (NEW) · Convert · Publish · Updates
├── Marketplace: Templates · Components · Vectors · Plugins · Gallery · Hire Experts
├── Business:    Switch (NEW) · Enterprise · Agencies · Startups · Pricing
├── Resources:   Academy · Desktop App · Developers · Affiliates · Experts (NEW) · Guides · Blog · Newsletter · Stories ·
│                Skills Index (NEW) · Students · Ambassadors · Help Articles · Meetups · Contact
├── Solutions:   Designers · Agencies · Marketers · Growth · Builders · Engineers · Site Teams · Founders ·
│                AI website builder · AI design agent · Pro sites · Landing pages · Portfolio maker · UI/UX design ·
│                Figma to HTML · No-code
├── Compare:     Webflow · Figma · Wix · Squarespace · WordPress · Readymag · Ceros · Unbounce · Lovable · Claude Code ·
│                ChatGPT · Codex · Contentful · Sanity · AEM · Replit · Astro · v0
├── Company:     About (NEW) · Careers · Security · Brand · Abuse · Legal · Trust
├── By Framer:   Merch · Keyboard · Stack Score · Free domains · CanvasBench · State of Sites · AEO scanner · Link Preview
└── Legal row:   language select (English / Japanese) · CCPA · "All services online" status · © Framer 2026
```

Notes:
- **The footer is the real sitemap.** The top nav shows about 40 items; the footer lists every page. It includes long-tail SEO pages (use-case solutions, Compare), and a "NEW" tag flags recent pages.
- **Mega-menus group by verb or need** (Create / Build / Grow / Automate), not by internal team. Each column has four items, and there are no descriptions in the menu itself. The one-line descriptions appear on the cross-link grid at the bottom of every feature page.
- Each menu has a single "latest" card (Updates / Community updates). Navigation doubles as a sign that the product is alive.

## Page types

| Type | Examples | Role |
|---|---|---|
| Homepage | `/` | The whole platform in one scroll |
| Feature page | `/cms/`, `/hosting/`, `/seo/`, `/collaborate/`, `/design/` | One capability, explained in context |
| Solution / audience page | `/solutions/marketers/`, `/solutions/agencies/` | The platform re-told for one audience |
| Use-case / SEO solution | `/solutions/landing-pages/`, `/solutions/portfolio-website/` | One job to be done |
| Compare / switch | `/compare/…`, `/switch/` | Why switch from X |
| Customer stories hub + story | `/stories/`, `/stories/zapier/` | Proof |
| Updates (changelog) | `/updates` | A dated feed of what's new |
| Academy (courses) | `/academy/` | Video lessons by topic (109 lessons) |
| Help centre | `/help/` | Searchable articles in 16 topic groups |
| Marketplace | `/marketplace/templates/` | Browsable, filterable catalogue |
| Gallery | `/community/gallery/` | Showcase of sites built on Framer |
| Enterprise | `/enterprise/` | Trust, scale, contact form |
| Pricing | `/pricing` | Plans + FAQ |
| About | `/about/` | Story, facts, milestones |
| Careers, Security, Trust, Brand, Legal | `/careers/`, `/security/`, `/brand` | Institutional |
| Blog, Newsletter, Guides | `/blog/`, `/guides` | Editorial |

## Page anatomies

### Homepage `/`
1. Hero: one-sentence H1 ("Framer is the pro website builder with a world-class design agent") + 1-line sub + 1 CTA + "New: Agents: Design Controls" link.
2. Big live product demo (video of the canvas).
3. Logo strip.
4. "How it works" in 3 steps: Start with the agent → Refine on the canvas → Publish (each ~20 words).
5. Capability blocks, one after another, each with H + ~25 words + live UI mock + CTA: Design with an agent, Run your CMS with an agent, Code with an agent, Connect your AI with MCP.
6. "Not just vibes, a full platform": a bento grid of the platform's features, each tile a tiny live UI (Performance, CMS, SEO, Collaboration, Localization, Hosting, Analytics, A/B testing).
7. "Shipped with Framer": showcase of sites.
8. "Trusted by teams shipping big sites": story cards → /stories.
9. "Explore the marketplace": embedded catalogue with category filters.
10. Closing CTA + footer.

### Feature page — CMS `/cms/`
1. Hero: H1 in two lines ("Create, manage, and publish dynamic sites with AI agents") + 2 CTAs (Get started / Download app).
2. Full-width live product UI (the CMS table with the agent panel).
3. Logo strip.
4. Section H2 ("Create, update and import your content. Manually or with a prompt.").
5. Feature rows: H3 + 22–27 words + an animated UI demo for each. They read as a workflow: Create a collection in seconds → Populate collections with real content → A fully designed detail page, wired to your content → Turn spreadsheets into dynamic website pages → Bulk edits, rewrites, and migrations.
6. A small-feature grid of four: Edit content anywhere · Visual content editor · Automatic SEO · Drafts & publishing.
7. Showcase: "Websites with Best Interactive Design".
8. **Cross-link grid "Everything your site needs, built into Framer"**: every other feature as a card with a 6–8 word line, e.g. "Hosting — Deploy fast sites on global infrastructure."
9. Footer.

### Feature page — Hosting `/hosting/`
Hero ("Pro hosting infrastructure for fast, secure global sites", CTAs Talk to our team / Start for free) → a live status UI ("Warm pools READY") → a grid of 12 tiny feature tiles (Volumetric shielding, Automated SSL, Enterprise compliance, Modern encryption, Password protection, Smart rate limiting, Multi site rewrites, Capture groups, Smart redirects, Custom headers, Unified sitemaps, Canonical URLs) → cross-link grid → **FAQ** (6 Qs: Is SSL free?, When do I need Advanced hosting?, …).

### Feature page — SEO `/seo/`
Hero H1 ("Built-in SEO tools with AI assistance") → live Page Settings UI → 9 feature tiles (Audit SEO with agents, Generate metadata, Find internal link opportunities, Semantic markup, Redirects, Structured data, Performance, Integrations, Well-known files) → a sub-story section "Scan your site for AI visibility" with 3 argument blocks (AI answers are replacing search clicks / Structure and trust signals matter / Most sites miss AI signals) and a free tool (AEO scanner) → cross-link grid.

### Feature page — Collaborate `/collaborate/`
Hero ("Collaborative workflows for fast-moving teams") + "Used by teams at:" logos inline → large live canvas with comments → "Design in parallel." → 4 rows: Edit content anywhere · Give everyone the right level of access · Leave feedback directly on the canvas · Test changes before they go live → cross-link grid.

### Feature page — Design `/design/` (the page in the Notion brief)
Hero ("Design websites with AI, then refine every detail") → "A freeform canvas, powered by agents" with live canvas → 9 rows/tiles: The agent iterates & ideates with you · Make any design responsive · Turn references into editable web designs · Complex interactions, done in seconds · Sites, icons, social assets… · Flexible layouts · Design together, ship together · Reusable, interactive components · Desktop app → cross-link grid. Paragraphs run 20–31 words.

**How a Framer feature is explained in context:** a plain-verb H3 ("Create a collection in seconds"), one 20–30 word sentence that names the outcome and the action, and beside it a **real, live UI fragment** that shows the action happening, not an illustration. Proof (logos, stories) sits between blocks, not in them.

### Solution page — Marketers `/solutions/marketers/`
1. Hero: outcome H1 ("Build and run campaign sites with Framer Agents") + CTA.
2. Testimonial with person, role and company (Legora's Head of Design) plus a metric ("Shipping their partner campaigns 80% faster").
3. "What you'll build": six use cases for this audience (Campaigns and launches · Lead generation · Content hub · Event and conference page · Reports · Merch stores).
4. The relevant platform features (Performance · CMS · SEO · Collaboration · Localization · Hosting · Security · Analytics · A/B Testing).
5. "Built for everyone who ships websites": cross-links to the other audience pages.

### Solution page — Agencies `/solutions/agencies/`
Same template: hero ("Deliver client sites faster with agents, without sacrificing craft") → quote + metric ("Reached over 150k visitors with one launch") → six agency use cases (Interactive experiences, Campaigns, Agency portfolio, Client websites, Ongoing client work, Redesigns) → the same feature list → audience cross-links.

**Pattern:** one template, re-told for each audience. Only the hero, quote, metric and use cases change; the feature list is shared.

### Customer stories `/stories/` and a story `/stories/zapier/`
- Hub: H1 ("Stories from teams building standout sites") → featured quote with three metrics ("Launched the whole site with 0 developers", "Marketing team owns 90% of site changes", "3x faster") → "How teams win with Framer" → "From startups to enterprises" grid of 20+ story cards.
- Story: breadcrumb (Stories / Zapier) → outcome H1 ("How Zapier brings a new world to life for ZapConnect every year") → a one-sentence result with numbers ("12k+ attendees… lifted registrations 7%") → facts panel (Visit site · Software · 500–1000 · 2012) → 3–4 narrative chapters with short H3s ("A collaborator, not a one-off hire") of 30–70 words each → pull quotes → "Explore more stories".

### Updates `/updates`
A reverse-chronological feed. Each entry has an H2 title ("Agents: Design Controls"), "Published 2 days ago", 50–70 words, and media. Linked from the Platform menu card.

### Academy `/academy/`
H1 + one-line purpose → topic tabs (Basics, Agents, CMS, Publishing, Animations, Layout, Content, SEO & AEO, Design Systems) → search ("Search all 109 lessons") → featured video lesson with duration → "More basics to get started" → Topics.

### Help `/help/`
"Find answers to your questions" + search → 16 topic cards, each with a one-line scope and an article count (e.g. "Account — Plans, billing, and access — 32 articles").

### About `/about/`
1. Hero statement of what Framer is.
2. Key facts row (2014 Founded · $2B Valuation · $100M Series D).
3. Founding story in short chapters (45–50 words each).
4. Milestone sections: rebuilt the product → Putting AI to work → Backed by investors.
5. Trusted-by story cards.
6. "Explore Framer for your role or team": audience cross-links, each with one line.

### Enterprise `/enterprise/`
Hero ("Framer Enterprise for flagship websites") with 2 short value props + an inline contact form → value blocks (AI for every team, Priority partnership, Enterprise-grade security) → the same security tiles as Hosting → Scale, Support.

### Pricing `/pricing`
"Start free, then scale your site" → 4 plans → FAQ (11 Qs).

## Patterns
- **Hub → detail everywhere.** Platform → feature pages; Solutions → audience pages; Stories hub → story; Help → topic → article; Academy → topic → lesson; Marketplace → category → item.
- **Cross-linking is systematic.** Every feature page ends with the same "Everything your site needs" grid. Every audience page ends with "Built for everyone who ships websites". Every story ends with "Explore more stories". About ends with audience links. You never hit a dead end.
- **Copy length:** H1 of 6–12 words; feature blocks of 20–30 words; tile descriptions of 6–8 words; stories run longer (30–70 word paragraphs); updates 50–70 words.
- **Show, don't describe:** every claim sits next to live product UI.
- **Proof is interleaved:** logo strips under heroes, quote + metric on audience pages, story cards on the homepage and About.
- **Freshness signals:** "NEW" tags in the footer, Updates cards in menus, "Published 2 days ago".
- **FAQ at the bottom** of technical pages (Hosting, Pricing).
