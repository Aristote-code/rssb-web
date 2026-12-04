# Ishema: employer platform (ishema.rssb.rw)

> Status: merged 2026-12-02. Candidate "portal/product page" and flagship "Made in Rwanda" story. See [OPEN-QUESTIONS.md](../../OPEN-QUESTIONS.md).

## Summary
Ishema is the one platform where Rwandan employers declare and pay PAYE and every RSSB contribution together. You upload your payroll once, and Ishema works out what's due for each scheme and issues one invoice. Filing takes minutes, with "zero paper, zero trip". RSSB's own Digital Factory built it with RRA. Its name means pride, or dignity.

## Facts

### What it is
- Page title: "Ishema | Simplify Your RSSB Contributions and PAYE Tax Filings". Hero: "Upload your payroll once and file your monthly declarations in just a few clicks." ([Ishema](../../raw/portals/ishema__locale-en.md))
- A **joint RSSB and RRA platform** for payroll taxes (PAYE) and social security declarations. Built in-house by RSSB's **Digital Factory**, "Made in Rwanda" ([press](../../raw/press/ktp-2025-05-ishema-built-in-rwanda.md)).
- Internal name: Next Generation Contribution Engine. Vision: "to revolutionise social security contributions in Rwanda, making them more efficient, transparent, and accessible" ([Notion](../../raw/notion/ishema-product.md)).
- Available in Kinyarwanda, English and French ([press](../../raw/press/nt-2025-05-ishema-launch.md)).

### Features
- Store one payroll list instead of uploading monthly; file every scheme in one click, with an auto-generated invoice.
- Automatic calculation of each contribution.
- Pay through banks, internet banking or mobile money, with real-time confirmation.
- Contribution history and compliance status.
- Clearance certificates.
- RSSB numbers for new employees, with national IDs mapped to the right number.
- Maternity claims (since 10 Jan 2025) and occupational-hazard declarations and reimbursements.
- Live notices: pension rises to 14% from Jan 2027; pension and OH declared separately from Nov 2026.

Sources: [Ishema](../../raw/portals/ishema__locale-en.md), [routes](../../raw/portals/ishema__bundle-strings.md).

### Integrations
- **Government:** RRA (PAYE), MIFOTRA's IPPIS (public payroll), MINECOFIN's IFMIS (public payment approvals), BNR (disbursement), NIDA (identity).
- **Payments:** commercial banks, MTN MoMo and Airtel Money.

Source: [Notion](../../raw/notion/ishema-product.md).

### Before Ishema (the problem)
Contributions went through RRA eTax ([Notion](../../raw/notion/ishema-product.md)). That caused:
- mismatches between amounts declared and paid
- a separate filing for each scheme
- employers calculating deductions by hand
- employer accounts created manually
- public payments arriving without a declaration number
- heavy audits and paper reminder letters

The Auditor General found that 1,956 to 5,849 more employers declared PAYE each year than declared pension (2019–24). Ishema closes that gap ([press](../../raw/press/nt-2026-arrears-recovery.md)).

### Timeline
- **Jul 2021:** development starts.
- **Nov 2021:** PAYE moves into the new engine ([Notion](../../raw/notion/ishema-product.md)).
- **10 Jan 2025:** maternity claims go online ([press](../../raw/press/nt-maternity-digitised.md)).
- **22 May 2025: official launch**, "Zero paper, zero trip" ([press](../../raw/press/nt-2025-05-ishema-launch.md)).
- **Dec 2025:** 21,846 employers, with full migration targeted for Feb 2026 ([press](../../raw/press/nt-2026-arrears-recovery.md)).
- **Planned:** SMS or email alerts telling employees their employer has declared; APIs for private HR systems (Q-78).

### Figures
| Figure | Value | As at | Confidence | Source |
|---|---|---|---|---|
| Employers on Ishema | 21,846 | Dec 2025 | Press | [press](../../raw/press/nt-2026-arrears-recovery.md) |
| Employers migrated at launch | 11,000+ | May 2025 | Press | [press](../../raw/press/nt-2025-05-ishema-launch.md) |
| Collected through Ishema | Rwf 865bn | May 2025 | Press | idem |
| Manual steps | 23 → 2 | 2025 | Press | idem |
| Time saved per payroll file | ~90 minutes a month | 2025 | Press | idem |
| Maternity reimbursement time | up to 63 days → under 30 | 2025 | Press | idem |
| "16,000+" (rw meta) and "28,000+" (brochure) | — | undated | Superseded or unverified (K-20, Q-71) | [Ishema](../../raw/portals/ishema__bundle-strings.md), [Notion](../../raw/notion/brochure-ishema.md) |

### Beyond Rwanda
A draft brochure presents Ishema as "global-ready" for other countries' social security bodies, with taglines "One Platform. Total Compliance." and "Simplify. Streamline. Sustain." ([Notion](../../raw/notion/brochure-ishema.md)). These are drafts; confirm with Digital before publishing.

## Kinyarwanda [rw]
- Meta description [rw]: "ISHEMA ni urubuga rwa RSSB … rukoreshwa n'abakoresha bo mu Rwanda" ([Ishema](../../raw/portals/ishema__bundle-strings.md)). Update the employer count.
- The full rw interface is in [locale-rw](../../raw/portals/ishema__locale-rw.md).

## Proof
- **Story S-07:** the first employer to file, "It takes just five minutes … in Kinyarwanda, English and French." ([press](../../raw/press/nt-2025-05-ishema-launch.md))
- **Videos** ([YouTube](../../raw/social/youtube.md)):
  - "Uko ukora declaration ku rubuga ISHEMA" (~29,900 views)
  - "Ibisabwa ku gukoresha urubuga Ishema bwa mbere" (~25,400)
  - "Introducing Ishema" (English, ~2,500)

## Related
[Services for employers](../services/employers.md) · [Pension](../schemes/pension.md) · [Maternity](../schemes/maternity-leave.md)

## Open questions
Q-71 (current employer count and migration), Q-77 (deadline), Q-78 (employee alerts and APIs).
