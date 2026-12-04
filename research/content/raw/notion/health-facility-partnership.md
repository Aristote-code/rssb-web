---
title: "Health facility partnership — CBHI Partnership Application, RAMA Partnership Application, PRD Partnership Module (1)"
urls:
  - https://app.notion.com/p/rssb-digital/CBHI-Partnership-Application-2a224abe2ad8809e861cf199e8f0d56d
  - https://app.notion.com/p/rssb-digital/RAMA-Partnership-Application-31724abe2ad880cf88d2cda42ed47dd2
  - https://app.notion.com/p/rssb-digital/Product-Requirements-Document-PRD-Partnership-Module-1-35224abe2ad88047bf50d3de4ea9ca7b
parent: Design › Directory
last_edited: RAMA page "Edited Mar 2" (2026); PRD (1) "Edited Apr 30" (2026)
read: 2026-12-02 (RAMA page: modules 1–4.4; PRD (1): sections 1–7; the older "PRD – Partnership Module" duplicate was not opened)
language: en
note: How a health facility (clinic, pharmacy, health centre/post) becomes an RSSB partner (accredited provider) for CBHI and RAMA. Internal process docs; the public site needs the facility-facing steps, documents and timeline. Visitor Mgt System holds only a "UX Audit" subpage (internal tool) — not read.
---

# Becoming an RSSB partner health facility

## CBHI partnership application (process notes)
Touch points: operator (health facility); district officer (CBHI); RSSB HQ (CBHI department); CBHI officer; Legal department; DCEO.

Old process: operator applies → sends to HQ → HQ verifies documents → back to CBHI district officer → officer verifies with RSSB branch → back to HQ → DocuSign.

New flow:
1. A designated person fills out the form.
2. District officer reviews the application.
3. HQ reviews the documents.
4. A letter goes to the CBO to invite the facility to sign the contract.
5. CBO invites the facility (template letter).
6. The facility comes to sign the contract and provides additional documents.
7. Head of department signs → Legal signs → CBO signs → DCEO gives the final signature.

Add-ons: email notifications to applicant, facility and branch manager; joint email group for RSSB staff; application tracker; rejection reason + comment per document; level-3 legal review and DocuSign for EXCO (DCEO).

## RAMA partnership application (clinic / pharmacy) — meeting minutes, 2026
- Onboarding unchanged; the operator submits the application.
- Address down to **province, district, sector, cell, village**.
- RAMA team to provide the list of required forms, templates and compliance checklist.
- Contacts required: **managing director**; **responsible pharmacist** (with professional licence number); **clinical service lead (clinic doctor)**.
- Medical staff by category (GP, specialist, nurse, pharmacist, lab technician…), number per category, full-time / part-time.
- Services: predefined list plus "Other service".
- Documents: each upload with responsible person, ID number, licence number, **expiry date**.
- Verification: as for CBHI but **the RSSB branch officer step is skipped**; predefined rejection reasons.
- On approval: automatic email — approved, and **RSSB will conduct a field visit** to the premises.
- After the field visit: email with final status **Eligible / Ineligible** (reasons listed if ineligible).

## PRD — Partnership Module (1) (2026)
**Overview:** digitise and streamline the partnership process between health facilities and RSSB under CBHI. Today applications are processed manually through multiple exchanges between the facility, district office and HQ departments — delays, inefficiency, no traceability. The platform centralises online submission, document verification, status tracking, digital approval and DocuSign signature routing up to final authorisation by the DCEO.

**Objectives:** simplify and automate accreditation of health facilities; transparency via tracking and notifications; remove redundant communication; secure legal and executive approval via DocuSign; end-to-end status visibility.

**Roles:** health facility operator; district officer (CBHI); CBHI officer (HQ); head of CBHI department; Legal department; Chief Benefits Officer (CBO); Deputy CEO (DCEO).

**Stages:** 1 application (online form + documents; confirmation email to facility, district officer, branch manager) → 2 district review → 3 HQ CBHI officer review and invitation letter → 4 head of department signs → 5 Legal review and DocuSign → 6 CBO then DCEO sign; contract marked "Fully executed"; signed copy emailed to all parties.

**Functional requirements:** application form; document upload (licences, certificates, IDs, bank proof); multi-level review; rejection reasons; application tracker; notifications; joint email group; DocuSign; audit trail; dashboard by status, district and turnaround time.

**Success metrics (targets):** processing from a multi-week manual process to **≤ 5 working days** on average; 100% of applications traceable; 100% notification delivery; 80% fewer incomplete submissions; 100% of contracts signed in sequence.
