---
title: Chatbot Kwivuza — support conversation flow
url: https://app.notion.com/p/rssb-digital/Chatbot-Kwivuza-33c24abe2ad88059b2a7c5cd71f44ac3
parent: Rwanda Social Security Board teamspace
last_edited: "Edited Apr 14" (2026)
read: 2026-12-02 (the Step 2 "self-help answer" part between issue selection and urgency was not captured)
language: en
note: A designed (possibly not yet live) support chatbot for health-facility users of Kwivuza. Valuable as the clearest list of WHO uses Kwivuza inside a facility and WHAT they do. Response times are planned targets, not confirmed SLAs.
---

# Kwivuza Support Chatbot — conversation flow

## Step 1 — Opening
"Welcome to Kwivuza support. What is your role at the facility?" → **Cashier · Doctor · Pharmacist · Accountant · Admin · Other**

## Step 2 — Issue selection ("What are you trying to do?")
- **Cashier:** creating a patient visit; discharging a patient
- **Doctor:** writing a prescription; adding medications to a visit; updating an in-progress or discharged prescription; viewing discharged patients
- **Pharmacist:** dispensing on an electronic prescription; entering a paper prescription; adding an early-refill prescription; voucher management (create, delete, view); medical-advisor approval; invoicing & downloading reports; pharmacy users & pharmacist assignment
- **Accountant:** initiating invoicing at month end; creating a delivery note
- **Admin:** adding a health practitioner
- Each: "Something else" → urgency
(Then a self-help answer; "Did this resolve it?" Yes → end; No → ticket.)

## Step 3 — Urgency
Critical (blocking patient care now) · High (significant workflow impact) · Normal (can work around it) · Low (question or minor issue)

## Step 4 — Ticket form
Health facility*, full name*, Kwivuza username*, phone, patient ID (**NID or RSSB member ID**), urgency*, issue description*, what you already tried.

## Step 5 — Confirmation
Ticket reference (e.g. KWZ-48291). Target response time: **Critical 4 hours · High 8 hours · Normal / Low next business day.**
