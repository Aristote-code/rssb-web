---
title: "ISHEMA PRODUCT (NEXT GENERATION CONTRIBUTION ENGINE)"
url: https://app.notion.com/p/rssb-digital/ISHEMA-PRODUCT-NEXT-GENERATION-CONTRIBUTION-ENGINE-14424abe2ad88198a3d7ff4340654f98
parent: Design › Directory › Ishema (1)
last_edited: "Edited 1y ago" (shown 2026-12-02)
read: 2026-12-02
language: en
note: Product requirements doc for Ishema. The richest single source for the Ishema product page. Contains two errors corrected below (MINECOFIN, Airtel). Includes two diagrams (images) described in words. Roadmap sub-page: "No access". Visual flow on Miro.
---

# ISHEMA PRODUCT (Next Generation Contribution Engine)

## Introduction
Previously, organisations were required to pay contributions on behalf of their employees for the different social security schemes offered by RSSB. These contributions were being collected via **eTax (RRA)**, but this posed different problems.

## Challenges / problems
- **Discrepancy in the monthly declared amount:** mismatch between declared and actual.
- **Lack of a unified declaration experience:** across the schemes, employers had to file multiple times, once for each scheme.
- **Potential manipulation of salary deductions:** employers independently computed salary deductions, which opened room for manipulation.
- **Low literacy on contribution computation:** employers may have a low understanding of how contributions are computed.
- **Manual creation of new employers' accounts for an RSSB number:** getting an RSSB number to make contributions took a manual approach — not good service delivery, not efficient.
- [Diagram — old flow: IPPIS → IFMIS → BNR → RSSB/RRA account; RRA ↔ commercial banks; RSSB reading RRA data through database access; HR officers of public institutions and employers declaring via RRA.]
- **Inconsistent enforcement for the public payroll system for public employers:** public institutions are prone to errors as they make direct payments via BNR or IFMIS without an associated declaration number, which can lead to unallocated funds in the public sector.

### Auditing and enforcement challenges
- **Inefficient inspection and audit processes:** individual employer inspections and audits are labour-intensive and time-consuming.
- **Lack of clarity on receivable account balances:** no clear understanding of receivable balances to help resolve unidentified payments.
- **No monitoring tool to ensure employer compliance.**
- **Legacy data not sufficient for actuarial studies, research and funding position.**
- **eTax's ability to enforce data accuracy and payment collection is limited.**
- **Physical reminder letters used to communicate with employers.**
- **Financial and data-entry errors affect financial management of schemes due to legacy data.**
- **Increased workload for finance and late financial reporting.**

## Statement
To curb these problems — manual interventions in contributions, inefficiencies in current systems, and lack of real-time data for actuarial analysis — RSSB built the **Next Generation Contribution Engine → ISHEMA**.

## What is NextGen?
The Next Generation Contribution Engine (NGCE) represents a groundbreaking initiative designed to modernise the landscape of social security contributions in Rwanda.

This digital platform is tailored to address the pressing challenges of the current manual and inefficient systems, which hamper the effectiveness and accuracy of social security schemes.

By leveraging advanced technology, NGCE aims to facilitate seamless, accurate and efficient processing of contributions, thereby enhancing the financial security and well-being of the Rwandan population.

💡 **The platform has been developed since July 2021. In November 2021, PAYE moved into the NextGen Contribution Engine.**

## Approach
NGCE's strategic approach involves integrating with key stakeholders such as commercial banks, government ministries and data sources, ensuring a holistic and inclusive system. This integration streamlines the contribution process and fosters transparency, compliance and informed decision-making through real-time data analysis. With a commitment to innovation, user-centric design and regulatory compliance, NGCE is poised to transform the social security contribution landscape in Rwanda, setting a new standard for similar systems worldwide.

**Purpose:** streamline and modernise social security scheme contributions in Rwanda.

## Vision and objectives
**Vision:** To revolutionise social security contributions in Rwanda, making them more efficient, transparent and accessible.

