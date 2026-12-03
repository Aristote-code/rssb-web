import type {
  Audience,
  CeoMessage,
  HelpTopic,
  Investment,
  Leader,
  LifeMoment,
  NewsItem,
  Portal,
  Publication,
  Scheme,
  SchemeGroupInfo,
  Service,
  Story,
} from "@/content/types";

/*
 * Card-level content for the homepage (T2), from rssb-web-research/content/topics/**. Later tasks
 * add the page-level fields (T3 schemes, T4 portals, T5 audiences and services, T6 stories and
 * investment, T7 news, leadership, publications, help).
 */

export const schemeGroups: SchemeGroupInfo[] = [
  { id: "retirement-and-savings", name: { en: "Retirement and savings" } },
  { id: "health", name: { en: "Health" } },
  { id: "family-and-work", name: { en: "Family and work" } },
];

// schemes/*.md › Summary. `outcome` is one line of what you get.
export const schemes: Scheme[] = [
  {
    id: "pension",
    slug: "pension",
    name: { en: "Pension", rw: "Pansiyo" },
    group: "retirement-and-savings",
    summary: {
      en: "If you work for a salary in Rwanda, you and your employer save part of your pay with RSSB every month. After 15 years of contributions, it becomes a monthly pension for life from 60.",
    },
    outcome: { en: "A monthly pension for life from 60, and cover for your family" },
    pictogram: "pension",
    figureIds: ["F-14", "F-21"],
    check: false,
  },
  {
    id: "ejoheza",
    slug: "ejoheza",
    name: { en: "EjoHeza", rw: "EjoHeza" },
    group: "retirement-and-savings",
    summary: { en: "A voluntary savings plan for everyone, especially people without a salaried job. Save any amount, whenever you like, by phone." },
    outcome: { en: "Save any amount, any time, for a pension from 55" },
    pictogram: "ejoheza",
    figureIds: ["F-16", "F-17"],
    check: false,
  },
  {
    id: "medical",
    slug: "medical",
    name: { en: "Medical scheme (RAMA)", rw: "RAMA" },
    group: "health",
    summary: { en: "Health insurance for employees and their families. You and your employer each pay 7.5% of your basic salary." },
    outcome: { en: "RSSB pays 85% of your care and medicines; you pay 15%" },
    pictogram: "medical",
    figureIds: ["F-20"],
    check: false,
  },
  {
    id: "mutuelle",
    slug: "mutuelle",
    name: { en: "Mutuelle de Santé", rw: "Ubwisungane mu kwivuza (Mituweli)" },
    group: "health",
    summary: {
      en: "Rwanda's solidarity health insurance. Every household pays a yearly contribution per person, set by its income category; the poorest pay nothing.",
    },
    outcome: { en: "Care from Rwf 200 a visit at public health centres" },
    pictogram: "mutuelle",
    figureIds: ["F-10", "F-12"],
    check: false,
  },
  {
    id: "maternity-leave",
    slug: "maternity-leave",
    name: { en: "Maternity leave", rw: "Ikiruhuko cyo kubyara" },
    group: "family-and-work",
    summary: { en: "New mothers get 14 weeks of leave on full salary. RSSB reimburses the employer for the last 8 weeks." },
    outcome: { en: "14 weeks of leave on full salary when you have a baby" },
    pictogram: "maternity-leave",
    figureIds: ["F-15"],
    check: false,
  },
  {
    id: "occupational-hazards",
    slug: "occupational-hazards",
    name: { en: "Occupational hazards", rw: "Ibyago bikomoka ku kazi" },
    group: "family-and-work",
    summary: { en: "If you are hurt at work, or your job makes you ill, RSSB pays for your treatment and replaces your income." },
    outcome: { en: "Treatment and income if you are hurt at work" },
    pictogram: "occupational-hazards",
    figureIds: ["F-14"],
    check: false,
  },
];

