# Rox — site structure (rox.com)

Studied 2026-12-02.

## Sitemap

```
Announcement bar: "Rox Raises Series B at 1.3B Valuation" → article
Top nav: Platform · Research · Pricing · Customers · Resources · Company · [Contact Sales] [Start now]

Homepage links into:
├── Featured agent capabilities: Outbound · Automations (agent workflows) · Custom Apps · Artifact Generation · Cross-sell/Upsell
├── Reports: Gartner Magic Quadrant (Visionary 2026) · IDC Major Player · Gartner Cool Vendor 2025
├── Research posts: "Living Evals", "The Autonomous Outbound Worker", "Agentic Retrieval"
└── 17 customer stories (/customers/mongodb, /customers/ramp, /customers/axon-911 …)

Footer
├── Explore:     Platform · Research · Manifesto
├── Resources:   Resource Hub · Demo Library (rox-academy) · Download for Mac · Blog · Events · Docs
├── Company:     Teams · Team · Careers · Contact
├── Get started: Login · Talk to sales
├── Security:    Trust Center · Status
├── Legal (+ browser extension terms)
└── Social: LinkedIn · X · YouTube
```

## Page types
| Type | Examples |
|---|---|
| Platform overview | `/platform` |
| Capability page | `/featured-agent-capabilities/outbound` |
| Research hub + post | `/research`, `/articles/the-outbound-reward-model` |
| Customer story | `/customers/mongodb` |
| Analyst report (gated download) | `/reports/gartner-magic-quadrant` |
| Demo library / academy | `/rox-academy` |
| Manifesto, Team, Careers, Security, Legal, Contact | `/company`, `/security` |

## Anatomies

**Homepage:** full-screen customer video + small centred serif H1 ("The Revenue Agent for the Global 2000") + 2 CTAs → logo grid → analyst badges → "Applied AI research, shipped into revenue growth" (research cards) → "Automate the entire revenue cycle" (capabilities as an expandable list beside a product screenshot) → "Everything you need to work smarter" → "Rox increases pipeline and grows revenue" (quote cards linking to stories) → "Get started today".

**Platform `/platform`:** "Automate the entire revenue cycle" → "The revenue cycle run by one agent working every account" → "Warehouse-native, pre-built agent. Ready to deploy" → Our customers → "How to win with Rox: Train your team" (academy) → proof → CTA. Paragraphs of 9–20 words.

**Capability page `/featured-agent-capabilities/outbound`:** H1 is just the name ("Outbound") + a 27-word definition → three benefit sections, each an H2 of 4–6 words + 12–18 words + a visual ("Find buyers who fit", "Make every message land", "Let your agent work toward the meeting") → "Put your Outbound Agent to work" CTA.

## Patterns
- The most restrained copy of the five: blocks of 10–20 words, H2s of 4–6 words.
- Every capability page follows one strict three-benefit template. Easy to repeat for many items.
- Third-party proof (analyst reports, investor posts) is a first-class content type.
- Separate "Research" and "Manifesto" give the company a point of view, not just features.
