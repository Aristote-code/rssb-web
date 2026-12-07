import type { Audience, AudiencePageUi, ProductScreen } from "@/content/types";
import { videos } from "./portals";

/*
 * The three audiences: the homepage tabs (T2) and their hubs (T5, SITEMAP T4). Facts come only from
 * rssb-web-research/content/topics: services/{individuals,employers,health-facilities}.md, the scheme
 * and digital files, news-timeline.md (rows marked ✓), stories.md, faq.md and contact.md. The three
 * hubs share labels, never sentences. Photos: docs/ASSETS.md › Audience tab and Audience hub.
 *
 * Kinyarwanda: only the audience and task names RSSB uses on rssb.rw/rw (TRANSLATION.md).
 */

function browser(src: string, alt: string, focus: { x: number; y: number }, focusSmall?: { x: number; y: number }, address = "", size = { width: 1920, height: 1200 }, zoom?: number): ProductScreen {
  return { frame: "browser", address, focus, focusSmall, zoom, image: { src, width: size.width, height: size.height, alt: { en: alt } } };
}

const line4044 = { id: "4044", label: { en: "RSSB’s free line, for every scheme" }, value: { en: "4044" }, href: "tel:4044" };
const lineEmail = { id: "email", label: { en: "Write to RSSB" }, value: { en: "info@rssb.rw" }, href: "mailto:info@rssb.rw" };