// digital/*.md › Summary and Facts. Screens: docs/ASSETS.md › Slots (design-system example screens).
export const portals: Portal[] = [
  {
    id: "imisanzu",
    slug: "imisanzu",
    name: "Imisanzu",
    promise: { en: "Contribution transparency, secure future" },
    audience: { en: "Members, pensioners and survivors" },
    summary: {
      en: "See every contribution, employer by employer and year by year. Apply for a pension, download certificates, and get an alert when an employer misses a payment.",
    },
    url: "https://imisanzu.rssb.rw",
    screens: [
      {
        frame: "browser",
        address: "imisanzu.rssb.rw",
        image: {
          src: "/screens/imisanzu-life-certificate.webp",
          width: 1920,
          height: 1200,
          alt: { en: "Imisanzu on a computer: the page for sending your yearly life certificate" },
        },
      },
      {
        frame: "phone",
        image: {
          src: "/screens/imisanzu-home-phone.webp",
          width: 780,
          height: 1688,
          alt: { en: "Imisanzu on a phone: a member’s home screen with their RSSB number and pension savings" },
        },
      },
    ],
    figureIds: [],
    check: false,
  },
  {
    id: "ishema",
    slug: "ishema",
    name: "Ishema",
    promise: { en: "Zero paper, zero trip" },
    audience: { en: "Employers" },
    summary: {
      en: "Upload your payroll once. Ishema works out what is due for each scheme and PAYE, issues one invoice, and lets you pay by bank or mobile money.",
    },
    url: "https://ishema.rssb.rw",
    screens: [
      {
        frame: "browser",
        address: "ishema.rssb.rw",
        image: {
          src: "/screens/ishema-dashboard.webp",
          width: 1920,
          height: 1200,
          alt: { en: "Ishema’s employer dashboard: employees declared, contributions paid by month and recent declarations" },
        },
      },
    ],
    figureIds: ["F-18"],
    check: false,
  },
  {
    id: "kwivuza",
    slug: "kwivuza",
    name: "Kwivuza",
    promise: { en: "Intelligent Health Benefits System" },
    audience: { en: "Health facilities" },
    summary: {
      en: "Check eligibility, record care, prescribe and invoice RSSB on one platform, with no paper. Every facility treating Mutuelle or RAMA patients uses it.",
    },
    url: "https://kwivuza.rssb.rw",
    screens: [
      {
        frame: "browser",
        address: "kwivuza.rssb.rw",
        image: {
          src: "/screens/kwivuza-voucher.webp",
          width: 1320,
          height: 792,
          alt: { en: "Kwivuza creating a patient voucher: the patient is shown as eligible and the visit type is chosen" },
        },
      },
    ],
    figureIds: ["F-19"],
    check: false,
  },
  {
    id: "ejoheza",
    slug: "ejoheza",
    name: "EjoHeza",
    promise: { en: "Save any amount, any time" },
    audience: { en: "Savers, at home and abroad" },
    summary: {
      en: "Open an account with a phone number, save any amount, check your balance and claim benefits. Anyone can do the same by USSD with *506#.",
    },
    url: "https://ejoheza.rssb.rw",
    screens: [
      {
        frame: "browser",
        address: "ejoheza.rssb.rw",
        image: {
          src: "/screens/ejoheza-live-landing.webp",
          width: 1920,
          height: 1200,
          alt: { en: "The EjoHeza website’s home page" },
        },
      },
      {
        frame: "phone",
        image: {
          src: "/screens/ejoheza-saving-phone.webp",
          width: 780,
          height: 1688,
          alt: { en: "EjoHeza on a phone: saving an amount by mobile money" },
        },
      },
    ],
    figureIds: ["F-16"],
    check: false,
  },
];

// services/*.md › Tasks. Photos: docs/ASSETS.md › Audience tab.
export const audiences: Audience[] = [
  {
    id: "individuals",
    slug: "individuals",
    name: { en: "Individuals", rw: "Abantu ku giti cyabo" },
    tabLabel: { en: "Individuals", rw: "Abantu ku giti cyabo" },
    hubLabel: { en: "individuals and members" },
    summary: { en: "Most things a member needs can now be done online, with no paper and no trip to a branch." },
    serviceIds: [],
    portalId: "imisanzu",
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
  },
  {
    id: "employers",
    slug: "employers",
    name: { en: "Employers", rw: "Abakoresha" },
    tabLabel: { en: "Employers", rw: "Abakoresha" },
    hubLabel: { en: "employers" },
    summary: { en: "Employers register, declare and pay every RSSB contribution, with PAYE, in one place: Ishema." },
    serviceIds: [],
    portalId: "ishema",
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
  },
  {
    id: "health-facilities",
    slug: "health-facilities",
    name: { en: "Health facilities", rw: "Ibigo by’ubuvuzi" },
    tabLabel: { en: "Health facilities", rw: "Ibigo by’ubuvuzi" },
    hubLabel: { en: "health facilities" },
    summary: { en: "Every facility that treats Mutuelle or RAMA patients works through Kwivuza, without paper." },
    serviceIds: [],
    portalId: "kwivuza",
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
  },
];

