# Kwivuza (IHBS): health facility platform (kwivuza.rssb.rw)

> Status: merged 2026-12-02. Candidate "portal/product page". See [OPEN-QUESTIONS.md](../../OPEN-QUESTIONS.md).

## Summary
Kwivuza is the Intelligent Health Benefits System (IHBS). Every facility treating Mutuelle or RAMA patients uses it to check eligibility, record care, prescribe and invoice RSSB, with no paper. As a result, facilities are paid in weeks instead of months, fraud is harder, and Rwanda has data on the care it pays for.

## Facts

### What it is
- **IHBS = Intelligent Health Benefits System.** Some Notion drafts say "Integrated"; that is wrong (K-05, C-41). Sources: [press 2023](../../raw/press/nt-2023-04-kwivuza-launch.md), [press 2026](../../raw/press/nt-2026-03-kasha-partnership.md).
- "RSSB's only platform for Mutuelle and RAMA medical service providers" ([Kwivuza](../../raw/portals/kwivuza__locale-en.md)).
- Interface in Kinyarwanda (the default) and English. "Proudly designed by RSSB" ([Kwivuza](../../raw/portals/kwivuza__bundle-strings.md)).

### Who uses it, and for what
- **Cashier:** patient visits, vouchers, discharge.
- **Doctor:** ePrescriptions.
- **Pharmacist:** dispensing (two pharmacies can't dispense the same product), early refills, medical-advisor approvals.
- **Accountant:** month-end invoices, delivery notes.
- **Admin:** practitioners.
- **Others:** eligibility by national ID or RSSB number; capitation vouchers; external partner consultations.

Sources: [Notion](../../raw/notion/chatbot-kwivuza.md), [Kwivuza](../../raw/portals/kwivuza__locale-en.md).

### Timeline
- **1 Apr 2023: live**, after a 3-month pilot in 30 health posts and centres, starting with Mutuelle. Hospitals, private clinics and pharmacies were to follow by Aug 2023. Payments to facilities were promised in **15 days instead of 80** ([press](../../raw/press/nt-2023-04-kwivuza-launch.md)).
- **Oct 2025:** ePrescription for RAMA ([press](../../raw/press/nt-2026-03-kasha-partnership.md)).
- **11 Mar 2026:** home delivery of medicines with KASHA ([press](../../raw/press/nt-2026-03-kasha-partnership.md)).

### Before Kwivuza
- About **1,979 sheets of paper a month per health centre** and **486 per health post**.
- About 1,149 monthly trips from health centres to districts to HQ to deliver vouchers.
- Source: [Notion estimate](../../raw/notion/ecofriendly-calculation.md). It's an internal estimate, so use it only as illustration. The CO₂ formula is not usable (C-05).

### Figures
| Figure | Value | As at | Confidence | Source |
|---|---|---|---|---|
| Facility reimbursement time | 23 days | FY2024/25 | Press | [press](../../raw/documents/press-fy2024-25-results.md) |
| Facilities onboarded | "over 1,026" (target) | 2023 | Unverified (K-34, Q-72) | search result (2023) |

### Research and recognition
- Kwivuza claims data underpins a capitation payment model, in a 2025 paper co-authored with RSSB ([arXiv](../../raw/press/arxiv-2025-ihbs-capitation.md)).
- RSSB presented "from reactive payer to strategic purchaser" at the Africa Healthtech Summit 2026 ([LinkedIn](../../raw/social/linkedin-x-facebook-instagram.md)).
- A draft brochure pitches Kwivuza to other countries. Its "[Health Organization Name]" claims are template text: do not publish them (C-08) ([Notion](../../raw/notion/brochure-kwivuza.md)).

## Kinyarwanda [rw]
The full rw interface is in [locale-rw](../../raw/portals/kwivuza__locale-rw.md). The name "Kwivuza" means "to get treatment".

## Proof
- **Launch coverage:** [New Times](../../raw/press/nt-2023-04-kwivuza-launch.md), [WeAreTech](../../raw/press/wearetech-2023-kwivuza.md).
- **KASHA partnership:** [press](../../raw/press/nt-2026-03-kasha-partnership.md).

## Related
[Health facilities](../services/health-facilities.md) · [Medical (RAMA)](../schemes/medical-rama.md) · [CBHI](../schemes/cbhi-mutuelle.md)

## Open questions
Q-72 (facility count, claims volume, current payment time), Q-75 (help centre).