Objectives:
- **Enhance efficiency:** streamline contributions to reduce manual effort and errors.
- **Improve accuracy:** precise calculation using real-time data and automated systems.
- **Boost compliance:** intuitive interfaces and compliance tools.
- **Empower decision-making:** actionable insights through data analytics.
- **Increase accessibility:** user-friendly for employers, employees and government bodies.
- **Secure data management:** security and privacy in line with national and international standards.
- **Foster collaboration:** integration and data exchange with financial institutions, ministries and other entities.

## Next-Gen ecosystem (the engine)
[Diagram — ISHEMA at the centre, connected to: BNR (payments of the public sector); MINECOFIN IFMIS (approvals of public-sector payments); MIFOTRA IPPIS (declarations of all public employers); RRA eTax (exchange of PAYE data); NIDA (validation of members' personal info); and payment channels — about a dozen banks and mobile-money operators (logos too small to read).]

### Integration partners
| Institution | Solution | Purpose |
|---|---|---|
| Rwanda Revenue Authority | eTax | Exchange of PAYE data |
| Ministry of Public Service and Labour (MIFOTRA) | IPPIS | Declaration of all public employers |
| Ministry of Finance and Economic Planning (MINECOFIN) [source says "Ministry of Commerce and Finance"] | IFMIS | Approvals of public-sector payments |
| National Bank of Rwanda | BNR (Core) | Payment disbursement of the public sector |
| Commercial banks | Payment channel | Over the counter, internet banking integration |
| Telecommunication industry (MTN MoMo, Airtel Money [source: "AIitel"]) | Payment channel | Mobile-money payment integration |

## Target audience
- **Clients: about 28,000** — public employers and private employers
- **Back office (RSSB):** Contribution Unit, Accounting Unit, Enforcement Unit, Audit Unit, IT Unit

## Key features
- Declarations management
- Automated contribution computation
- Real-time tracking and reporting
- Employer and employees' account management
- Data analytics for scheme sustainability
- Compliance monitoring tools
- Secured API integrations
- On-demand declaration APIs

## Feature listing
1. **User onboarding:** simplified registration for employers and creation of RSSB numbers; verification for authenticity; tutorials for first-time users.
2. **Contribution calculation:** automated computation; contribution parameters configurable per regulation; real-time updates with any policy change.
3. **Account management:** individual employer accounts; personal and organisational details; secure login.
4. **Payment integration:** commercial banks; multiple payment channels; real-time payment processing and confirmation.
5. **Payroll integration:** public and private payroll systems; automated data import; various payroll data formats.
6. **Data exchange with public institutions:** secure exchange; compliance with data-sharing and privacy rules.
7. **Real-time reporting and analytics:** contributions dashboard; trends, compliance, financial health of schemes.
8. **Compliance and regulatory tools:** adherence to national contribution laws; updates with legal changes.
9. **Customer support and education:** support system; educational resources on contribution processes.
10. **Security:** advanced encryption; regular security audits.

## Back office
Objectives: a back-office module for RSSB administrators to oversee the platform; monitor transactions, manage user accounts, intervene on discrepancies; data analysis, reporting and actuarial studies for policy and scheme sustainability.

Features: role-based access for RSSB staff; real-time system dashboard; regulatory compliance monitoring; notifications to platform users; automated auditing tools; staff training modules; ongoing support.

## Success
- Must happen: **user adoption** (high engagement by the target audience); **efficiency gains** (less processing time and fewer errors).
- Success criteria: **data accuracy**; **compliance improvement**.
- Metrics: user engagement and satisfaction; reduction in manual intervention; increase in timely contributions; compliance rates.

## User success requirements (employer)
Register securely; navigate an intuitive interface; **upload payroll**; receive accurate automated contribution calculations; **pay and track payments** through integrated bank or payment channels; access reports on contribution history and trends; give feedback and get timely support; receive updates for regulatory changes.

## Admin success requirements
Secure role-based login; manage accounts and transactions; data analysis for policy and scheme evaluation; enforce compliance and conduct audits; manage platform content and notifications; respond to user queries.

## Roadmap
(Linked roadmap page: "No access")
- Phase 1: development and pilot testing with initial partners
- Phase 2: roll-out to a wider audience with a communication plan and more partner integrations
- Phase 3: evaluation and iterative improvements
- Future expansion: additional functionality; **digitisation of other schemes**

Link to visual flow: https://miro.com/app/board/uXjVNWjMYig=/ (Miro — not read)