export const audiences: Audience[] = [
  /* ===== Individuals ===== */
  {
    id: "individuals",
    slug: "individuals",
    name: { en: "Individuals", rw: "Abantu ku giti cyabo" },
    tabLabel: { en: "Individuals", rw: "Abantu ku giti cyabo" },
    hubLabel: { en: "individuals and members" },
    summary: { en: "Most things a member needs can now be done online, with no paper and no trip to a branch." },
    serviceIds: [
      "get-rssb-number",
      "check-contributions",
      "download-contribution-record",
      "apply-old-age-pension",
      "apply-survivors-pension",
      "life-certificate",
      "join-and-pay-mutuelle",
      "save-with-ejoheza",
    ],
    portalId: "imisanzu",
    pictogram: "individuals",
    tasks: [
      {
        title: { en: "Get an RSSB number" },
        description: { en: "Your number for life, created by your employer" },
        path: "/services/individuals/get-rssb-number",
      },
      {
        title: { en: "Check my contributions", rw: "Reba imisanzu yawe" },
        description: { en: "Every employer and every year, on Imisanzu" },
        path: "/services/individuals/check-contributions",
      },
      {
        title: { en: "Apply for a pension", rw: "Saba pansiyo iyo ari yo yose" },
        description: { en: "Apply online and follow your application" },
        path: "/services/individuals/apply-old-age-pension",
      },
      {
        title: { en: "Pay for Mutuelle" },
        description: { en: "For your household, on Irembo, *909# or mobile money" },
        path: "/services/individuals/join-and-pay-mutuelle",
      },
      { title: { en: "Save with EjoHeza" }, description: { en: "Any amount, any time, on *506# or online" }, path: "/services/individuals/save-with-ejoheza" },
      {
        title: { en: "Send your life certificate" },
        description: { en: "Each January, for pensioners, through Irembo" },
        path: "/services/individuals/life-certificate",
      },
    ],
    image: {
      src: "/images/people/woman-tea-farmer-2.webp",
      width: 1920,
      height: 1280,
      alt: { en: "A woman picking tea on a green hillside, a basket on her back" },
    },
    hub: {
      meta: {
        title: { en: "For individuals and members" },
        description: {
          en: "Check your pension contributions, apply for a pension, pay for Mutuelle de Santé and save with EjoHeza: RSSB’s tasks, schemes and portal for members, pensioners and families.",
        },
      },
      hero: {
        eyebrow: { en: "For individuals", rw: "Abantu ku giti cyabo" },
        // services/individuals.md › Summary.
        title: { en: "Most of what you need is now online" },
        lead: {
          en: "See your contributions and apply for a pension on Imisanzu, save with EjoHeza by phone, and pay for Mutuelle de Santé through Irembo. The free line 4044 and the branches handle the rest.",
        },
        tasksLabel: { en: "See your tasks" },
        image: {
          src: "/images/people/family-harvesting-tea.webp",
          width: 1920,
          height: 1280,
          alt: { en: "A family harvesting tea together on a hillside" },
          credit: { en: "Photo: Germain92, CC0" },
        },
      },
      tasks: {
        heading: { en: "What members come to do" },
        // services/individuals.md › What people come to the site for; Tasks.
        lead: { en: "The tasks people ask about most, each on a page with its steps." },
        items: [
          { title: { en: "Check my contributions", rw: "Reba imisanzu yawe" }, description: { en: "Every employer and year, on Imisanzu" }, path: "/services/individuals/check-contributions" },
          { title: { en: "Get an RSSB number" }, description: { en: "Made by your employer when you start" }, path: "/services/individuals/get-rssb-number" },
          { title: { en: "Apply for an old-age pension" }, description: { en: "From 60, online or at a branch" }, path: "/services/individuals/apply-old-age-pension" },
          { title: { en: "Send your yearly life certificate" }, description: { en: "Each January, through Irembo" }, path: "/services/individuals/life-certificate" },
          { title: { en: "Join and pay for Mutuelle de Santé" }, description: { en: "The whole household, in instalments if needed" }, path: "/services/individuals/join-and-pay-mutuelle" },
          { title: { en: "Open an EjoHeza account and save" }, description: { en: "Any amount, on *506#" }, path: "/services/individuals/save-with-ejoheza" },
          { title: { en: "Download a contribution record" }, description: { en: "An official report you can share" }, path: "/services/individuals/download-contribution-record" },
          { title: { en: "Apply for a survivors’ pension" }, description: { en: "For a member’s family, no sign-in needed" }, path: "/services/individuals/apply-survivors-pension" },
        ],
        link: { label: { en: "All services" }, path: "/services" },
      },
      schemes: {
        heading: { en: "The schemes that cover you" },
        lead: { en: "Through your job, on your own, or as a household." },
        schemeIds: ["pension", "medical", "mutuelle", "ejoheza"],
      },
      portal: {
        heading: { en: "Your portal is Imisanzu" },
        // digital/imisanzu.md › Summary; Features.
        body: {
          en: "Your pension record, employer by employer and year by year, with a warning when a month goes unpaid. You apply for your pension there, and download certificates.",
        },
        figureId: "IMI-03",
        aboutLabel: { en: "About Imisanzu" },
        screen: browser(
          "/screens/imisanzu-rssb-mockup.webp",
          "Imisanzu’s member dashboard, in RSSB’s promotional image: a salary breakdown, a retirement projection and the contribution history, with sample data",
          { x: 0.51, y: 0.43 },
          { x: 0.33, y: 0.5 },
          "imisanzu.rssb.rw",
          { width: 1600, height: 1043 },
          1.3,
        ),
      },
      changes: {
        heading: { en: "What’s changing for you" },
        lead: { en: "Dated, from RSSB’s announcements" },
        items: [
          {
            id: "pension-14",
            date: "1 Jan 2027",
            title: { en: "Your pension share rises to 7%" },
            body: { en: "With your employer’s 7%, 14% of your gross salary goes to your pension." },
            source: { en: "Presidential Order 086/01" },
            icon: "trend-up",
          },
          {
            id: "mutuelle-25",
            date: "24 Feb 2026",
            title: { en: "Mutuelle de Santé covers more" },
            body: { en: "New income categories, payment in instalments, and cancer care and dialysis now covered." },
            source: { en: "The New Times" },
            icon: "heart",
          },
          {
            id: "kasha",
            date: "11 Mar 2026",
            title: { en: "RAMA medicines brought to your door" },
            body: { en: "Order through KASHA in all 30 districts; you pay a delivery fee of Rwf 590 to 1,770." },
            source: { en: "The New Times" },
            icon: "health",
          },
        ],
      },
      proof: {
        kind: "story",
        storyId: "S-11",
        heading: { en: "A pension paid every month" },
        lead: { en: "Told in RSSB’s own video" },
      },
      duties: {
        heading: { en: "Your rights, and what’s asked of you" },
        lead: { en: "In plain words, from the scheme rules" },
        columns: [
          {
            id: "rights",
            heading: { en: "What you can count on" },
            items: [
              { id: "number", text: { en: "One RSSB number for life, whoever you work for" }, source: "schemes/pension.md › Rules members often ask about" },
              { id: "alert", text: { en: "A warning when an employer misses a payment" }, source: "digital/imisanzu.md › The problem it solved" },
              {
                id: "oh",
                text: { en: "Work-injury cover that costs you nothing" },
                note: { en: "Your employer pays all of it" },
                source: "schemes/occupational-hazards.md › Summary; Contribution",
              },
              { id: "rama", text: { en: "Your RAMA cover kept after you retire" }, note: { en: "For 7.5% of your monthly pension" }, source: "schemes/pension.md › What you get" },
              { id: "family", text: { en: "A pension for your family if you die" }, source: "schemes/pension.md › What you get" },
            ],
          },
          {
            id: "duties",
            heading: { en: "What’s asked of you" },
            items: [
              {
                id: "share",
                text: { en: "Your share of the pension contribution" },
                note: { en: "6% of gross salary, 7% from January 2027" },
                source: "schemes/pension.md › Contribution rates (in force)",
              },
              { id: "life", text: { en: "A life certificate every January, once you receive a pension" }, source: "schemes/pension.md › Documents" },
              { id: "mutuelle", text: { en: "Mutuelle de Santé paid for every member of your household" }, source: "schemes/cbhi-mutuelle.md › Who it’s for" },
              {
                id: "voluntary",
                text: { en: "On the voluntary pension, 12% of the salary you chose" },
                note: { en: "Skipped months lower your pension" },
                source: "schemes/pension.md › Voluntary pension",
              },
            ],
          },
        ],
      },
      faq: {
        heading: { en: "Questions members ask" },
        items: [
          {
            id: "branch",
            question: { en: "Do I need to go to a branch?" },
            answer: { en: "Rarely. Imisanzu, EjoHeza, Irembo and USSD handle most tasks. Branches and the free line 4044 are there for what they don’t." },
          },
          {
            id: "job-ends",
            question: { en: "Can I keep paying in if my job ends?" },
            answer: { en: "Yes, through the voluntary pension, if you are 55 or under. You choose a salary and pay 12% of it each month." },
          },
          {
            id: "withdraw",
            question: { en: "Can I take my pension money out early?" },
            answer: { en: "Only in specific cases, such as permanent disability or leaving the country for good. The full list is still to be confirmed." },
            check: true,
            ref: "Q-32",
          },
          {
            id: "ejoheza",
            question: { en: "Is EjoHeza the same as my pension?" },
            answer: { en: "No. Your pension comes from your salary, with your employer paying half. EjoHeza is extra saving you choose, in any amount." },
          },
        ],
      },
      support: [line4044, lineEmail, { id: "5006", label: { en: "EjoHeza’s free line" }, value: { en: "5006" }, href: "tel:5006" }],
      more: { heading: { en: "Start from a moment in your life" }, lifeMoments: true, audiencesLabel: { en: "Not a member?" } },
    },
  },

  /* ===== Employers ===== */
  {
    id: "employers",
    slug: "employers",
    name: { en: "Employers", rw: "Abakoresha" },
    tabLabel: { en: "Employers", rw: "Abakoresha" },
    hubLabel: { en: "employers" },
    summary: { en: "Employers register, declare and pay every RSSB contribution, with PAYE, in one place: Ishema." },
    serviceIds: ["register-your-business", "create-rssb-numbers", "declare-contributions", "pay-contributions", "contribution-rates", "clearance-certificate", "claim-maternity-leave"],
    portalId: "ishema",
    pictogram: "employers",
    tasks: [
      {
        title: { en: "Register your business", rw: "Andikisha Ikigo cyawe" },
        description: { en: "Sign up on Ishema with your matricule number" },
        path: "/services/employers/register-your-business",
      },
      {
        title: { en: "Declare contributions" },
        description: { en: "One monthly declaration for every scheme and PAYE" },
        path: "/services/employers/declare-contributions",
      },
      { title: { en: "Pay contributions" }, description: { en: "By bank, internet banking or mobile money" }, path: "/services/employers/pay-contributions" },
      {
        title: { en: "Get RSSB numbers for new staff" },
        description: { en: "Matched to each employee’s national ID" },
        path: "/services/employers/create-rssb-numbers",
      },
      {
        title: { en: "Claim maternity leave", rw: "Saba kwishyurwa ikiruhuko cyo kubyara" },
        description: { en: "Online in Ishema, paid within 30 days" },
        path: "/services/employers/claim-maternity-leave",
      },
      {
        title: { en: "Get a clearance certificate", rw: "Habwa icyemezo cy’ubudakemwa" },
        description: { en: "Request, view and print it in Ishema" },
        path: "/services/employers/clearance-certificate",
      },
    ],
    image: {
      src: "/images/people/rssb-site-workers-helmets.webp",
      width: 960,
      height: 768,
      alt: { en: "Five site workers in helmets and safety vests at a housing site" },
    },
    hub: {
      meta: {
        title: { en: "For employers" },
        description: {
          en: "Register your business, declare and pay every RSSB contribution with PAYE, claim maternity leave and get a clearance certificate, all in Ishema. Rates, deadlines and what changes next.",
        },
      },
      hero: {
        eyebrow: { en: "For employers", rw: "Abakoresha" },
        // services/employers.md › Summary.
        title: { en: "One place to declare and pay for your staff" },
        lead: {
          en: "Upload your payroll to Ishema once. It works out every RSSB contribution alongside PAYE, issues one invoice, and takes your maternity claims and clearance requests too.",
        },
        tasksLabel: { en: "See your tasks" },
        // Cropped below the sample "due by" line: the real monthly deadline is not published yet (Q-77).
        screen: browser(
          "/screens/ishema-paying-contributions.webp",
          "Paying contributions on Ishema by mobile money or bank transfer, with the amount for each scheme, in sample data",
          { x: 0.5, y: 0.62 },
          { x: 0.4, y: 0.62 },
          "ishema.rssb.rw",
        ),
      },
      tasks: {
        heading: { en: "Everything you do for your staff" },
        lead: { en: "From the day you register to the certificate you print." },
        items: [
          { title: { en: "Register your business", rw: "Andikisha Ikigo cyawe" }, description: { en: "With your company matricule number" }, path: "/services/employers/register-your-business" },
          { title: { en: "Create RSSB numbers for new staff" }, description: { en: "From each national ID" }, path: "/services/employers/create-rssb-numbers" },
          { title: { en: "Declare contributions" }, description: { en: "Every scheme and PAYE, once a month" }, path: "/services/employers/declare-contributions" },
          { title: { en: "Pay contributions" }, description: { en: "Bank, internet banking or mobile money" }, path: "/services/employers/pay-contributions" },
          { title: { en: "Check the contribution rates" }, description: { en: "12% for pension now, 14% from 2027" }, path: "/services/employers/contribution-rates" },
          { title: { en: "Claim maternity leave", rw: "Saba kwishyurwa ikiruhuko cyo kubyara" }, description: { en: "8 of 14 weeks paid back" }, path: "/services/employers/claim-maternity-leave" },
          { title: { en: "Get a clearance certificate", rw: "Habwa icyemezo cy’ubudakemwa" }, description: { en: "Request and print it" }, path: "/services/employers/clearance-certificate" },
          { title: { en: "Declare a work accident" }, description: { en: "And claim back what you paid" }, path: "/services/employers/declare-a-work-accident" },
        ],
        link: { label: { en: "All services" }, path: "/services" },
      },
      schemes: {
        heading: { en: "The schemes you pay into" },
        lead: { en: "Four schemes, declared together each month" },
        schemeIds: ["pension", "medical", "maternity-leave", "occupational-hazards"],
      },
      portal: {
        heading: { en: "Your portal is Ishema" },
        // digital/ishema.md › What it is; Features.
        body: {
          en: "Built by RSSB with the Rwanda Revenue Authority. It files PAYE and every RSSB scheme together, takes payment by bank or mobile money, and shows whether you are up to date.",
        },
        figureId: "F-18",
        aboutLabel: { en: "About Ishema" },
        screen: browser(
          "/screens/ishema-monthly-declaration.webp",
          "Ishema’s monthly declaration on a computer: uploading the payroll file, in sample data",
          { x: 0.55, y: 0.62 },
          { x: 0.62, y: 0.6 },
          "ishema.rssb.rw",
        ),
      },
      changes: {
        heading: { en: "What’s changing for employers" },
        lead: { en: "Changes to plan your payroll around" },
        items: [
          {
            id: "separate",
            date: "Nov 2026",
            title: { en: "Two payments instead of one" },
            body: { en: "Pension and occupational hazards are now declared and paid separately, each with its own number and receipt." },
            source: { en: "Ishema" },
            icon: "receipt-text",
          },
          {
            id: "pension-14",
            date: "1 Jan 2027",
            title: { en: "Pension contribution goes to 14%" },
            body: { en: "You pay 7% and your employee 7%, on total gross salary. It reaches 20% in 2030." },
            source: { en: "Presidential Order 086/01" },
            icon: "trend-up",
          },
          {
            id: "seize",
            date: "Jan 2026",
            title: { en: "Tougher on unpaid contributions" },
            body: { en: "RSSB told Parliament it can seize the assets of employers who don’t pay." },
            source: { en: "KT Press" },
            icon: "danger",
          },
        ],
      },
      proof: {
        kind: "video",
        heading: { en: "One declaration instead of one per scheme" },
        lead: { en: "Ishema replaced a filing for each scheme with one declaration." },
        videos: [videos.introIshema],
        figureIds: ["ISH-02", "ISH-01"],
      },
      duties: {
        heading: { en: "What the law asks of you" },
        lead: { en: "Your duties to your staff, and what happens when they are missed." },
        table: {
          id: "hub-rates",
          heading: { en: "What you pay" },
          lead: { en: "A share of each employee’s salary, every month." },
          caption: { en: "RSSB contribution rates for employers, December 2026" },
          columns: [
            { id: "scheme", label: { en: "Scheme" } },
            { id: "you", label: { en: "You" }, align: "end" },
            { id: "employee", label: { en: "Employee" }, align: "end" },
          ],
          rows: [
            { id: "pension", cells: { scheme: { en: "Pension, to Dec 2026" }, you: { en: "6%" }, employee: { en: "6%" } } },
            { id: "pension-2027", cells: { scheme: { en: "Pension, from Jan 2027" }, you: { en: "7%" }, employee: { en: "7%" } } },
            { id: "oh", cells: { scheme: { en: "Occupational hazards" }, you: { en: "2%" }, employee: { en: "0%" } }, check: true, ref: "Q-36" },
            { id: "rama", cells: { scheme: { en: "Medical scheme (RAMA)" }, you: { en: "7.5%" }, employee: { en: "7.5%" } } },
            { id: "maternity", cells: { scheme: { en: "Maternity leave" }, you: { en: "0.3%" }, employee: { en: "0.3%" } }, check: true, ref: "Q-52" },
          ],
          stamp: { asAt: "Dec 2026", source: { en: "RSSB fact sheet" }, check: true, ref: "Q-36, Q-52" },
          note: { en: "Pension is on total gross salary; RAMA on basic salary. Employees also pay a 0.5% Mutuelle de Santé subsidy, collected by you." },
        },
        columns: [
          {
            id: "duties",
            heading: { en: "Your duties" },
            items: [
              { id: "register", text: { en: "Register with RSSB, and give every employee an RSSB number" }, source: "schemes/maternity-leave.md › Who it’s for; services/employers.md › Tasks" },
              {
                id: "monthly",
                text: { en: "Declare and pay every month, in Ishema" },
                note: { en: "The monthly deadline is to be published here" },
                source: "services/employers.md › Tasks",
                check: true,
                ref: "Q-77",
              },
              { id: "maternity", text: { en: "Pay a new mother her full salary for 14 weeks" }, note: { en: "RSSB pays you back for 8" }, source: "schemes/maternity-leave.md › What you get" },
              { id: "oh", text: { en: "Pay work-injury cover yourself" }, note: { en: "Never taken from salaries" }, source: "schemes/occupational-hazards.md › Summary; Contribution" },
            ],
          },
          {
            id: "late",
            heading: { en: "If you fall behind" },
            items: [
              { id: "fines", text: { en: "RSSB can fine you and seize your assets" }, source: "services/employers.md › Tasks" },
              { id: "plans", text: { en: "Instalment plans are possible for what you owe" }, source: "services/employers.md › Tasks" },
              { id: "visible", text: { en: "Your employees see the missed month in Imisanzu" }, source: "digital/imisanzu.md › The problem it solved" },
              {
                id: "audit",
                text: { en: "You may be selected for an audit" },
                note: { en: "For inconsistencies, claims or under-reporting" },
                source: "services/employers.md › Tasks",
              },
            ],
          },
        ],
      },
      faq: {
        heading: { en: "Questions employers ask" },
        items: [
          {
            id: "etax",
            question: { en: "Do we still use RRA’s eTax?" },
            answer: { en: "For other taxes, yes. Ishema handles only payroll taxes: PAYE and the RSSB contributions. Your old records stay available." },
          },
          {
            id: "rama",
            question: { en: "Must we enrol our staff in RAMA?" },
            answer: { en: "Public servants are members automatically. A private employer can enrol its staff online if it has at least 7 employees; that minimum is being confirmed." },
            check: true,
            ref: "Q-41",
          },
          {
            id: "share",
            question: { en: "Can we pay our staff’s share of the pension rise?" },
            answer: { en: "Yes. An employer may choose to pay the employee’s part of the increase." },
          },
          {
            id: "public",
            question: { en: "We are a public institution" },
            answer: { en: "Your payroll reaches Ishema from IPPIS. Payments are approved in IFMIS and paid out by the National Bank of Rwanda." },
          },
        ],
      },
      support: [line4044, lineEmail],
      more: { heading: { en: "Keep exploring" }, audiencesLabel: { en: "Other audiences" } },
    },
  },

  /* ===== Health facilities ===== */
  {
    id: "health-facilities",
    slug: "health-facilities",
    name: { en: "Health facilities", rw: "Ibigo by’ubuvuzi" },
    tabLabel: { en: "Health facilities", rw: "Ibigo by’ubuvuzi" },
    hubLabel: { en: "health facilities" },
    summary: { en: "Every facility that treats Mutuelle or RAMA patients works through Kwivuza, without paper." },
    serviceIds: ["become-a-partner", "check-eligibility"],
    portalId: "kwivuza",
    pictogram: "health-facilities",
    tasks: [
      {
        title: { en: "Become a partner", rw: "Uko waba umufatanyabikorwa" },
        description: { en: "Apply online for RAMA or Mutuelle, any time of year" },
        path: "/services/health-facilities/become-a-partner",
      },
      {
        title: { en: "Check patient eligibility", rw: "Genzura ko umurwayi afite ubwishingizi" },
        description: { en: "By national ID or RSSB number" },
        path: "/services/health-facilities/check-eligibility",
      },
      {
        title: { en: "Record visits and vouchers" },
        description: { en: "Visits, vouchers and discharge, without paper" },
        path: "/services/health-facilities/visits-and-vouchers",
      },
      {
        title: { en: "Write ePrescriptions" },
        description: { en: "For RAMA patients, with no paper prescription" },
        path: "/services/health-facilities/eprescription",
      },
      {
        title: { en: "Dispense medicines" },
        description: { en: "Kwivuza stops the same product being dispensed twice" },
        path: "/services/health-facilities/dispense-medicines",
      },
      {
        title: { en: "Invoice RSSB", rw: "Saba kwishyurwa serivise z’ubuvuzi" },
        description: { en: "Month-end invoices and delivery notes" },
        path: "/services/health-facilities/invoice-rssb",
      },
    ],
    image: {
      src: "/images/people/vaccination-kigali.webp",
      width: 1920,
      height: 1282,
      alt: { en: "A health worker vaccinating a young man at a clinic in Kigali" },
    },
    hub: {
      meta: {
        title: { en: "For health facilities" },
        description: {
          en: "Become an RSSB partner, check patient cover, and record, prescribe and invoice in Kwivuza. For hospitals, clinics, pharmacies, health centres and health posts treating RAMA and Mutuelle de Santé patients.",
        },
      },
      hero: {
        eyebrow: { en: "For health facilities", rw: "Ibigo by’ubuvuzi" },
        // services/health-facilities.md › Summary.
        title: { en: "Treat RAMA and Mutuelle patients without paper" },
        lead: {
          en: "Kwivuza follows a patient from the eligibility check to your month-end invoice. Hospitals, clinics, pharmacies, health centres and health posts are now paid in weeks, where it once took months.",
        },
        tasksLabel: { en: "See your tasks" },
        image: {
          src: "/images/places/butaro-hospital.webp",
          width: 1920,
          height: 1280,
          alt: { en: "Butaro District Hospital’s low buildings on a green hillside in northern Rwanda" },
          credit: { en: "Photo: François Terrier, CC BY 2.0" },
        },
      },
      tasks: {
        heading: { en: "What your staff do in Kwivuza" },
        lead: { en: "Two have a full page today; the rest are on their way." },
        items: [
          { title: { en: "Become a partner facility", rw: "Uko waba umufatanyabikorwa" }, description: { en: "Apply online, open all year" }, path: "/services/health-facilities/become-a-partner" },
          { title: { en: "Check patient eligibility", rw: "Genzura ko umurwayi afite ubwishingizi" }, description: { en: "National ID or RSSB number" }, path: "/services/health-facilities/check-eligibility" },
          { title: { en: "Record visits and vouchers" }, description: { en: "The cashier’s screen" }, path: "/services/health-facilities/visits-and-vouchers" },
          { title: { en: "Write ePrescriptions" }, description: { en: "For RAMA, since October 2025" }, path: "/services/health-facilities/eprescription" },
          { title: { en: "Dispense medicines" }, description: { en: "With approvals and early refills" }, path: "/services/health-facilities/dispense-medicines" },
          { title: { en: "Invoice RSSB", rw: "Saba kwishyurwa serivise z’ubuvuzi" }, description: { en: "At the end of each month" }, path: "/services/health-facilities/invoice-rssb" },
          { title: { en: "Add practitioners" }, description: { en: "Your admin’s task" }, path: "/services/health-facilities/add-practitioners" },
          { title: { en: "Get support" }, description: { en: "Guides for facility staff" }, path: "/services/health-facilities/get-support" },
        ],
        link: { label: { en: "All services" }, path: "/services" },
      },
      schemes: {
        heading: { en: "The schemes your patients use" },
        lead: { en: "One partnership application covers either, or both" },
        schemeIds: ["medical", "mutuelle"],
      },
      portal: {
        heading: { en: "Your portal is Kwivuza" },
        // digital/kwivuza.md › What it is; Who uses it, and for what.
        body: {
          en: "The Intelligent Health Benefits System. Cashiers, doctors, pharmacists and accountants each work in their own screens, and two pharmacies can’t dispense the same product.",
        },
        figureId: "F-19",
        aboutLabel: { en: "About Kwivuza" },
        screen: browser(
          "/screens/kwivuza-voucher.webp",
          "Creating a voucher in Kwivuza: the four steps, then whether the patient is an in or out patient, in sample data",
          { x: 0.55, y: 0.45 },
          { x: 0.6, y: 0.45 },
          "kwivuza.rssb.rw",
        ),
      },
      changes: {
        heading: { en: "What’s changing for facilities" },
        lead: { en: "Recent changes to how you work with RSSB." },
        items: [
          {
            id: "applications",
            date: "8 Jul 2025",
            title: { en: "Partner applications open all year" },
            body: { en: "Online only, for every type of facility and pharmacy, in every district." },
            source: { en: "RSSB press release" },
            icon: "hospital",
          },
          {
            id: "eprescription",
            date: "Oct 2025",
            title: { en: "ePrescriptions for RAMA" },
            body: { en: "Doctors prescribe in Kwivuza; RAMA members no longer carry a paper prescription." },
            source: { en: "The New Times" },
            icon: "document-text",
          },
          {
            id: "mutuelle",
            date: "24 Feb 2026",
            title: { en: "Mutuelle de Santé pays for more care" },
            body: { en: "Cancer care, haemodialysis, kidney transplants, interventional cardiology and neurosurgery were added." },
            source: { en: "The New Times" },
            icon: "heart",
          },
        ],
      },
      proof: {
        kind: "figures",
        heading: { en: "Paid in weeks, not months" },
        lead: { en: "Since claims moved from paper to Kwivuza" },
        figureIds: ["F-19", "F-20"],
      },
      duties: {
        heading: { en: "Partnership and invoicing" },
        lead: { en: "What a partner agrees to, and how it is paid." },
        columns: [
          {
            id: "partner",
            heading: { en: "As a partner" },
            items: [
              { id: "contract", text: { en: "Sign your contract digitally" }, note: { en: "With the Medical Contracting and Medical Anti-Fraud policies attached" }, source: "services/health-facilities.md › Rules for partners; Partner application steps" },
              { id: "visit", text: { en: "Expect a field visit if you are a RAMA clinic or pharmacy" }, source: "services/health-facilities.md › Partner application steps" },
              { id: "levels", text: { en: "Work to the ministerial order on medical services by facility level" }, source: "services/health-facilities.md › Rules for partners" },
              { id: "check", text: { en: "Check each patient’s cover in Kwivuza" }, source: "services/health-facilities.md › Tasks" },
            ],
          },
          {
            id: "paid",
            heading: { en: "Getting paid" },
            items: [
              { id: "invoice", text: { en: "Invoice RSSB at the end of each month, in Kwivuza" }, note: { en: "By period, with revisions and delivery notes" }, source: "services/health-facilities.md › Tasks" },
              { id: "capitation", text: { en: "Health centres receive capitation vouchers monthly" }, source: "services/health-facilities.md › Tasks" },
              { id: "pharmacy", text: { en: "Pharmacies dispense with medical-advisor approvals where needed" }, source: "digital/kwivuza.md › Who uses it, and for what" },
              { id: "copay", text: { en: "RAMA members pay 15% of the bill; RSSB pays 85%" }, source: "schemes/medical-rama.md › Contribution and co-payment" },
            ],
          },
        ],
      },
      faq: {
        heading: { en: "Questions facilities ask" },
        items: [
          {
            id: "partner",
            question: { en: "Who can become a partner, and how?" },
            answer: { en: "Any facility or pharmacy, in any district, through the online application on Kwivuza. It has six parts and is the same for both schemes." },
          },
          {
            id: "not-verified",
            question: { en: "A patient’s cover can’t be verified" },
            answer: { en: "The patient can call RSSB free on 4044, or go to a branch, to sort it out." },
          },
          {
            id: "language",
            question: { en: "Which languages does Kwivuza use?" },
            answer: { en: "It opens in Kinyarwanda and also works in English." },
          },
          {
            id: "help",
            question: { en: "Is there a help centre for staff?" },
            answer: { en: "Yes, with guides, including one on ePrescriptions for pharmacies. Its public address is being confirmed; a chatbot and tickets are planned." },
            check: true,
            ref: "Q-75",
          },
        ],
      },
      support: [line4044, lineEmail],
      more: { heading: { en: "Keep exploring" }, audiencesLabel: { en: "Other audiences" } },
    },
  },
];

/* ---------- Words around the content (hubs and life-moment pages) ---------- */

export const audiencePageUi: AudiencePageUi = {
  breadcrumbHome: { en: "Home" },
  signInLabel: { en: "Sign in to" },
  momentsLabel: { en: "Stages of life" },
  previousLabel: { en: "Before this" },
  nextLabel: { en: "After this" },
  currentLabel: { en: "You are here" },
  stepLabel: { en: "Step" },
  storyHeading: { en: "A story from this moment" },
  otherAudiencesLabel: { en: "Other audiences" },
  lifeMomentsLabel: { en: "Moments in life" },
};
