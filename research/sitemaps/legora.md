# Legora — site structure (legora.com)

Studied 2026-12-02.

## Sitemap

```
Announcement bar: "Live webinar Dec 8-9 | See Fact Intelligence in action — Register"
Top nav (wordmark centred, links split left/right)
├── Product ▾
│   ├── Legora aOS · Word Add-in · Outlook Add-in · Editor · Mobile app · Lists
│   ├── Tabular Review · Workflows · Legal Research · Monitors · Agent
│   └── New products: Fact Intelligence · Skills · Intake · Integrations
├── Solutions ▾
│   ├── Areas: M&A · Litigation · Banking · Tax · Insurance · Private equity
│   └── Teams: Law firms · In-house · In-house SMB · Mid-sized firms · Public sector
├── Security
├── Customers
├── Company ▾  Careers · Blog · Engineering · Press (newsroom) · About · Contact
├── Resources (right) · Log in · Book a demo (green button)

Homepage platform diagram (also links): Large Language Models · Agentic Harness · Data & Integrations ·
Context & Knowledge · Legal Capabilities · Products & Interfaces · Security & Governance → "Explore the Legora aOS"

Footer
├── Product list (as above)
├── Solutions list (as above)
├── Company: Careers · Blog · Engineering · Press · About · Contact
├── Compliance badges: GDPR · AICPA SOC · ISO 27001 · ISO 42001 · Trust Center
├── Legora BAR (monthly report): Introducing Legora BAR · November 2026 · October 2026 · September 2026
├── Legal: Terms of use · Privacy Policy · Cookie Policy · Security Policy
└── Social: X · LinkedIn · Instagram · YouTube
```

## Page types
| Type | Examples |
|---|---|
| Platform overview | `/product/aos` |
| Product / feature page | `/product/tabular-review`, `/product/agent`, `/product/monitors` |
| Solution by practice area | `/solutions/tax`, `/solutions/litigation` |
| Solution by team / audience | `/solutions/public-sector`, `/solutions/in-house` |
| Customers hub | `/customers` |
| Research / report | `/roi-in-house`, `/bar/nov26` (monthly series) |
| Security / trust | `/security` |
| Events / webinars | `/webinars/fact-intelligence` |
| Company: About, Careers, Press, Blog, Engineering, Contact | `/about`, `/newsroom` |
| Book a demo (conversion) | `/book-a-demo` |

## Anatomies

**Homepage:** video hero, "Legal work, without limits." + a one-line sub + Book a demo → logo strip "Trusted by" → "Introducing the Legora aOS" (platform diagram in seven layers, each clickable) → "Our latest innovations" (new products) → "Every team. Every practice." (solutions carousel with large architecture photos) → a research report teaser ("Measuring the impact of AI on in-house teams") → "Our Vision" (CEO portrait, signature, essay) → dark security band "Compliant with the most rigorous security and safety standards" → live-demo CTA → footer.

**Solution page — Public sector `/solutions/public-sector`:** eyebrow "PUBLIC SECTOR /" → H1 "Less admin, better public service" + one line ("Reduce administrative burden and increase service capacity.") + CTA → "USE CASES" intro (~30 words) → use-case rows, each a punchy three-verb headline ("Extract facts. Assess eligibility. Draft decisions faster.") + 30–40 words → "You maintain control over your data at all times." (security) → FAQ → "Ready to put time back where it belongs?" CTA.

**Product page — Tabular Review `/product/tabular-review`:** H1 metaphor ("Turn document chaos into insights.") + one-sentence definition ("An AI-powered spreadsheet that extracts key insights from thousands of documents, each one cited to its source.") → Trusted by → eyebrow "AUTOMATE THE BUSYWORK, ACCELERATE THE BREAKTHROUGHS" + who it's for → 3–4 capability blocks (Review at scale · Cite accurately · Chat with the Assistant), each ~15–20 words → "Getting started is fast" → "Build your Tabular Review" → "Collaborate on reviews as they happen" → "Shift from documents to decisions" → "Ready to review at scale?".

**Customers `/customers`:** H1 "Enabling exceptional lawyers to do their best work." → big numbers (3,000+ teams · 80+ markets · 150K lawyers) → video stories with a quote, a person, and metrics (e.g. 25%, 30% improvement).

## Patterns
- Two ways into Solutions: **by area** (what the work is) and **by team** (who you are), side by side in one menu.
- A "New products" sub-group inside the Product menu.
- A recurring, dated research series (Legora BAR, monthly) gives a reason to return. A good model for RSSB statistics and reports.
- Calm, institutional tone; CEO vision with signature; the security band as a trust block.
- Copy: H1 of 4–7 words; capability blocks of 15–40 words; a FAQ on every solution page.
