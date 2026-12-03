import type { Localized, Milestone, Project } from "@/content/types";

/*
 * Reforms and projects (SITEMAP T8), from rssb-web-research/content/topics/schemes/*.md and
 * news-timeline.md (rows marked ✓). Each page says what changed and why, when, for whom and what to do;
 * the rates, rows, documents and questions it shares with a scheme page are not written again here but
 * referenced by id (`reuse`), so the two pages cannot drift apart.
 */

const en = (text: string): Localized => ({ en: text });
const step = (id: string, date: string, title: string, body: string, source: string, icon: string, check?: boolean, ref?: string): Milestone => ({
  id,
  date,
  title: en(title),
  body: en(body),
  source: en(source),
  icon,
  ...(check ? { check, ref } : {}),
});

export const projects: Project[] = [
  {
    id: "pension-reform",
    slug: "pension-reform",
    name: en("Pension reform 2025–2030"),
    meta: {
      title: en("Pension reform 2025–2030"),
      description: en("The pension contribution doubled to 12% in January 2025 and rises two points a year to 20% in 2030. What changes for employees, employers and pensioners."),
    },
    hero: {
      eyebrow: en("Pension"),
      title: en("The pension contribution rises to 20% by 2030"),
      // schemes/pension.md › Contribution rates (in force).
      lead: en("Since 1 January 2025 the pension contribution has been 12% of gross salary. It rises by two points every January from 2027 until it reaches 20% in 2030, shared equally by you and your employer."),
      date: "12 Dec 2024",
      status: en("In force"),
      pictogram: "pension",
      actions: [
        { label: en("See the employer rates"), path: "/services/employers/contribution-rates" },
        { label: en("About the pension"), path: "/schemes/pension" },
      ],
    },
    why: {
      heading: en("Why it changed"),
      // schemes/pension.md › Why the reform (copy-ready, Pension reform FAQs 2024).
      body: en("The pension rate had not been reviewed since 1962, while life expectancy in Rwanda rose from 43 years then to almost 70 now. Pensions have to last much longer, so more is set aside while people work. Existing pensions were raised too, the lowest first."),
    },
    changes: {
      heading: en("What changes for you"),
      items: [
        {
          id: "employees",
          title: en("If you are an employee"),
          body: en("You pay half of the contribution, on your total gross salary including transport. Your share rises each January from 2027."),
          link: { label: en("Check my contributions"), path: "/services/individuals/check-contributions" },
        },
        {
          id: "employers",
          title: en("If you employ people"),
          body: en("You pay the other half and declare it in Ishema. You may choose to pay your employees’ share of the increase. Pension and work-injury cover are declared separately."),
          link: { label: en("Declare contributions"), path: "/services/employers/declare-contributions" },
        },
        {
          id: "pensioners",
          title: en("If you are retired"),
          body: en("Existing pensions were raised, the lowest first. Keep your pension paid by sending your life certificate each January."),
          link: { label: en("Send your life certificate"), path: "/services/individuals/life-certificate" },
        },
      ],
    },
    timeline: {
      heading: en("When"),
      items: [
        step("signed", "12 Dec 2024", "Reform signed", "Presidential Order 086/01 sets the new rates to 2030", "Presidential Order 086/01", "document-text"),
        step("2025", "1 Jan 2025", "12% in force", "The contribution doubles from 6%, shared equally", "Presidential Order 086/01", "tick-circle"),
        step("separate", "Nov 2026", "Declared separately", "Pension and work-injury cover get their own payment and receipt", "Ishema", "receipt-text"),
        step("2027", "1 Jan 2027", "14%", "7% from you and 7% from your employer", "Presidential Order 086/01", "calendar"),
        step("2030", "1 Jan 2030", "20%", "The last step: 10% each", "Presidential Order 086/01", "calendar-tick"),
      ],
    },
    figures: { heading: en("In numbers"), figureIds: ["PEN-RATE", "F-14", "F-21", "PEN-01"] },
    reuse: {
      heading: en("The rates, year by year"),
      schemeId: "pension",
      tableIds: ["pension-rates"],
      documentIds: ["order-086", "law-05-2015", "faqs-2024"],
      faqIds: ["cost", "change-jobs", "age"],
    },
    documents: { heading: en("Laws and documents") },
    faq: { heading: en("Questions people ask") },
    sources: ["schemes/pension.md › Contribution rates (in force)", "schemes/pension.md › Why the reform", "news-timeline.md › 12 Dec 2024, 1 Jan 2025, Nov 2026, 1 Jan 2027"],
  },
  {
    id: "mutuelle-reform-2026",
    slug: "mutuelle-reform-2026",
    name: en("Mutuelle reform 2026"),
    meta: {
      title: en("Mutuelle de Santé reform 2026"),
      description: en("From July 2026, Mutuelle de Santé premiums follow household income, can be paid in instalments, and cover cancer care, dialysis and more."),
    },
    hero: {
      eyebrow: en("Mutuelle de Santé"),
      title: en("Premiums by income, and more care covered"),
      // schemes/cbhi-mutuelle.md › Contributions (year starting July 2026); What you get.
      lead: en("From July 2026 each household pays a yearly premium for each person, set by its income category, and can pay in instalments. Mutuelle now pays for cancer care, dialysis and other treatments it did not cover before."),
      date: "16 Feb 2026",
      status: en("In force from Jul 2026"),
      pictogram: "mutuelle",
      actions: [
        { label: en("Join and pay for Mutuelle"), path: "/services/individuals/join-and-pay-mutuelle" },
        { label: en("About Mutuelle de Santé"), path: "/schemes/mutuelle" },
      ],
    },
    why: {
      heading: en("Why it changed"),
      // news-timeline.md › 24 Feb 2026; schemes/cbhi-mutuelle.md.
      body: en("Mutuelle de Santé turned 25 in February 2026. A Prime Minister’s Order of 16 February 2026 set premiums by household income, with the government paying in full for the households with no income, and the scheme began paying for treatments it could not cover before."),
      check: true,
      ref: "Q-45",
    },
    changes: {
      heading: en("What changes for you"),
      items: [
        {
          id: "households",
          title: en("If your household is on Mutuelle"),
          body: en("Your premium follows your household’s category in the national social registry, which your village or cell confirms. You can pay in parts."),
          link: { label: en("Join and pay for Mutuelle"), path: "/services/individuals/join-and-pay-mutuelle" },
        },
        {
          id: "patients",
          title: en("If you need treatment"),
          body: en("Cancer diagnosis and treatment, haemodialysis, kidney transplants, interventional cardiology and neurosurgery are now covered."),
          link: { label: en("What Mutuelle pays for"), path: "/schemes/mutuelle#benefits" },
        },
        {
          id: "poorest",
          title: en("If your household has no income"),
          body: en("The government pays your whole premium (category I), and part of it for category II."),
          check: true,
          ref: "Q-45",
        },
      ],
    },
    timeline: {
      heading: en("When"),
      items: [
        step("scans", "Mar 2024", "More CT and MRI scans", "Added at more facilities under Mutuelle", "rssb.rw publications", "health"),
        step("order", "16 Feb 2026", "New premiums set", "A Prime Minister’s Order sets premiums by income category", "The New Times", "document-text", true, "Q-45"),
        step("25", "24 Feb 2026", "Mutuelle turns 25", "New categories, instalments, cancer care and dialysis", "The New Times", "cake"),
        step("july", "Jul 2026", "New premiums apply", "For the year starting in July 2026", "rssb.rw", "calendar-tick"),
      ],
    },
    figures: { heading: en("In numbers"), figureIds: ["F-10", "F-11", "MUT-01"] },
    reuse: {
      heading: en("Premiums and new care"),
      schemeId: "mutuelle",
      rowIds: ["added-2026"],
      tableIds: ["mutuelle-premiums"],
      documentIds: ["pm-order-2026", "law-03-2015"],
      faqIds: ["how-much", "instalments", "category", "household"],
    },
    documents: { heading: en("Laws and documents") },
    faq: { heading: en("Questions people ask") },
    sources: ["schemes/cbhi-mutuelle.md › Contributions (year starting July 2026)", "schemes/cbhi-mutuelle.md › What you get", "news-timeline.md › Mar 2024, 24 Feb 2026"],
  },
  {
    id: "maternity-law-2024",
    slug: "maternity-law-2024",
    name: en("The 2024 maternity law"),
    meta: {
      title: en("The 2024 maternity law"),
      description: en("Law n° 049/2024 gives 14 weeks of maternity leave on full salary; RSSB pays the employer back for the last 8. What it means for mothers, employers and families."),
    },
    hero: {
      eyebrow: en("Maternity leave"),
      title: en("Fourteen weeks on full salary, eight paid back by RSSB"),
      // schemes/maternity-leave.md › What you get; Legal basis.
      lead: en("Law n° 049/2024 of 4 June 2024 sets maternity leave at 14 weeks on full salary. The employer pays throughout, and RSSB pays the employer back for the last 8 weeks."),
      date: "4 Jun 2024",
      status: en("In force"),
      pictogram: "maternity-leave",
      actions: [
        { label: en("Claim maternity leave pay"), path: "/services/employers/claim-maternity-leave" },
        { label: en("About maternity leave"), path: "/schemes/maternity-leave" },
      ],
    },
    why: {
      heading: en("What the law does"),
      body: en("Maternity leave benefits let a mother take her whole leave on full pay without her employer carrying the whole cost. The 2024 law amends the 2016 law that created the scheme, and spells out premature births, stillbirths and what happens if a mother dies during her leave."),
    },
    changes: {
      heading: en("What it means for you"),
      items: [
        {
          id: "mothers",
          title: en("If you are expecting"),
          body: en("You get 14 weeks on your full salary, and one more fully paid month after complications at birth. Your employer cannot give you fewer weeks."),
          link: { label: en("Having a baby"), path: "/life/having-a-baby" },
        },
        {
          id: "employers",
          title: en("If you employ her"),
          body: en("Keep paying her salary, then claim the last 8 weeks back from RSSB in Ishema. RSSB pays within 30 days of a complete claim."),
          link: { label: en("Claim maternity leave pay"), path: "/services/employers/claim-maternity-leave" },
        },
        {
          id: "families",
          title: en("If the mother dies"),
          body: en("RSSB pays the rest of her leave to the father or the child’s legal guardian."),
        },
      ],
    },
    timeline: {
      heading: en("When"),
      items: [
        step("2016", "30 Mar 2016", "Maternity leave benefits begin", "Law n° 003/2016 creates the scheme", "Law n° 003/2016", "document-text"),
        step("2024", "4 Jun 2024", "The law is amended", "Law n° 049/2024: 14 weeks, 8 paid back by RSSB", "Law n° 049/2024", "tick-circle"),
        step("digital", "10 Jan 2025", "Claims go online", "Employers claim in Ishema", "The New Times", "card-tick"),
      ],
    },
    figures: { heading: en("In numbers"), figureIds: ["MAT-03", "MAT-01", "F-15", "MAT-02"] },
    reuse: {
      heading: en("What the law pays"),
      schemeId: "maternity-leave",
      rowIds: ["weeks", "difficult"],
      tableIds: ["maternity-rates"],
      documentIds: ["law-049-2024", "law-003-2016"],
      faqIds: ["how-much", "when", "fewer-weeks"],
    },
    documents: { heading: en("Laws and documents") },
    faq: { heading: en("Questions people ask") },
    sources: ["schemes/maternity-leave.md › What you get", "schemes/maternity-leave.md › Legal basis", "news-timeline.md › 4 Jun 2024, 10 Jan 2025"],
  },
  {
    id: "eprescription-and-home-delivery",
    slug: "eprescription-and-home-delivery",
    name: en("ePrescription and medicines at home"),
    meta: {
      title: en("ePrescription and medicines at home"),
      description: en("Since October 2025 RAMA prescriptions are sent digitally; since March 2026 medicines can be delivered at home in all 30 districts."),
    },
    hero: {
      eyebrow: en("Medical scheme (RAMA)"),
      title: en("Prescriptions without paper, medicines at your door"),
      // schemes/medical-rama.md › Digital services.
      lead: en("Since October 2025 doctors send RAMA prescriptions digitally. Since 11 March 2026 members can have their medicines delivered at home with KASHA, in all 30 districts."),
      date: "11 Mar 2026",
      status: en("Live"),
      pictogram: "medical",
      actions: [
        { label: en("About the medical scheme"), path: "/schemes/medical" },
        { label: en("Kwivuza, for facilities"), path: "/portals/kwivuza" },
      ],
    },
    why: {
      heading: en("What it changes"),
      body: en("Members no longer need a paper prescription: the doctor sends it digitally through Kwivuza, RSSB’s system for health facilities. The medicines can then be ordered for delivery instead of collected."),
    },
    changes: {
      heading: en("What it means for you"),
      items: [
        {
          id: "members",
          title: en("If you are a RAMA member"),
          body: en("Order your medicines by the KASHA app, WhatsApp, *911# or the free line 9111. You pay the delivery fee."),
          link: { label: en("Get medicines delivered at home"), path: "/services/individuals/medicines-at-home" },
        },
        {
          id: "facilities",
          title: en("If you work at a facility"),
          body: en("Prescriptions are written and dispensed in Kwivuza, which also checks each patient’s cover."),
          link: { label: en("Kwivuza"), path: "/portals/kwivuza" },
        },
        {
          id: "cover",
          title: en("If your cover can’t be checked"),
          body: en("Call RSSB free on 4044, or visit a branch."),
          link: { label: en("Call 4044"), path: "tel:4044" },
        },
      ],
    },
    timeline: {
      heading: en("When"),
      items: [
        step("kwivuza", "1 Apr 2023", "Kwivuza goes live", "Digital health claims for facilities", "The New Times", "hospital"),
        step("eprescription", "Oct 2025", "ePrescription", "RAMA members no longer need a paper prescription", "The New Times", "document-text"),
        step("kasha", "11 Mar 2026", "Medicines at home", "With KASHA, in all 30 districts", "The New Times", "home"),
      ],
    },
    figures: { heading: en("In numbers"), figureIds: ["MED-01", "F-19"] },
    reuse: {
      heading: en("Prescriptions and medicines"),
      schemeId: "medical",
      rowIds: ["digital"],
      documentIds: ["medicines-list"],
      faqIds: ["covers", "not-verified"],
    },
    documents: { heading: en("Documents") },
    faq: { heading: en("Questions people ask") },
    sources: ["schemes/medical-rama.md › Digital services", "news-timeline.md › 1 Apr 2023, Oct 2025, 11 Mar 2026"],
  },
];