// services/individuals.md › Life moments. Next steps are the P1 or P2 service pages in sitemap.json.
export const lifeMoments: LifeMoment[] = [
  {
    id: "starting-work",
    slug: "starting-work",
    icon: "briefcase",
    title: { en: "Starting work" },
    schemes: [{ en: "Pension" }, { en: "Medical scheme (RAMA)" }, { en: "Occupational hazards" }],
    nextStep: { label: { en: "Get an RSSB number" }, path: "/services/individuals/get-rssb-number" },
    check: false,
  },
  {
    id: "having-a-baby",
    slug: "having-a-baby",
    icon: "heart",
    title: { en: "Having a baby" },
    schemes: [{ en: "Maternity leave" }, { en: "Mutuelle de Santé or RAMA for the newborn" }],
    nextStep: { label: { en: "See what maternity leave pays" }, path: "/schemes/maternity-leave" },
    check: false,
  },
  {
    id: "hurt-at-work",
    slug: "hurt-at-work",
    icon: "health",
    title: { en: "Hurt at work" },
    schemes: [{ en: "Occupational hazards" }],
    nextStep: { label: { en: "Declare a work accident" }, path: "/services/individuals/declare-a-work-accident" },
    check: false,
  },
  {
    id: "saving-on-your-own",
    slug: "saving-on-your-own",
    icon: "wallet-money",
    title: { en: "Saving on your own" },
    schemes: [{ en: "EjoHeza" }, { en: "Voluntary pension" }],
    nextStep: { label: { en: "Open an EjoHeza account" }, path: "/services/individuals/save-with-ejoheza" },
    check: false,
  },
  {
    id: "retiring",
    slug: "retiring",
    icon: "calendar-tick",
    title: { en: "Retiring" },
    schemes: [{ en: "Pension" }, { en: "RAMA, kept after you retire" }],
    nextStep: { label: { en: "Apply for a pension", rw: "Saba pansiyo iyo ari yo yose" }, path: "/services/individuals/apply-old-age-pension" },
    check: false,
  },
  {
    id: "losing-a-loved-one",
    slug: "losing-a-loved-one",
    icon: "people",
    title: { en: "Losing a loved one" },
    schemes: [{ en: "Survivors’ pension" }, { en: "EjoHeza life insurance" }, { en: "Occupational hazards for survivors" }],
    nextStep: { label: { en: "Apply for a survivors’ pension" }, path: "/services/individuals/apply-survivors-pension" },
    check: false,
  },
];

// TODO(T5): every P1 service page in sitemap.json, from topics/services/*.md.
export const services: Service[] = [];

// stories.md: only RSSB-published stories (S-10, S-11) and a company fact (S-13). First names only,
// as given there. No quotes: none is published for these people.
export const stories: Story[] = [
  {
    id: "S-11",
    slug: "pierre-celestin",
    title: { en: "Meet Pierre Celestin" },
    summary: { en: "Pierre Celestin, a retired NGO worker, receives his pension every month" },
    topic: { en: "Pension" },
    who: { en: "Pierre Celestin" },
    role: { en: "Retired NGO worker" },
    date: "11 Feb 2025",
    source: { en: "RSSB video" },
    figureIds: [],
    videoId: "wY-q77l9OB4",
    videoTitle: "Meet Pierre Celestin, a retired NGO worker receiving his monthly pension",
    poster: {
      // The YouTube poster without its letterbox bars (cropped from posters/wY-q77l9OB4.webp).
      src: "/posters/wY-q77l9OB4-card.webp",
      width: 1280,
      height: 608,
      alt: { en: "Pierre Celestin outdoors, looking into the distance" },
    },
    check: false,
  },
  {
    id: "S-10",
    slug: "kankindi",
    title: { en: "Meet Kankindi" },
    summary: { en: "Kankindi, a retired teacher, is benefiting from her pension" },
    topic: { en: "Pension" },
    who: { en: "Kankindi" },
    role: { en: "Retired teacher" },
    date: "11 Feb 2025",
    source: { en: "RSSB video" },
    figureIds: [],
    videoId: "ztOBk10428I",
    videoTitle: "Meet Kankindi, a retired teacher who is benefiting from her pension",
    poster: {
      // The YouTube poster without its branded frame (cropped from posters/ztOBk10428I.webp).
      src: "/posters/ztOBk10428I-card.webp",
      width: 1200,
      height: 650,
      alt: { en: "Kankindi, in glasses, listening during her interview" },
    },
    check: false,
  },
  {
    id: "S-13",
    slug: "inyange-industries",
    title: { en: "Inyange Industries" },
    summary: { en: "Inyange Industries, an RSSB portfolio company, more than doubled its revenue in four years" },
    topic: { en: "Investment" },
    who: { en: "Inyange Industries" },
    role: { en: "Food and beverages" },
    date: "2025",
    source: { en: "IGIHE" },
    figureIds: ["S-13"],
    logo: { src: "/images/portfolio/inyange.webp", width: 228, height: 200, alt: { en: "" } },
    check: true,
  },
];

// investment.md › Portfolio (public information only). Logos: public/images/portfolio/ (CREDITS.md).
export const investment: Investment = {
  allocation: [],
  companies: [
    {
      id: "inyange",
      slug: "inyange-industries",
      name: "Inyange Industries",
      sector: { en: "Food and beverages" },
      summary: { en: "Co-investor since 2014" },
      logo: { src: "/images/portfolio/inyange.webp", width: 228, height: 200, alt: { en: "Inyange Industries" } },
      check: false,
    },
    {
      id: "bank-of-kigali",
      slug: "bank-of-kigali",
      name: "Bank of Kigali",
      sector: { en: "Financial services" },
      summary: { en: "In the portfolio through BK Group" },
      logo: { src: "/images/portfolio/bank-of-kigali.svg", width: 81, height: 41, alt: { en: "Bank of Kigali" } },
      check: false,
    },
    {
      id: "mtn-rwanda",
      slug: "mtn-rwanda",
      name: "MTN Rwanda",
      sector: { en: "Telecoms" },
      summary: { en: "Named in the portfolio" },
      logo: { src: "/images/portfolio/mtn-rwanda.svg", width: 81, height: 40, alt: { en: "MTN Rwanda" } },
      check: false,
    },
    {
      id: "zipline",
      slug: "zipline",
      name: "Zipline",
      sector: { en: "Drone logistics" },
      summary: { en: "Investor since 2016" },
      logo: { src: "/images/portfolio/zipline.svg", width: 81, height: 41, alt: { en: "Zipline" } },
      check: false,
    },
    {
      id: "katapult",
      slug: "katapult-africa",
      name: "Katapult Africa",
      sector: { en: "Venture capital" },
      summary: { en: "Co-lead investor since 2022" },
      logo: { src: "/images/portfolio/katapult.webp", width: 424, height: 200, alt: { en: "Katapult Africa" } },
      check: false,
    },
    {
      id: "tdb",
      slug: "tdb",
      name: "Trade and Development Bank",
      sector: { en: "Development finance" },
      summary: { en: "Named in the portfolio" },
      logo: { src: "/images/portfolio/tdb.webp", width: 271, height: 186, alt: { en: "Trade and Development Bank" } },
      check: false,
    },
  ],
};

// about.md › Member-first culture: the CEO's line "Ni mwe tubereyeho!" ("We exist for you!"); the
// "!" is dropped per BRIEF §4. Title in Kinyarwanda from rssb.rw/rw ("Umuyobozi Mukuru").
export const ceoMessage: CeoMessage = {
  quote: { text: "Ni mwe tubereyeho", lang: "rw" },
  translation: { en: "We exist for you" },
  name: "Regis Rugemanshuro",
  role: { en: "Chief Executive Officer", rw: "Umuyobozi Mukuru" },
  portrait: {
    src: "/images/leadership/regis-rugemanshuro.webp",
    width: 1080,
    height: 1098,
    alt: { en: "Regis Rugemanshuro, RSSB’s Chief Executive Officer" },
  },
  source: { en: "RSSB, Customer Service Week" },
  check: false,
};

// TODO(T7): board and senior management from topics/about.md.
export const leadership: Leader[] = [];

// news-timeline.md, rows marked ✓, newest first. Headlines in our words.
export const news: NewsItem[] = [
  {
    id: "2026-11-pension-oh-separate",
    slug: "pension-and-work-injury-declared-separately",
    title: { en: "Employers now declare pension and work-injury cover separately" },
    summary: { en: "From the November 2026 declaration, each has its own payment number and receipt." },
    date: "Nov 2026",
    sortDate: "2026-11",
    source: "Ishema",
    check: false,
  },
  {
    id: "2026-09-financial-statements",
    slug: "financial-statements-2024-25",
    title: { en: "Financial statements for 2024/25 are published" },
    summary: { en: "The accounts for the year to June 2025, the first to receive an unqualified audit opinion." },
    date: "Sep 2026",
    sortDate: "2026-09-30",
    source: "rssb.rw publications",
    check: false,
  },
  {
    id: "2026-09-bkgi",
    slug: "rssb-buys-bk-general-insurance",
    title: { en: "RSSB buys BK General Insurance" },
    summary: { en: "The insurer will be combined with SONARWA General." },
    date: "1 Sep 2026",
    sortDate: "2026-09-01",
    source: "The New Times",
    check: false,
  },
  {
    id: "2026-06-assets",
    slug: "assets-reach-rwf-3-9-trillion",
    title: { en: "Assets reach Rwf 3.9 trillion" },
    summary: { en: "The return for the year to June 2026 was 12.8%." },
    date: "30 Jun 2026",
    sortDate: "2026-06-30",
    source: "IGIHE",
    check: false,
  },
];

// TODO(T7): reports, statements and laws from topics/laws-and-publications.md.
export const publications: Publication[] = [];

// TODO(T7): answers by scheme from topics/faq.md.
export const helpTopics: HelpTopic[] = [];
