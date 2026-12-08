import type { ChipGroup, FaqItem, ProductScreen, Service, ServicePageUi, ServicesOverview, SupportLine } from "@/content/types";
import { videos } from "./portals";

/*
 * Every task in services/{individuals,employers,health-facilities}.md › Tasks, with its sitemap path,
 * and the 17 P1 service pages (SITEMAP T3). Facts come only from rssb-web-research/content/topics:
 * each step keeps its source (topic file › heading) in `source`, and each page lists its sources.
 * Where the library has only a short answer, the page says only that and the gap is listed in
 * docs/CONTENT-TODO.md. Nothing here is invented: no fee, deadline, time or document name that the
 * library does not give.
 *
 * Kinyarwanda: only the task names and lines RSSB publishes on rssb.rw/rw for the same task
 * (TRANSLATION.md › Services). Everything else falls back to English.
 */

/* ---------- Shared ---------- */

const W = 1920;
const H = 1200;

function browser(src: string, alt: string, address: string, focus: { x: number; y: number }, focusSmall?: { x: number; y: number }, size = { width: W, height: H }, zoom?: number): ProductScreen {
  return { frame: "browser", address, focus, focusSmall, zoom, image: { src, width: size.width, height: size.height, alt: { en: alt } } };
}

function phone(src: string, alt: string, focus = { x: 0.5, y: 0 }): ProductScreen {
  return { frame: "phone", focus, image: { src, width: 780, height: 1688, alt: { en: alt } } };
}

const IMISANZU = "https://imisanzu.rssb.rw";
const ISHEMA = "https://ishema.rssb.rw";
const KWIVUZA = "https://kwivuza.rssb.rw";
const EJOHEZA = "https://ejoheza.rssb.rw";
const IREMBO = "https://irembo.gov.rw";

// contact.md › Facts.
const line4044: SupportLine = { id: "4044", label: { en: "RSSB’s free line, for every scheme" }, value: { en: "4044" }, href: "tel:4044" };
const lineEmail: SupportLine = { id: "email", label: { en: "Write to RSSB" }, value: { en: "info@rssb.rw" }, href: "mailto:info@rssb.rw" };
const line5006: SupportLine = { id: "5006", label: { en: "EjoHeza’s free line" }, value: { en: "5006" }, href: "tel:5006" };

/* ---------- FAQ answers shared by several pages (faq.md questions; answers from the scheme files) ---------- */

const faqSeveralNumbers: FaqItem = {
  id: "several-numbers",
  question: { en: "I have more than one RSSB number" },
  answer: { en: "Your contributions should all sit under one number. Merge your numbers in Imisanzu with the claim button, or ask at a branch." },
};
const faqChangeJobs: FaqItem = {
  id: "change-jobs",
  question: { en: "What happens to my number when I change jobs?" },
  answer: { en: "Nothing changes. Your contributions stay under the same RSSB number from one employer to the next." },
};
const faqMissing: FaqItem = {
  id: "missing",
  question: { en: "Contributions from a past employer are missing" },
  answer: { en: "Ask that employer first. If it isn’t put right, file a claim with the claim button in Imisanzu, or at a branch." },
};
const faqEtax: FaqItem = {
  id: "etax",
  question: { en: "Does Ishema replace RRA’s eTax?" },
  answer: { en: "No. Ishema collects payroll taxes only: PAYE and the RSSB contributions. Other taxes stay on eTax, and your old records are kept." },
};

/* ---------- Banks and mobile money (services/employers.md › Payment channels) ---------- */

const paymentGroups: ChipGroup[] = [
  {
    id: "banks",
    label: { en: "Banks listed in Ishema" },
    chips: [
      { label: { en: "Bank of Kigali" } },
      { label: { en: "Equity" } },
      { label: { en: "BPR" } },
      { label: { en: "I&M" } },
      { label: { en: "Access" } },
      { label: { en: "Ecobank" } },
      { label: { en: "Bank of Africa" } },
      { label: { en: "GT Bank" } },
      { label: { en: "Zigama CSS" } },
      { label: { en: "NCBA" } },
    ],
  },
  { id: "mobile", label: { en: "Mobile money" }, chips: [{ label: { en: "MTN MoMo" } }, { label: { en: "Airtel Money" } }] },
];

/* ---------- The services ---------- */

export const services: Service[] = [
  /* ===== Individuals ===== */
  {
    id: "get-rssb-number",
    slug: "get-rssb-number",
    audience: "individuals",
    title: { en: "Get an RSSB number", rw: "Tunga nomero yawe ya RSSB" },
    summary: { en: "Your member number for life, created by your employer in Ishema" },
    priority: "P1",
    portalId: "ishema",
    schemeIds: ["pension", "occupational-hazards"],
    check: false,
    source: "services/individuals.md › Tasks",
    page: {
      meta: {
        title: { en: "Get an RSSB number" },
        description: { en: "Your RSSB number is your member number for life. Your employer creates it in Ishema; if you join on your own, you register at an RSSB branch." },
      },
      // rw: RSSB’s own line from rssb.rw/rw/get-rssb-number.
      outcome: {
        en: "It is your member number for life: every contribution you make is recorded under it, whoever you work for.",
        rw: "Iyi nomero ni yo ikuranga mu buryo bwihariye, igufasha kubona serivisi za RSSB no guhabwa inyungu wemererwa n’ubwishingizi mu buzima bwawe bwose.",
      },
      primary: {
        kind: "place",
        label: { en: "Working for an employer?" },
        text: { en: "You don’t need to do anything. Your employer creates your number in Ishema when they register you." },
      },
      secondary: {
        kind: "place",
        label: { en: "Joining on your own?" },
        text: { en: "Register at an RSSB branch to get your number." },
        link: { label: { en: "Contact RSSB" }, path: "/contact" },
      },
      glance: [
        { id: "where", label: { en: "Where" }, value: { en: "Your employer, in Ishema, or an RSSB branch" }, source: "services/individuals.md › Tasks" },
        { id: "who", label: { en: "Who" }, value: { en: "Every employee, and anyone joining the voluntary pension" }, source: "services/individuals.md › Tasks; schemes/pension.md › Voluntary pension" },
        { id: "need", label: { en: "You need" }, value: { en: "Your national ID" }, source: "digital/ishema.md › Features" },
      ],
      before: {
        heading: { en: "Before you start" },
        items: [
          { id: "id", text: { en: "Your national ID" }, note: { en: "Ishema uses it to find the number you already have" }, source: "digital/ishema.md › Features" },
          { id: "old", text: { en: "Any RSSB number you were given before" }, note: { en: "You keep one number for life" }, source: "services/individuals.md › Tasks" },
        ],
      },
      steps: {
        heading: { en: "How you get it" },
        channels: [
          {
            id: "employer",
            label: { en: "Through your employer" },
            steps: [
              {
                id: "register",
                title: { en: "Your employer registers you in Ishema" },
                body: { en: "It is part of taking you on. Employers do it in Ishema, RSSB’s platform for employers." },
                source: "services/individuals.md › Tasks; services/employers.md › Tasks",
              },
              {
                id: "match",
                title: { en: "Your national ID finds your number" },
                body: { en: "Ishema matches your ID to the RSSB number you already have, or creates one if you are new." },
                source: "digital/ishema.md › Features",
              },
              {
                id: "keep",
                title: { en: "Keep the same number for life" },
                body: { en: "When you change jobs, your contributions stay under the same number." },
                source: "schemes/pension.md › Rules members often ask about",
              },
            ],
            visual: {
              kind: "image",
              image: { src: "/images/stories/rssb-member-card.webp", width: 1600, height: 1067, alt: { en: "An RSSB member card showing a sample RSSB number, the member’s name and Active member" } },
            },
          },
          {
            id: "branch",
            label: { en: "On your own" },
            steps: [
              {
                id: "branch",
                title: { en: "Register at an RSSB branch" },
                body: { en: "If you are joining the voluntary pension and have never had a number, a branch registers you and gives you one." },
                link: { label: { en: "Contact RSSB" }, path: "/contact" },
                source: "services/individuals.md › Tasks; schemes/pension.md › Voluntary pension",
                check: true,
                ref: "Q-02",
              },
              {
                id: "save",
                title: { en: "Then choose how much to save" },
                body: { en: "The voluntary pension is 12% of a salary you choose, paid each month." },
                link: { label: { en: "About the pension" }, path: "/schemes/pension" },
                source: "schemes/pension.md › Voluntary pension",
              },
            ],
            note: { text: { en: "The list of branches and their hours is not published yet. Call 4044, free, to find the nearest." }, check: true, ref: "Q-02" },
          },
        ],
      },
      next: {
        heading: { en: "After you have it" },
        items: [
          {
            id: "see",
            title: { en: "See your contributions" },
            body: { en: "Sign in to Imisanzu to see every contribution paid under your number." },
            link: { label: { en: "Check my contributions" }, path: "/services/individuals/check-contributions" },
            source: "services/individuals.md › Tasks",
          },
          {
            id: "merge",
            title: { en: "Several numbers? Merge them" },
            body: { en: "If you were given more than one number, merge them in Imisanzu with the claim button." },
            source: "schemes/pension.md › Rules members often ask about",
          },
        ],
      },
      faq: [faqChangeJobs, faqSeveralNumbers],
      support: [line4044, lineEmail],
      related: { schemeIds: ["pension"], portalId: "ishema", serviceIds: ["check-contributions", "save-with-ejoheza"], lifeMomentIds: ["starting-work"] },
      sources: ["services/individuals.md › Tasks", "digital/ishema.md › Features", "schemes/pension.md › Voluntary pension; Rules members often ask about", "contact.md › Gaps"],
    },
  },
  {
    id: "check-contributions",
    slug: "check-contributions",
    audience: "individuals",
    title: { en: "Check my contributions", rw: "Reba imisanzu yawe" },
    summary: { en: "Every employer and every year, with an alert if a payment is missing", rw: "Genzura uko imisanzu yawe itangwa" },
    priority: "P1",
    portalId: "imisanzu",
    schemeIds: ["pension"],
    check: false,
    source: "services/individuals.md › Tasks",
    page: {
      meta: {
        title: { en: "Check my contributions" },
        description: { en: "See every pension contribution your employers paid, year by year, on Imisanzu, and report one that is missing." },
      },
      outcome: { en: "See what each employer has paid into your pension, year by year, and spot a month that was never paid." },
      primary: { kind: "portal", label: { en: "Go to Imisanzu" }, url: IMISANZU, host: "imisanzu.rssb.rw" },
      glance: [
        { id: "where", label: { en: "Where" }, value: { en: "Imisanzu, online" }, note: { en: "On a computer or in a phone’s browser" }, source: "services/individuals.md › Tasks" },
        { id: "who", label: { en: "Who" }, value: { en: "Members, pensioners and survivors" }, source: "digital/imisanzu.md › What it is" },
        { id: "need", label: { en: "Sign in with" }, value: { en: "Your phone number, email, national ID or passport" }, source: "digital/imisanzu.md › What it is" },
      ],
      before: {
        heading: { en: "Before you start" },
        items: [
          { id: "sign-in", text: { en: "Your phone number, email, national ID or passport, to sign in" }, source: "digital/imisanzu.md › What it is" },
          { id: "abroad", text: { en: "Living abroad? Your consular card works too" }, source: "digital/imisanzu.md › What it is" },
        ],
      },
      steps: {
        heading: { en: "Steps" },
        channels: [
          {
            id: "online",
            label: { en: "Online" },
            steps: [
              { id: "sign-in", title: { en: "Sign in to Imisanzu" }, body: { en: "Use your phone number, email, national ID or passport." }, source: "digital/imisanzu.md › What it is" },
              {
                id: "record",
                title: { en: "Open your contributions" },
                body: { en: "They are laid out by employer and by year, with your salary breakdown and graphs." },
                source: "digital/imisanzu.md › Features",
              },
              {
                id: "health",
                title: { en: "Look at your contribution health" },
                body: { en: "It covers the last 12 months and flags any month an employer did not pay." },
                source: "digital/imisanzu.md › Features",
              },
              {
                id: "report",
                title: { en: "Report a missing payment" },
                body: { en: "Ask the employer first. If it isn’t put right, use the claim button in Imisanzu." },
                source: "schemes/pension.md › Rules members often ask about; services/individuals.md › Tasks",
              },
            ],
            visual: {
              kind: "screen",
              screen: phone("/screens/imisanzu-pension-statement-phone.webp", "Imisanzu on a phone: contributions listed month by month, with the employer and the amount paid, in sample data"),
            },
          },
        ],
      },
      next: {
        heading: { en: "What happens next" },
        items: [
          {
            id: "alert",
            title: { en: "You are told when a payment is missed" },
            body: { en: "Imisanzu alerts you when an employer misses a payment, so you don’t find out only at retirement." },
            source: "digital/imisanzu.md › The problem it solved",
          },
          {
            id: "claim",
            title: { en: "A claim goes to RSSB" },
            body: { en: "You can also file it at a branch. The same claim button merges several RSSB numbers." },
            source: "services/individuals.md › Tasks",
          },
        ],
      },
      faq: [
        faqMissing,
        faqSeveralNumbers,
        {
          id: "phone-numbers",
          question: { en: "Phone numbers on my account aren’t mine" },
          answer: { en: "Dial *125# to remove phone numbers registered in your name that aren’t yours." },
        },
        { id: "birth-date", question: { en: "My date of birth is wrong" }, answer: { en: "Correct it with a claim in Imisanzu" } },
        {
          id: "ussd",
          question: { en: "Can I check by USSD?" },
          answer: { en: "No code for Imisanzu has been published. Open imisanzu.rssb.rw in your phone’s browser, or call 4044." },
          check: true,
          ref: "Q-76",
        },
      ],
      support: [line4044, lineEmail],
      related: { schemeIds: ["pension"], portalId: "imisanzu", serviceIds: ["download-contribution-record", "apply-old-age-pension", "report-missing-contributions"] },
      sources: ["services/individuals.md › Tasks", "digital/imisanzu.md › What it is; Features; The problem it solved", "schemes/pension.md › Rules members often ask about", "digital/ussd.md › Codes and lines; Gaps", "faq.md › Pension"],
    },
  },
  {
    id: "report-missing-contributions",
    slug: "report-missing-contributions",
    audience: "individuals",
    title: { en: "Report missing contributions" },
    summary: { en: "Or merge several RSSB numbers, with the claim button in Imisanzu" },
    priority: "P2",
    portalId: "imisanzu",
    schemeIds: ["pension"],
    check: false,
    source: "services/individuals.md › Tasks",
  },
  {
    id: "download-contribution-record",
    slug: "download-contribution-record",
    audience: "individuals",
    title: { en: "Download a contribution record or certificate" },
    summary: { en: "An official, shareable report of your contributions, or your pension certificate" },
    priority: "P1",
    portalId: "imisanzu",
    schemeIds: ["pension"],
    check: false,
    source: "services/individuals.md › Tasks",
    page: {
      meta: {
        title: { en: "Download a contribution record or certificate" },
        description: { en: "Download an official, shareable report of your RSSB contributions, or your pension certificate, from Imisanzu." },
      },
      outcome: { en: "Get an official report of your contributions, or your pension certificate, that you can share." },
      primary: { kind: "portal", label: { en: "Go to Imisanzu" }, url: IMISANZU, host: "imisanzu.rssb.rw" },
      glance: [
        { id: "where", label: { en: "Where" }, value: { en: "Imisanzu, online" }, source: "services/individuals.md › Tasks" },
        { id: "who", label: { en: "Who" }, value: { en: "Members, pensioners and survivors" }, source: "digital/imisanzu.md › What it is" },
        { id: "need", label: { en: "You get" }, value: { en: "A contribution report or a pension certificate" }, source: "digital/imisanzu.md › Features" },
      ],
      steps: {
        heading: { en: "Steps" },
        channels: [
          {
            id: "online",
            label: { en: "Online" },
            steps: [
              { id: "sign-in", title: { en: "Sign in to Imisanzu" }, body: { en: "Use your phone number, email, national ID or passport." }, source: "digital/imisanzu.md › What it is" },
              { id: "choose", title: { en: "Choose a contribution report or a pension certificate" }, source: "digital/imisanzu.md › Features" },
              { id: "download", title: { en: "Download it" }, body: { en: "It is an official document you can share." }, source: "services/individuals.md › Tasks; digital/imisanzu.md › Features" },
            ],
            visual: {
              kind: "screen",
              screen: phone("/screens/imisanzu-pension-statement-phone.webp", "Imisanzu on a phone: a year of contributions and a button to download the year’s statement as a PDF, in sample data", { x: 0.5, y: 1 }),
            },
          },
        ],
      },
      next: {
        heading: { en: "Sharing it with a bank" },
        items: [
          {
            id: "bank",
            title: { en: "Or let a bank see your record" },
            body: { en: "“Share information with banks” in Imisanzu needs your consent, lasts one month and can be withdrawn." },
            source: "digital/imisanzu.md › Features; services/individuals.md › Tasks",
          },
        ],
      },
      faq: [faqMissing],
      support: [line4044, lineEmail],
      related: { schemeIds: ["pension"], portalId: "imisanzu", serviceIds: ["check-contributions", "apply-old-age-pension", "share-data-with-bank"] },
      sources: ["services/individuals.md › Tasks", "digital/imisanzu.md › What it is; Features"],
    },
  },
  {
    id: "estimate-pension",
    slug: "estimate-pension",
    audience: "individuals",
    title: { en: "Estimate my pension" },
    summary: { en: "The public calculator in Imisanzu, no sign-in needed" },
    priority: "P2",
    portalId: "imisanzu",
    schemeIds: ["pension"],
    check: false,
    source: "services/individuals.md › Tasks",
  },
  {
    id: "apply-old-age-pension",
    slug: "apply-old-age-pension",
    audience: "individuals",
    title: { en: "Apply for an old-age pension" },
    summary: { en: "Online in Imisanzu or at a branch, and follow it as it moves" },
    priority: "P1",
    portalId: "imisanzu",
    schemeIds: ["pension", "medical"],
    check: false,
    source: "services/individuals.md › Tasks",
    page: {
      meta: {
        title: { en: "Apply for an old-age pension" },
        description: { en: "From 60, with 15 years of contributions, RSSB pays a pension every month for life. Apply online in Imisanzu or at a branch, and follow your application." },
      },
      outcome: { en: "From 60, 15 years of contributions become a pension paid every month for life. Apply online and follow it as it moves." },
      primary: { kind: "portal", label: { en: "Apply in Imisanzu" }, url: IMISANZU, host: "imisanzu.rssb.rw" },
      glance: [
        { id: "where", label: { en: "Where" }, value: { en: "Imisanzu, or an RSSB branch" }, source: "services/individuals.md › Tasks; schemes/pension.md › How to apply" },
        { id: "who", label: { en: "Who" }, value: { en: "Members aged 60 or over" }, note: { en: "Under 15 years of contributions: a one-time lump sum instead" }, source: "schemes/pension.md › What you get" },
        { id: "when", label: { en: "When" }, value: { en: "Within 6 months of turning eligible" }, note: { en: "Then you are paid from the month you became eligible" }, source: "schemes/pension.md › What you get" },
      ],
      before: {
        heading: { en: "What you need" },
        lead: { en: "The same documents online and at a branch." },
        items: [
          { id: "alive", text: { en: "A certificate of being alive" }, note: { en: "From Irembo" }, source: "schemes/pension.md › Documents" },
          { id: "letter", text: { en: "The letter ending your work, or your retirement letter" }, source: "schemes/pension.md › Documents" },
          { id: "bank", text: { en: "Your bank details" }, source: "schemes/pension.md › Documents" },
          { id: "id", text: { en: "Your ID" }, source: "schemes/pension.md › Documents" },
        ],
      },
      steps: {
        heading: { en: "Steps" },
        channels: [
          {
            id: "online",
            label: { en: "Online" },
            steps: [
              { id: "check", title: { en: "Check your contribution history in Imisanzu" }, body: { en: "Make sure every employer’s payments are there" }, source: "schemes/pension.md › How to apply" },
              {
                id: "alive",
                title: { en: "Get your certificate of being alive from Irembo" },
                body: { en: "Imisanzu checks the Irembo application number by itself." },
                source: "schemes/pension.md › How to apply; digital/ussd.md › Codes and lines",
              },
              {
                id: "apply",
                title: { en: "Apply in Imisanzu with your documents" },
                body: { en: "You can choose to keep your RAMA medical cover at the same time." },
                source: "schemes/pension.md › How to apply; digital/imisanzu.md › Features",
              },
              { id: "track", title: { en: "Follow your application" }, body: { en: "Its status shows in Imisanzu as it moves." }, source: "schemes/pension.md › How to apply" },
            ],
            visual: {
              kind: "screen",
              screen: browser(
                "/screens/imisanzu-rssb-mockup.webp",
                "Imisanzu’s member dashboard, in RSSB’s promotional image: a salary breakdown, a retirement projection and the contribution history, with sample data",
                "imisanzu.rssb.rw",
                { x: 0.62, y: 0.45 },
                { x: 0.62, y: 0.45 },
                { width: 1600, height: 1043 },
                1.3,
              ),
            },
          },
          {
            id: "branch",
            label: { en: "At a branch" },
            steps: [
              { id: "documents", title: { en: "Gather the same documents" }, body: { en: "The certificate of being alive comes from Irembo." }, source: "schemes/pension.md › Documents" },
              {
                id: "branch",
                title: { en: "Apply at an RSSB branch" },
                link: { label: { en: "Contact RSSB" }, path: "/contact" },
                source: "schemes/pension.md › How to apply",
                check: true,
                ref: "Q-02",
              },
            ],
            note: { text: { en: "The list of branches and their hours is not published yet. Call 4044, free, to find the nearest." }, check: true, ref: "Q-02" },
          },
        ],
      },
      next: {
        heading: { en: "What happens next" },
        items: [
          {
            id: "checks",
            title: { en: "Imisanzu checks your eligibility" },
            body: { en: "Your age, any mismatch with your national ID, and any pension you already receive are checked automatically." },
            source: "digital/imisanzu.md › Features",
          },
          {
            id: "paid",
            title: { en: "Paid on the first of every month" },
            body: { en: "Apply within 6 months of becoming eligible and you are paid from that month; later, from the month after you apply." },
            source: "schemes/pension.md › What you get",
          },
          {
            id: "yearly",
            title: { en: "Once a year, confirm you are alive" },
            body: { en: "Pensioners send a life certificate each January" },
            link: { label: { en: "Send your life certificate" }, path: "/services/individuals/life-certificate" },
            source: "schemes/pension.md › Documents",
          },
        ],
      },
      faq: [
        {
          id: "age",
          question: { en: "At what age can I retire?" },
          answer: { en: "At 60. If a medical commission certifies you as prematurely aged, you can retire earlier on the same terms; the early-retirement age is still to be confirmed." },
          check: true,
          ref: "Q-30",
        },
        {
          id: "amount",
          question: { en: "How much will I get?" },
          answer: { en: "With 15 years of contributions, 30% of your average gross salary (less transport allowance) over your last 5 years, plus 2% for each extra year." },
        },
        { id: "rama", question: { en: "Can I keep my medical cover?" }, answer: { en: "Yes, if you receive a monthly pension: 7.5% is taken from it, and your dependants stay covered too." } },
        {
          id: "work",
          question: { en: "What if I go back to work?" },
          answer: { en: "Your monthly pension stops and is worked out again when you retire again. A lump sum you already received must be paid back first." },
        },
      ],
      support: [line4044, lineEmail],
      related: { schemeIds: ["pension", "medical"], portalId: "imisanzu", serviceIds: ["check-contributions", "life-certificate", "estimate-pension"], lifeMomentIds: ["retiring"] },
      sources: ["services/individuals.md › Tasks", "schemes/pension.md › What you get; How to apply; Documents", "digital/imisanzu.md › Features", "faq.md › Pension"],
    },
  },
  {
    id: "apply-survivors-pension",
    slug: "apply-survivors-pension",
    audience: "individuals",
    title: { en: "Apply for a survivors’ pension" },
    summary: { en: "For the family of a member who died; you can start without signing in" },
    priority: "P1",
    portalId: "imisanzu",
    schemeIds: ["pension"],
    check: false,
    source: "services/individuals.md › Tasks",
    page: {
      meta: {
        title: { en: "Apply for a survivors’ pension" },
        description: { en: "When an RSSB member dies, their spouse, children or dependent parents can claim a survivors’ pension. Start the claim in Imisanzu without signing in, or at a branch." },
      },
      outcome: { en: "When a member dies, their spouse, children or dependent parents can receive a pension. You can start the claim without an account." },
      primary: { kind: "portal", label: { en: "Start a claim in Imisanzu" }, url: IMISANZU, host: "imisanzu.rssb.rw · no sign-in needed" },
      glance: [
        { id: "where", label: { en: "Where" }, value: { en: "Imisanzu, without signing in, or an RSSB branch" }, source: "services/individuals.md › Tasks" },
        {
          id: "who",
          label: { en: "Who" },
          value: { en: "The spouse, the children, or dependent parents" },
          note: { en: "Parents only when there is no spouse or child" },
          source: "schemes/pension.md › What you get",
        },
      ],
      before: {
        heading: { en: "What you need" },
        lead: { en: "Civil certificates come from Irembo" },
        items: [
          { id: "deceased", text: { en: "The ID or RSSB number of the person who died, and the death certificate" }, source: "schemes/pension.md › Documents" },
          { id: "family", text: { en: "Marriage, birth, guardianship or adoption documents" }, source: "schemes/pension.md › Documents" },
          {
            id: "school",
            text: { en: "Proof of school for children aged 18 to 25" },
            note: { en: "And an invalidity certificate where it applies" },
            source: "schemes/pension.md › Documents",
          },
          { id: "alive", text: { en: "A certificate of being alive for each person who will receive the pension" }, source: "schemes/pension.md › Documents" },
          { id: "photos", text: { en: "2 passport photos and your own ID" }, source: "schemes/pension.md › Documents" },
        ],
      },
      steps: {
        heading: { en: "Steps" },
        channels: [
          {
            id: "online",
            label: { en: "Online" },
            steps: [
              {
                id: "certificates",
                title: { en: "Get the certificates from Irembo" },
                body: { en: "The death certificate, birth and marriage certificates, and certificates of being alive." },
                source: "digital/ussd.md › Codes and lines",
              },
              {
                id: "start",
                title: { en: "Start the claim in Imisanzu" },
                body: { en: "You don’t need an account or to sign in." },
                source: "schemes/pension.md › What you get; services/individuals.md › Tasks",
              },
              { id: "documents", title: { en: "Add the documents" }, source: "schemes/pension.md › Documents" },
            ],
          },
          {
            id: "branch",
            label: { en: "At a branch" },
            steps: [
              {
                id: "branch",
                title: { en: "Take the documents to an RSSB branch" },
                link: { label: { en: "Contact RSSB" }, path: "/contact" },
                source: "services/individuals.md › Tasks",
                check: true,
                ref: "Q-02",
              },
            ],
            note: { text: { en: "The list of branches and their hours is not published yet. Call 4044, free, to find the nearest." }, check: true, ref: "Q-02" },
          },
        ],
      },
      next: {
        heading: { en: "Who is paid, and for how long" },
        items: [
          { id: "spouse", title: { en: "A husband or wife" }, body: { en: "For life, or until they remarry" }, source: "schemes/pension.md › What you get" },
          {
            id: "children",
            title: { en: "Children" },
            body: { en: "Until adulthood, or from 18 to 25 while in school, or longer if disabled." },
            source: "schemes/pension.md › What you get",
          },
          { id: "parents", title: { en: "Dependent parents" }, body: { en: "When there is no spouse or child" }, source: "schemes/pension.md › What you get" },
        ],
      },
      faq: [
        {
          id: "ejoheza",
          question: { en: "The person who died saved with EjoHeza" },
          answer: { en: "Their heirs receive the benefits. Claim on the EjoHeza portal, which also has a claim for a deceased member’s life insurance." },
        },
        {
          id: "work",
          question: { en: "The death was caused by work" },
          answer: { en: "The occupational hazards scheme also pays survivors: 30% to the widow or widower, and a share for each child and dependent parent." },
        },
        { id: "yearly", question: { en: "Is there anything to do each year?" }, answer: { en: "Children aged 18 and over in school send a life certificate every year." } },
      ],
      support: [line4044, lineEmail],
      related: { schemeIds: ["pension", "occupational-hazards"], portalId: "imisanzu", serviceIds: ["claim-ejoheza-benefits", "life-certificate"], lifeMomentIds: ["losing-a-loved-one"] },
      sources: [
        "services/individuals.md › Tasks",
        "schemes/pension.md › What you get; Documents",
        "digital/ussd.md › Codes and lines",
        "schemes/ejoheza.md › What you get (current rules)",
        "schemes/occupational-hazards.md › What you get",
      ],
    },
  },
  {
    id: "apply-invalidity-pension",
    slug: "apply-invalidity-pension",
    audience: "individuals",
    title: { en: "Apply for an invalidity pension" },
    summary: { en: "With a certificate from a legal medical commission, in Imisanzu or at a branch" },
    priority: "P2",
    portalId: "imisanzu",
    schemeIds: ["pension"],
    check: false,
    source: "services/individuals.md › Tasks",
  },
  {
    id: "keep-medical-cover-after-retiring",
    slug: "keep-medical-cover-after-retiring",
    audience: "individuals",
    title: { en: "Keep RAMA after retiring" },
    summary: { en: "Chosen in your pension application, for 7.5% of your monthly pension" },
    priority: "P2",
    portalId: "imisanzu",
    schemeIds: ["medical", "pension"],
    check: false,
    source: "services/individuals.md › Tasks",
  },
  {
    id: "life-certificate",
    slug: "life-certificate",
    audience: "individuals",
    title: { en: "Send your yearly life certificate" },
    summary: { en: "Each January, for pensioners, through Irembo" },
    priority: "P1",
    schemeIds: ["pension", "occupational-hazards"],
    check: false,
    source: "services/individuals.md › Tasks",
    page: {
      meta: {
        title: { en: "Send your yearly life certificate" },
        description: { en: "Each January, RSSB pensioners and work-injury annuitants confirm they are alive. Get the certificate on Irembo; Imisanzu checks it for you." },
      },
      outcome: { en: "Each January, confirm that you are alive. You get the certificate from Irembo, and Imisanzu checks it for you." },
      primary: { kind: "portal", label: { en: "Go to Irembo" }, url: IREMBO, host: "irembo.gov.rw" },
      glance: [
        { id: "when", label: { en: "When" }, value: { en: "Every January" }, note: { en: "The deadline in 2025 was 12 January" }, source: "schemes/pension.md › Documents" },
        { id: "where", label: { en: "Where" }, value: { en: "Irembo: irembo.gov.rw or IremboApp" }, source: "digital/ussd.md › Codes and lines" },
        {
          id: "who",
          label: { en: "Who" },
          value: { en: "Pensioners, work-injury annuitants, and children 18 and over in school" },
          source: "services/individuals.md › Tasks; schemes/pension.md › Documents; schemes/occupational-hazards.md › What you get",
        },
      ],
      steps: {
        heading: { en: "Steps" },
        channels: [
          {
            id: "irembo",
            label: { en: "On Irembo" },
            steps: [
              {
                id: "apply",
                title: { en: "Ask Irembo for a certificate of being alive" },
                body: { en: "On irembo.gov.rw or in IremboApp" },
                source: "digital/ussd.md › Codes and lines",
              },
              {
                id: "auto",
                title: { en: "Imisanzu checks it by itself" },
                body: { en: "It reads the Irembo application number automatically, so there is nothing to upload." },
                source: "schemes/pension.md › How to apply; digital/imisanzu.md › Features",
              },
            ],
          },
        ],
      },
      faq: [
        {
          id: "deadline",
          question: { en: "What is this year’s deadline?" },
          answer: { en: "RSSB announces it each year. In 2025 it was 12 January." },
          check: true,
        },
        {
          id: "who-else",
          question: { en: "My child receives a survivors’ pension" },
          answer: { en: "Children aged 18 and over who are still in school send a life certificate each year too." },
        },
      ],
      support: [line4044, lineEmail],
      related: { schemeIds: ["pension", "occupational-hazards"], portalId: "imisanzu", serviceIds: ["apply-old-age-pension", "check-contributions"], lifeMomentIds: ["retiring"] },
      sources: ["services/individuals.md › Tasks", "schemes/pension.md › How to apply; Documents", "digital/ussd.md › Codes and lines", "digital/imisanzu.md › Features", "schemes/occupational-hazards.md › What you get"],
    },
  },
  {
    id: "join-voluntary-pension",
    slug: "join-voluntary-pension",
    audience: "individuals",
    title: { en: "Join the voluntary pension" },
    summary: { en: "12% of a salary you choose, in Imisanzu or at a branch", rw: "Gutanga pansiyo ku bushake" },
    priority: "P2",
    portalId: "imisanzu",
    schemeIds: ["pension"],
    check: false,
    source: "services/individuals.md › Tasks",
  },
  {
    id: "declare-a-work-accident",
    slug: "declare-a-work-accident",
    audience: "individuals",
    title: { en: "Declare a work accident or illness" },
    summary: { en: "In Imisanzu; your employer or next of kin can also declare" },
    priority: "P2",
    portalId: "imisanzu",
    schemeIds: ["occupational-hazards"],
    check: false,
    source: "services/individuals.md › Tasks",
  },
  {
    id: "update-details",
    slug: "update-details",
    audience: "individuals",
    title: { en: "Update my details", rw: "Kosora imyirondoro yawe" },
    summary: { en: "Your phone, bank and profile, in Imisanzu or at a branch" },
    priority: "P2",
    portalId: "imisanzu",
    schemeIds: ["pension"],
    check: false,
    source: "services/individuals.md › Tasks",
  },
  {
    id: "share-data-with-bank",
    slug: "share-data-with-bank",
    audience: "individuals",
    title: { en: "Share my contribution data with a bank" },
    summary: { en: "With your consent, for one month, and you can withdraw it" },
    priority: "P3",
    portalId: "imisanzu",
    schemeIds: ["pension"],
    check: false,
    source: "services/individuals.md › Tasks",
  },
  {
    id: "join-and-pay-mutuelle",
    slug: "join-and-pay-mutuelle",
    audience: "individuals",
    title: { en: "Join and pay for Mutuelle de Santé" },
    summary: { en: "For your whole household, by phone, on Irembo or at an agent" },
    priority: "P1",
    schemeIds: ["mutuelle"],
    check: false,
    source: "services/individuals.md › Tasks",
    page: {
      meta: {
        title: { en: "Join and pay for Mutuelle de Santé" },
        description: { en: "Cover your whole household with Mutuelle de Santé. Pay on *909#, IremboApp, mobile money, at an agent or a bank, in instalments if you need to." },
      },
      outcome: { en: "Cover everyone in your household for the year. Pay by phone, in IremboApp or at an agent, in instalments if you need to." },
      primary: { kind: "dial", label: { en: "Pay on any phone" }, code: "*909#", note: { en: "Irembo’s USSD code" } },
      secondary: { kind: "portal", label: { en: "Or pay on Irembo" }, url: IREMBO, host: "irembo.gov.rw" },
      glance: [
        { id: "where", label: { en: "Where" }, value: { en: "*909#, IremboApp, mobile money, agents, banks and SACCOs" }, source: "schemes/cbhi-mutuelle.md › How to join and pay" },
        {
          id: "cost",
          label: { en: "Cost" },
          value: { en: "Rwf 4,000 to 20,000 a person, a year" },
          note: { en: "Set by your household’s income category; nothing for category I" },
          source: "schemes/cbhi-mutuelle.md › Contributions (year starting July 2026)",
          check: true,
          ref: "Q-45",
        },
        { id: "who", label: { en: "Who" }, value: { en: "Households with no other medical insurance" }, source: "schemes/cbhi-mutuelle.md › Who it’s for" },
      ],
      before: {
        heading: { en: "Before you pay" },
        items: [
          {
            id: "registry",
            text: { en: "Your household is in the national social registry" },
            note: { en: "Registered in your village or cell, with its category confirmed by local authorities" },
            source: "schemes/cbhi-mutuelle.md › How to join and pay; Contributions",
          },
          { id: "ids", text: { en: "The ID of every member of the household" }, note: { en: "Every member is registered" }, source: "schemes/cbhi-mutuelle.md › How to join and pay" },
          { id: "amount", text: { en: "The amount for your category, for each person" }, source: "schemes/cbhi-mutuelle.md › Contributions (year starting July 2026)" },
        ],
        table: {
          id: "mutuelle-categories",
          caption: { en: "Mutuelle de Santé contributions by household category, per person per year, from July 2026" },
          columns: [
            { id: "category", label: { en: "Category" } },
            { id: "income", label: { en: "Household income a month" } },
            { id: "premium", label: { en: "A person, a year" }, align: "end" },
            { id: "pays", label: { en: "Who pays" } },
          ],
          rows: [
            { id: "1", cells: { category: { en: "I" }, income: { en: "None" }, premium: { en: "Rwf 4,000" }, pays: { en: "The Government, in full" } } },
            { id: "2", cells: { category: { en: "II" }, income: { en: "Under Rwf 30,000" }, premium: { en: "Rwf 4,000" }, pays: { en: "You 3,000, the Government 1,000" } } },
            { id: "3", cells: { category: { en: "III" }, income: { en: "Rwf 30,001 to 60,000" }, premium: { en: "Rwf 5,000" }, pays: { en: "You" } } },
            { id: "4", cells: { category: { en: "IV" }, income: { en: "Rwf 60,001 to 120,000" }, premium: { en: "Rwf 8,000" }, pays: { en: "You" } } },
            { id: "5", cells: { category: { en: "V" }, income: { en: "Over Rwf 120,000" }, premium: { en: "Rwf 20,000" }, pays: { en: "You" } } },
          ],
          stamp: { asAt: "Jul 2026", source: { en: "rssb.rw" }, sourceLong: { en: "rssb.rw; Prime Minister’s Order of 16 Feb 2026, gazette text not yet found" }, check: true, ref: "Q-45" },
          note: { en: "The press also lists a Rwf 10,000 category; the published order is needed to confirm the table." },
          layout: "text",
        },
      },
      steps: {
        heading: { en: "Ways to pay" },
        lead: { en: "Pay for every member of the household. Instalments are allowed." },
        channels: [
          {
            id: "phone",
            label: { en: "By phone" },
            steps: [
              {
                id: "dial",
                title: { en: "Dial *909#" },
                body: { en: "Irembo’s code. You can see your household’s members and what has been paid." },
                source: "digital/ussd.md › Codes and lines",
              },
              {
                id: "mtn",
                title: { en: "On MTN, *876# works too" },
                body: { en: "Including payment in instalments" },
                source: "digital/ussd.md › Codes and lines; schemes/cbhi-mutuelle.md › How to join and pay",
                check: true,
                ref: "Q-50",
              },
              { id: "momo", title: { en: "Or pay by mobile money" }, body: { en: "MTN or Airtel" }, source: "schemes/cbhi-mutuelle.md › How to join and pay" },
            ],
          },
          {
            id: "app",
            label: { en: "In IremboApp" },
            steps: [
              { id: "open", title: { en: "Open IremboApp" }, body: { en: "Or irembo.gov.rw on the web" }, source: "digital/ussd.md › Codes and lines" },
              { id: "menu", title: { en: "Choose Make payments, then Mutuelle de santé" }, source: "schemes/cbhi-mutuelle.md › How to join and pay" },
              { id: "pay", title: { en: "Pay for each member of your household" }, source: "schemes/cbhi-mutuelle.md › How to join and pay" },
            ],
          },
          {
            id: "agent",
            label: { en: "At an agent or bank" },
            steps: [
              {
                id: "where",
                title: { en: "Go to an Irembo agent, an Umurenge SACCO, a Mobicash agent or a bank" },
                source: "schemes/cbhi-mutuelle.md › How to join and pay",
              },
              { id: "bulk", title: { en: "Paying for several households?" }, body: { en: "Banks take one payment for several households" }, source: "schemes/cbhi-mutuelle.md › How to join and pay" },
            ],
          },
        ],
      },
      next: {
        heading: { en: "When you are covered" },
        items: [
          {
            id: "starts",
            title: { en: "Cover starts when every member has paid" },
            body: { en: "Membership is for the whole household. Paying in instalments, you can get care before the full amount is in." },
            source: "schemes/cbhi-mutuelle.md › Who it’s for; Contributions",
          },
          {
            id: "care",
            title: { en: "Care from Rwf 200 a visit" },
            body: { en: "At public health centres; you pay 10% of a hospital bill." },
            source: "schemes/cbhi-mutuelle.md › What you get",
          },
        ],
      },
      faq: [
        {
          id: "category",
          question: { en: "How is my category set?" },
          answer: { en: "By your household’s income in the national social registry, confirmed by your local authorities." },
        },
        { id: "household", question: { en: "Must the whole household pay?" }, answer: { en: "Yes. Membership is per household, and cover starts once every member has paid." } },
        { id: "instalments", question: { en: "Can I pay in instalments?" }, answer: { en: "Yes, and you can get care before the full amount is paid." } },
        { id: "private", question: { en: "Is it accepted at private hospitals?" }, answer: { en: "Only at private hospitals that have an agreement with RSSB." } },
        { id: "foreigners", question: { en: "Can foreigners join?" }, answer: { en: "Some foreign residents can. Call 4044 to check your case." }, check: true, ref: "Q-49" },
      ],
      support: [line4044, lineEmail],
      related: { schemeIds: ["mutuelle"], serviceIds: ["use-cover-at-a-facility", "save-with-ejoheza"], lifeMomentIds: ["having-a-baby"] },
      sources: ["services/individuals.md › Tasks", "schemes/cbhi-mutuelle.md › Who it’s for; Contributions; What you get; How to join and pay", "digital/ussd.md › Codes and lines", "faq.md › Mutuelle (CBHI)"],
    },
  },
  {
    id: "use-cover-at-a-facility",
    slug: "use-cover-at-a-facility",
    audience: "individuals",
    title: { en: "Use RAMA or Mutuelle at a facility" },
    summary: { en: "At any partner facility, checked by your national ID or RSSB number" },
    priority: "P2",
    portalId: "kwivuza",
    schemeIds: ["medical", "mutuelle"],
    check: false,
    source: "services/individuals.md › Tasks",
  },
  {
    id: "medicines-at-home",
    slug: "medicines-at-home",
    audience: "individuals",
    title: { en: "Get medicines delivered at home" },
    summary: { en: "For RAMA members, with KASHA: app, WhatsApp, *911# or 9111" },
    priority: "P3",
    schemeIds: ["medical"],
    check: false,
    source: "services/individuals.md › Tasks",
  },
  {
    id: "save-with-ejoheza",
    slug: "save-with-ejoheza",
    audience: "individuals",
    title: { en: "Open an EjoHeza account and save" },
    summary: { en: "Any amount, any time, on *506# or online, for you or a child" },
    priority: "P1",
    portalId: "ejoheza",
    schemeIds: ["ejoheza"],
    check: false,
    source: "services/individuals.md › Tasks",
    page: {
      meta: {
        title: { en: "Open an EjoHeza account and save" },
        description: { en: "Save any amount, whenever you like, with EjoHeza: dial *506# on MTN or Airtel, or go online. For yourself, a child, or from abroad." },
      },
      outcome: { en: "Save any amount, whenever you like, for yourself or a child. The money grows with interest and government incentives." },
      primary: { kind: "dial", label: { en: "Save on any phone" }, code: "*506#", note: { en: "MTN and Airtel" } },
      secondary: { kind: "portal", label: { en: "Or save online" }, url: EJOHEZA, host: "ejoheza.rssb.rw" },
      glance: [
        { id: "where", label: { en: "Where" }, value: { en: "*506#, mobile money, banks, or ejoheza.rssb.rw" }, source: "schemes/ejoheza.md › How it works" },
        { id: "cost", label: { en: "How much" }, value: { en: "Any amount, any time" }, source: "services/individuals.md › Tasks" },
        {
          id: "who",
          label: { en: "Who" },
          value: { en: "Rwandans and foreign residents, roughly 18 to 55" },
          note: { en: "Parents can open an account for a child under 16" },
          source: "schemes/ejoheza.md › Who it’s for",
        },
      ],
      steps: {
        heading: { en: "Steps" },
        channels: [
          {
            id: "phone",
            label: { en: "By phone" },
            steps: [
              { id: "dial", title: { en: "Dial *506#" }, body: { en: "On MTN or Airtel. No internet needed." }, source: "digital/ussd.md › Codes and lines" },
              { id: "open", title: { en: "Open an account" }, body: { en: "For yourself, or for a child" }, source: "digital/ussd.md › Codes and lines" },
              { id: "save", title: { en: "Save any amount" }, body: { en: "Come back to the same code to check your savings." }, source: "digital/ussd.md › Codes and lines; schemes/ejoheza.md › How it works" },
            ],
          },
          {
            id: "online",
            label: { en: "Online" },
            steps: [
              { id: "open", title: { en: "Go to ejoheza.rssb.rw" }, body: { en: "In Kinyarwanda, English or French" }, source: "digital/ejoheza.md › Summary; Facts" },
              {
                id: "register",
                title: { en: "Register with your phone number" },
                body: { en: "From abroad, choose your country’s flag first" },
                source: "digital/ejoheza.md › Facts",
              },
              {
                id: "save",
                title: { en: "Save, and see what you have" },
                body: { en: "Your dashboard shows your contributions, payments and dependants." },
                source: "digital/ejoheza.md › Facts",
              },
            ],
            visual: { kind: "screen", screen: phone("/screens/ejoheza-joining-rw-phone.webp", "Registering for EjoHeza in Kinyarwanda on a phone, step by step, in sample data") },
          },
        ],
      },
      next: {
        heading: { en: "What your savings do" },
        items: [
          {
            id: "pension",
            title: { en: "A pension or lump sum from 55" },
            body: { en: "Over Rwf 4,000,000 saved: a 25% bonus at once, then the rest monthly over 20 years. Less: a lump sum with interest." },
            source: "schemes/ejoheza.md › What you get (current rules)",
          },
          {
            id: "house",
            title: { en: "Help with a house or school fees" },
            body: { en: "Take 40% of your savings and interest for housing, or for education while Rwf 4,000,000 stays saved." },
            source: "schemes/ejoheza.md › What you get (current rules)",
          },
          {
            id: "family",
            title: { en: "Cover for your family" },
            body: { en: "If you die, your heirs receive your benefits. Life and funeral cover apply if you meet the conditions." },
            source: "schemes/ejoheza.md › What you get (current rules)",
          },
        ],
      },
      faq: [
        { id: "child", question: { en: "How do I save for my child?" }, answer: { en: "Open an account in their name on *506# or online. Parents can do this for children under 16." } },
        { id: "foreign", question: { en: "Can a foreign resident join?" }, answer: { en: "Yes. EjoHeza is open to Rwandans and foreign residents." } },
        {
          id: "abroad",
          question: { en: "Can I save from abroad?" },
          answer: { en: "Yes. Register online with your phone number, choosing your country’s flag. Members save from every continent." },
        },
        {
          id: "difference",
          question: { en: "How is EjoHeza different from the RSSB pension?" },
          answer: {
            en: "The pension is for salaried workers: a share of every salary is paid by you and your employer. EjoHeza is voluntary: you choose how much to save and when.",
          },
        },
        {
          id: "returns",
          question: { en: "What return will I get?" },
          answer: { en: "About 12% a year was cited in December 2025. The website calculator assumes 10%, and its results are estimates, not guarantees." },
          check: true,
        },
      ],
      support: [line5006, line4044],
      related: { schemeIds: ["ejoheza"], portalId: "ejoheza", serviceIds: ["claim-ejoheza-benefits", "join-and-pay-mutuelle"], lifeMomentIds: ["saving-on-your-own"] },
      sources: ["services/individuals.md › Tasks", "schemes/ejoheza.md › Who it’s for; How it works; What you get (current rules)", "digital/ejoheza.md › Facts", "digital/ussd.md › Codes and lines", "faq.md › EjoHeza; Pension"],
    },
  },
  {
    id: "claim-ejoheza-benefits",
    slug: "claim-ejoheza-benefits",
    audience: "individuals",
    title: { en: "Claim EjoHeza benefits" },
    summary: { en: "For yourself, or life insurance for a member who has died" },
    priority: "P2",
    portalId: "ejoheza",
    schemeIds: ["ejoheza"],
    check: false,
    source: "services/individuals.md › Tasks",
  },

  /* ===== Employers ===== */
  {
    id: "register-your-business",
    slug: "register-your-business",
    audience: "employers",
    title: { en: "Register your business", rw: "Andikisha Ikigo cyawe" },
    summary: { en: "Sign up on Ishema with your company matricule number", rw: "Tangira ukoreshe serivisi za RSSB zigenewe abakoresha" },
    priority: "P1",
    portalId: "ishema",
    schemeIds: ["pension", "occupational-hazards", "maternity-leave", "medical"],
    check: false,
    source: "services/employers.md › Tasks",
    page: {
      meta: {
        title: { en: "Register your business" },
        description: { en: "Register your company with RSSB on Ishema, with your matricule number, to declare and pay every RSSB contribution and PAYE in one place." },
      },
      outcome: { en: "Register once on Ishema, then declare and pay every RSSB contribution, with PAYE, in one place." },
      primary: { kind: "portal", label: { en: "Sign up on Ishema" }, url: ISHEMA, host: "ishema.rssb.rw" },
      glance: [
        { id: "where", label: { en: "Where" }, value: { en: "Ishema, online" }, source: "services/employers.md › Tasks" },
        { id: "need", label: { en: "You need" }, value: { en: "Your company matricule number" }, source: "services/employers.md › Tasks" },
        { id: "who", label: { en: "Who" }, value: { en: "Every employer in Rwanda, public or private" }, source: "schemes/maternity-leave.md › Who it’s for; schemes/pension.md › Who it’s for" },
      ],
      before: {
        heading: { en: "Before you start" },
        items: [
          { id: "matricule", text: { en: "Your company matricule number" }, source: "services/employers.md › Tasks" },
          { id: "ids", text: { en: "Each employee’s national ID" }, note: { en: "To match them to their RSSB number" }, source: "digital/ishema.md › Features" },
          { id: "payroll", text: { en: "Your payroll list" }, note: { en: "You upload it once" }, source: "digital/ishema.md › Features" },
        ],
      },
      steps: {
        heading: { en: "Steps" },
        channels: [
          {
            id: "online",
            label: { en: "Online" },
            steps: [
              { id: "sign-up", title: { en: "Sign up on Ishema with your matricule number" }, source: "services/employers.md › Tasks" },
              {
                id: "employees",
                title: { en: "Add your employees" },
                body: { en: "Ishema matches each national ID to the right RSSB number." },
                link: { label: { en: "Create RSSB numbers" }, path: "/services/employers/create-rssb-numbers" },
                source: "digital/ishema.md › Features",
              },
              {
                id: "payroll",
                title: { en: "Upload your payroll once" },
                body: { en: "Ishema keeps the list, so each month’s declaration starts from it." },
                link: { label: { en: "Declare contributions" }, path: "/services/employers/declare-contributions" },
                source: "digital/ishema.md › Features",
              },
            ],
            // No screen: the sample registration screen shows opening hours and a 30-day limit the library does not give.
          },
        ],
      },
      video: { heading: { en: "Watch: using Ishema for the first time" }, items: [videos.firstTime] },
      faq: [
        faqEtax,
        { id: "payroll-taxes", question: { en: "What are payroll-based taxes?" }, answer: { en: "PAYE and the RSSB contributions. Ishema collects both together." } },
        { id: "records", question: { en: "Will I keep my old records?" }, answer: { en: "Yes. Records from before Ishema are kept." } },
        {
          id: "language",
          question: { en: "Which languages does Ishema use?" },
          answer: { en: "Kinyarwanda, English and French" },
        },
      ],
      support: [line4044, lineEmail],
      related: { schemeIds: ["pension", "occupational-hazards"], portalId: "ishema", serviceIds: ["create-rssb-numbers", "declare-contributions", "contribution-rates"] },
      sources: ["services/employers.md › Tasks; Ishema and RRA", "digital/ishema.md › What it is; Features", "schemes/maternity-leave.md › Who it’s for", "faq.md › Employers (Ishema)"],
    },
  },
  {
    id: "create-rssb-numbers",
    slug: "create-rssb-numbers",
    audience: "employers",
    title: { en: "Create RSSB numbers for new employees", rw: "Nomero iranga umukozi itangwa na RSSB" },
    summary: { en: "Each national ID matched to the right RSSB number", rw: "Saba nimero iranga umukozi itangwa na RSSB" },
    priority: "P1",
    portalId: "ishema",
    schemeIds: ["pension", "occupational-hazards"],
    check: false,
    source: "services/employers.md › Tasks",
    page: {
      meta: {
        title: { en: "Create RSSB numbers for new employees" },
        description: { en: "Every employee needs an RSSB number. In Ishema, their national ID finds the number they already have, or a new one is created." },
      },
      outcome: { en: "Every employee needs an RSSB number. In Ishema, their national ID finds the one they have, or a new one is made." },
      primary: { kind: "portal", label: { en: "Go to Ishema" }, url: ISHEMA, host: "ishema.rssb.rw" },
      glance: [
        { id: "where", label: { en: "Where" }, value: { en: "Ishema, online" }, source: "services/employers.md › Tasks" },
        { id: "need", label: { en: "You need" }, value: { en: "Each new employee’s national ID" }, source: "digital/ishema.md › Features" },
      ],
      steps: {
        heading: { en: "Steps" },
        channels: [
          {
            id: "online",
            label: { en: "Online" },
            steps: [
              { id: "sign-in", title: { en: "Sign in to Ishema" }, source: "services/employers.md › Tasks" },
              { id: "add", title: { en: "Add the new employee with their national ID" }, source: "digital/ishema.md › Features" },
              {
                id: "match",
                title: { en: "Ishema finds or creates the number" },
                body: { en: "The ID is matched to the RSSB number the person already has; someone new gets one." },
                source: "digital/ishema.md › Features; services/individuals.md › Tasks",
              },
            ],
            visual: {
              kind: "screen",
              screen: browser("/screens/ishema-no-employees.webp", "Ishema’s employee list before anyone is added, with buttons to add one employee or upload a list, in sample data", "ishema.rssb.rw", { x: 0.55, y: 0.45 }, { x: 0.55, y: 0.45 }),
            },
          },
        ],
      },
      next: {
        heading: { en: "Good to know" },
        items: [
          {
            id: "life",
            title: { en: "One number for life" },
            body: { en: "Employees keep it when they move on, so their contributions stay together." },
            source: "services/individuals.md › Tasks; schemes/pension.md › Rules members often ask about",
          },
          {
            id: "several",
            title: { en: "Someone with two numbers" },
            body: { en: "The member can merge them in Imisanzu with the claim button." },
            source: "schemes/pension.md › Rules members often ask about",
          },
        ],
      },
      support: [line4044, lineEmail],
      related: { schemeIds: ["pension"], portalId: "ishema", serviceIds: ["register-your-business", "declare-contributions", "get-rssb-number"], lifeMomentIds: ["starting-work"] },
      sources: ["services/employers.md › Tasks", "digital/ishema.md › Features", "services/individuals.md › Tasks", "schemes/pension.md › Rules members often ask about"],
    },
  },
  {
    id: "declare-contributions",
    slug: "declare-contributions",
    audience: "employers",
    title: { en: "Declare contributions" },
    summary: { en: "One monthly declaration for every scheme and PAYE" },
    priority: "P1",
    portalId: "ishema",
    schemeIds: ["pension", "occupational-hazards", "maternity-leave", "medical", "mutuelle"],
    check: false,
    source: "services/employers.md › Tasks",
    page: {
      meta: {
        title: { en: "Declare contributions" },
        description: { en: "File one monthly declaration in Ishema for every RSSB contribution and PAYE. Upload your payroll once; Ishema works out what is due and issues the invoice." },
      },
      outcome: { en: "File one declaration a month for every RSSB scheme and PAYE. Ishema works out what is due and issues the invoice." },
      primary: { kind: "portal", label: { en: "Declare on Ishema" }, url: ISHEMA, host: "ishema.rssb.rw" },
      glance: [
        { id: "where", label: { en: "Where" }, value: { en: "Ishema, online" }, source: "services/employers.md › Tasks" },
        { id: "when", label: { en: "When" }, value: { en: "Every month" }, note: { en: "The deadline is not yet published here" }, source: "services/employers.md › Tasks", check: true, ref: "Q-77" },
        { id: "need", label: { en: "You need" }, value: { en: "Your payroll, uploaded once" }, source: "digital/ishema.md › Features" },
      ],
      notice: {
        date: "Nov 2026",
        kind: { en: "New" },
        text: { en: "From the November 2026 declaration, pension and occupational hazards are declared and paid separately, each with its own payment number and receipt." },
      },
      steps: {
        heading: { en: "Steps" },
        channels: [
          {
            id: "online",
            label: { en: "Online" },
            steps: [
              { id: "sign-in", title: { en: "Sign in to Ishema" }, source: "services/employers.md › Tasks" },
              {
                id: "payroll",
                title: { en: "Upload your payroll" },
                body: { en: "Only the first time: Ishema stores the list for the months after." },
                source: "digital/ishema.md › Features",
              },
              { id: "calculate", title: { en: "Check what Ishema has worked out" }, body: { en: "It calculates each scheme’s contribution, with PAYE" }, source: "digital/ishema.md › Features" },
              { id: "file", title: { en: "File the declaration" }, body: { en: "One click files every scheme, and Ishema issues one invoice." }, source: "digital/ishema.md › Features" },
              {
                id: "pay",
                title: { en: "Pay the invoice" },
                link: { label: { en: "Pay contributions" }, path: "/services/employers/pay-contributions" },
                source: "services/employers.md › Tasks",
              },
            ],
            visual: {
              kind: "screen",
              screen: browser("/screens/ishema-monthly-declaration.webp", "Ishema’s monthly declaration on a computer: uploading the payroll file, in sample data", "ishema.rssb.rw", { x: 0.55, y: 0.62 }, { x: 0.62, y: 0.6 }),
            },
          },
        ],
      },
      video: { heading: { en: "Watch: filing a declaration, in Kinyarwanda" }, items: [videos.declare] },
      faq: [
        {
          id: "deadline",
          question: { en: "What is the deadline each month?" },
          answer: { en: "It is not yet published on this site. Ishema shows what is due; call 4044 if you are unsure." },
          check: true,
          ref: "Q-77",
        },
        faqEtax,
        {
          id: "public",
          question: { en: "We are a public employer" },
          answer: { en: "Ishema works with IPPIS, the public payroll. Payments are approved in IFMIS and paid out by the National Bank of Rwanda." },
        },
      ],
      support: [line4044, lineEmail],
      related: { schemeIds: ["pension", "occupational-hazards"], portalId: "ishema", serviceIds: ["pay-contributions", "contribution-rates", "register-your-business"] },
      sources: ["services/employers.md › Tasks; Ishema and RRA", "digital/ishema.md › Features; Integrations", "schemes/pension.md › Contribution rates (in force)", "faq.md › Employers (Ishema)"],
    },
  },
  {
    id: "pay-contributions",
    slug: "pay-contributions",
    audience: "employers",
    title: { en: "Pay contributions" },
    summary: { en: "By bank, internet banking or mobile money, confirmed in real time" },
    priority: "P1",
    portalId: "ishema",
    schemeIds: ["pension", "occupational-hazards", "maternity-leave", "medical", "mutuelle"],
    check: false,
    source: "services/employers.md › Tasks",
    page: {
      meta: {
        title: { en: "Pay contributions" },
        description: { en: "Pay your RSSB contributions from Ishema by bank, internet banking or mobile money, with confirmation in real time." },
      },
      outcome: { en: "Pay what your declaration shows by bank, internet banking or mobile money, and see it confirmed straight away." },
      primary: { kind: "portal", label: { en: "Pay from Ishema" }, url: ISHEMA, host: "ishema.rssb.rw" },
      glance: [
        { id: "where", label: { en: "Where" }, value: { en: "From Ishema, to your bank or mobile money" }, source: "services/employers.md › Tasks" },
        { id: "when", label: { en: "Confirmed" }, value: { en: "In real time" }, source: "digital/ishema.md › Features" },
        { id: "need", label: { en: "You need" }, value: { en: "A filed declaration" }, source: "services/employers.md › Tasks" },
      ],
      notice: {
        date: "Nov 2026",
        kind: { en: "New" },
        text: { en: "From the November 2026 declaration, you pay pension and occupational hazards separately. Each has its own payment number and receipt." },
      },
      steps: {
        heading: { en: "Steps" },
        channels: [
          {
            id: "online",
            label: { en: "Online" },
            steps: [
              {
                id: "declare",
                title: { en: "File the month’s declaration" },
                link: { label: { en: "Declare contributions" }, path: "/services/employers/declare-contributions" },
                source: "services/employers.md › Tasks",
              },
              { id: "choose", title: { en: "Choose how to pay" }, body: { en: "A bank, internet banking or mobile money" }, source: "services/employers.md › Tasks; Payment channels" },
              { id: "confirm", title: { en: "Pay, and see the confirmation" }, body: { en: "Ishema confirms the payment in real time" }, source: "digital/ishema.md › Features" },
            ],
            visual: {
              kind: "screen",
              screen: browser("/screens/ishema-paying-contributions.webp", "Paying contributions on Ishema by mobile money or bank transfer, with the amount for each scheme, in sample data", "ishema.rssb.rw", { x: 0.4, y: 0.62 }, { x: 0.33, y: 0.6 }),
            },
          },
        ],
      },
      places: { heading: { en: "Where you can pay" }, groups: paymentGroups },
      next: {
        heading: { en: "If a payment is late" },
        items: [
          {
            id: "fines",
            title: { en: "RSSB can fine and seize assets" },
            body: { en: "It can fine employers who don’t pay and seize their assets. Instalment plans are possible." },
            source: "services/employers.md › Tasks; schemes/pension.md › Rules members often ask about",
          },
          {
            id: "members",
            title: { en: "Your employees can see it" },
            body: { en: "Imisanzu alerts members when an employer misses a payment." },
            source: "digital/imisanzu.md › The problem it solved",
          },
        ],
      },
      faq: [
        {
          id: "public",
          question: { en: "How do public employers pay?" },
          answer: { en: "Payments are approved in IFMIS at the Ministry of Finance and paid out by the National Bank of Rwanda." },
        },
        { id: "employee-share", question: { en: "Can we pay our employees’ share of the increase?" }, answer: { en: "Yes. Employers may choose to pay the employee’s share of the pension increase." } },
      ],
      support: [line4044, lineEmail],
      related: { schemeIds: ["pension", "occupational-hazards"], portalId: "ishema", serviceIds: ["declare-contributions", "contribution-rates", "clearance-certificate"] },
      sources: ["services/employers.md › Tasks; Payment channels", "digital/ishema.md › Features; Integrations", "schemes/pension.md › Contribution rates (in force); Rules members often ask about", "digital/imisanzu.md › The problem it solved"],
    },
  },
  {
    id: "contribution-rates",
    slug: "contribution-rates",
    audience: "employers",
    title: { en: "Contribution rates for employers" },
    summary: { en: "What you and your employees pay for each scheme" },
    priority: "P1",
    portalId: "ishema",
    schemeIds: ["pension", "occupational-hazards", "maternity-leave", "medical", "mutuelle"],
    check: false,
    source: "services/employers.md › Tasks",
    page: {
      meta: {
        title: { en: "Contribution rates for employers" },
        description: { en: "RSSB contribution rates for employers in December 2026: pension 12%, rising to 14% in January 2027; occupational hazards 2%; RAMA 15%; maternity leave 0.6%." },
      },
      outcome: { en: "What you and your employees pay for each scheme, and the salary each rate is worked out on. Ishema applies them for you." },
      primary: { kind: "portal", label: { en: "Declare on Ishema" }, url: ISHEMA, host: "ishema.rssb.rw" },
      glance: [
        { id: "when", label: { en: "In force" }, value: { en: "December 2026" }, source: "fact-sheet.md › Rates in force (December 2026)" },
        { id: "where", label: { en: "Worked out by" }, value: { en: "Ishema, from your payroll" }, source: "digital/ishema.md › Features" },
        { id: "time", label: { en: "Next change" }, value: { en: "1 Jan 2027: pension rises to 14%" }, source: "schemes/pension.md › Contribution rates (in force)" },
      ],
      notice: {
        date: "1 Jan 2027",
        kind: { en: "Coming up" },
        text: { en: "The pension contribution rises to 14% of gross salary: 7% from you, 7% from the employee." },
      },
      table: {
        heading: { en: "The rates" },
        lead: { en: "A share of each employee’s salary, every month." },
        table: {
          id: "employer-rates",
          caption: { en: "RSSB contribution rates for employers in December 2026" },
          layout: "text",
          columns: [
            { id: "scheme", label: { en: "Scheme" } },
            { id: "rate", label: { en: "Rate" }, align: "end" },
            { id: "split", label: { en: "Who pays" } },
            { id: "base", label: { en: "Worked out on" } },
          ],
          rows: [
            {
              id: "pension",
              cells: { scheme: { en: "Pension" }, rate: { en: "12%" }, split: { en: "6% you, 6% the employee" }, base: { en: "Total gross salary, including transport" } },
              status: { label: { en: "To Dec 2026" }, tone: "primary" },
            },
            {
              id: "pension-2027",
              cells: { scheme: { en: "Pension from 1 Jan 2027" }, rate: { en: "14%" }, split: { en: "7% you, 7% the employee" }, base: { en: "Total gross salary" } },
              status: { label: { en: "Next" }, tone: "neutral" },
            },
            {
              id: "oh",
              cells: { scheme: { en: "Occupational hazards" }, rate: { en: "2%" }, split: { en: "You only" }, base: { en: "Gross salary (to be confirmed)" } },
              check: true,
              ref: "Q-36",
            },
            {
              id: "rama",
              cells: { scheme: { en: "Medical scheme (RAMA)" }, rate: { en: "15%" }, split: { en: "7.5% you, 7.5% the employee" }, base: { en: "Basic salary" } },
            },
            {
              id: "maternity",
              cells: { scheme: { en: "Maternity leave" }, rate: { en: "0.6%" }, split: { en: "0.3% you, 0.3% the employee" }, base: { en: "Gross salary" } },
              check: true,
              ref: "Q-52",
            },
            {
              id: "mutuelle",
              cells: { scheme: { en: "Mutuelle de Santé subsidy" }, rate: { en: "0.5%" }, split: { en: "The employee, collected by you" }, base: { en: "Net salary" } },
              check: true,
              ref: "Q-48",
            },
          ],
          stamp: { asAt: "Dec 2026", source: { en: "RSSB fact sheet" }, sourceLong: { en: "Presidential Order 086/01 of 12/12/2024; Law 24/2001; Law 003/2016; Ishema" }, check: true, ref: "Q-36, Q-48, Q-52" },
          note: { en: "Pension then rises by 2 points a year: 16% in 2028, 18% in 2029 and 20% in 2030, shared equally." },
          timeline: {
            label: { en: "Pension contribution, total" },
            bars: [
              { id: "2025", label: "2025–26", value: 12, display: { en: "12%" }, current: true },
              { id: "2027", label: "2027", value: 14, display: { en: "14%" } },
              { id: "2028", label: "2028", value: 16, display: { en: "16%" } },
              { id: "2029", label: "2029", value: 18, display: { en: "18%" } },
              { id: "2030", label: "2030", value: 20, display: { en: "20%" } },
            ],
          },
        },
      },
      next: {
        heading: { en: "Good to know" },
        items: [
          {
            id: "separate",
            title: { en: "Pension and work-injury cover are paid separately" },
            body: { en: "From the November 2026 declaration, each has its own payment number and receipt." },
            source: "schemes/pension.md › Contribution rates (in force)",
          },
          {
            id: "share",
            title: { en: "You may pay the employee’s share of the increase" },
            body: { en: "Employers can choose to cover the employee’s part of each rise." },
            source: "schemes/pension.md › Contribution rates (in force)",
          },
          {
            id: "why",
            title: { en: "Why the pension rate is rising" },
            body: { en: "It hadn’t been reviewed since 1962, while life expectancy rose from 43 to almost 70." },
            source: "schemes/pension.md › Contribution rates (in force)",
          },
        ],
      },
      faq: [
        {
          id: "base",
          question: { en: "Which salary is the pension worked out on?" },
          answer: { en: "Total gross salary, including transport, the same base as RRA’s. It used to be basic salary plus housing." },
        },
        {
          id: "voluntary",
          question: { en: "What about self-employed people?" },
          answer: { en: "They can join the voluntary pension: 12% of a salary they choose, paid themselves." },
        },
      ],
      support: [line4044, lineEmail],
      related: {
        schemeIds: ["pension", "occupational-hazards", "medical", "maternity-leave", "mutuelle"],
        portalId: "ishema",
        serviceIds: ["declare-contributions", "pay-contributions"],
      },
      sources: ["services/employers.md › Tasks", "fact-sheet.md › Rates in force (December 2026)", "schemes/pension.md › Contribution rates (in force); Voluntary pension", "schemes/medical-rama.md › Contribution and co-payment", "schemes/maternity-leave.md › Contribution", "schemes/occupational-hazards.md › Contribution", "schemes/cbhi-mutuelle.md › Contributions"],
    },
  },
  {
    id: "compliance-status",
    slug: "compliance-status",
    audience: "employers",
    title: { en: "Check your contribution history and compliance" },
    summary: { en: "Compliant, non-filer, non-payer or partially paid, in Ishema" },
    priority: "P2",
    portalId: "ishema",
    schemeIds: ["pension"],
    check: true,
    source: "services/employers.md › Tasks",
  },
  {
    id: "clearance-certificate",
    slug: "clearance-certificate",
    audience: "employers",
    title: { en: "Get a clearance certificate", rw: "Habwa icyemezo cy’ubudakemwa" },
    summary: { en: "Request, view and print it in Ishema" },
    priority: "P1",
    portalId: "ishema",
    schemeIds: ["pension"],
    check: false,
    source: "services/employers.md › Tasks",
    page: {
      meta: {
        title: { en: "Get a clearance certificate" },
        description: { en: "Request, view and print your RSSB clearance certificate in Ishema." },
      },
      outcome: { en: "Request your clearance certificate in Ishema, then view and print it there." },
      primary: { kind: "portal", label: { en: "Request it on Ishema" }, url: ISHEMA, host: "ishema.rssb.rw" },
      glance: [
        { id: "where", label: { en: "Where" }, value: { en: "Ishema, online" }, source: "services/employers.md › Tasks" },
        { id: "who", label: { en: "Who" }, value: { en: "Employers registered on Ishema" }, source: "digital/ishema.md › Features" },
      ],
      steps: {
        heading: { en: "Steps" },
        channels: [
          {
            id: "online",
            label: { en: "Online" },
            steps: [
              { id: "sign-in", title: { en: "Sign in to Ishema" }, source: "services/employers.md › Tasks" },
              { id: "request", title: { en: "Request the certificate" }, source: "services/employers.md › Tasks; digital/ishema.md › Features" },
              { id: "print", title: { en: "View it, and print it" }, source: "services/employers.md › Tasks" },
            ],
          },
        ],
      },
      next: {
        heading: { en: "Good to know" },
        items: [
          {
            id: "status",
            title: { en: "Your status is in Ishema too" },
            body: { en: "Ishema shows your contribution history and whether you are compliant, a non-filer, a non-payer or partly paid." },
            source: "services/employers.md › Tasks; digital/ishema.md › Features",
            check: true,
          },
        ],
      },
      support: [line4044, lineEmail],
      related: { schemeIds: ["pension"], portalId: "ishema", serviceIds: ["pay-contributions", "declare-contributions", "compliance-status"] },
      sources: ["services/employers.md › Tasks", "digital/ishema.md › Features"],
    },
  },
  {
    id: "claim-maternity-leave",
    slug: "claim-maternity-leave",
    audience: "employers",
    title: { en: "Claim maternity leave", rw: "Saba kwishyurwa ikiruhuko cyo kubyara" },
    summary: { en: "Online in Ishema, paid within 30 days of a complete claim", rw: "Tanga ubusabe bwo kwishyurwa amafaranga y’ikiruhuko cyo kubyara" },
    priority: "P1",
    portalId: "ishema",
    schemeIds: ["maternity-leave"],
    check: false,
    source: "services/employers.md › Tasks",
    page: {
      meta: {
        title: { en: "Claim maternity leave" },
        description: { en: "Employers keep paying a new mother through her 14 weeks of leave; RSSB pays back the last 8. Claim in Ishema and be paid within 30 days of a complete claim." },
      },
      outcome: { en: "Keep paying your employee through her 14 weeks of leave. RSSB pays you back for the last 8, within 30 days of a complete claim." },
      primary: { kind: "portal", label: { en: "Claim on Ishema" }, url: ISHEMA, host: "ishema.rssb.rw" },
      glance: [
        { id: "where", label: { en: "Where" }, value: { en: "Ishema, online" }, note: { en: "Since 10 Jan 2025" }, source: "schemes/maternity-leave.md › How employers claim (Ishema, since 10 Jan 2025)" },
        { id: "time", label: { en: "Paid within" }, value: { en: "30 days of a complete claim" }, source: "schemes/maternity-leave.md › What you get" },
        { id: "cost", label: { en: "Paid back" }, value: { en: "8 of the 14 weeks" }, note: { en: "You bear the other 6" }, source: "schemes/maternity-leave.md › What you get" },
        { id: "who", label: { en: "Who" }, value: { en: "Employers who declare and pay the maternity contribution" }, source: "schemes/maternity-leave.md › Who it’s for" },
      ],
      before: {
        heading: { en: "Documents to upload" },
        items: [
          { id: "payslip", text: { en: "The employee’s payslip" }, source: "schemes/maternity-leave.md › How employers claim" },
          { id: "birth", text: { en: "The child’s birth certificate" }, source: "schemes/maternity-leave.md › How employers claim" },
          { id: "form", text: { en: "A leave or consent form, signed by you and the employee" }, source: "schemes/maternity-leave.md › How employers claim" },
          { id: "medical", text: { en: "A medical certificate, if needed" }, source: "schemes/maternity-leave.md › How employers claim" },
        ],
      },
      steps: {
        heading: { en: "Steps" },
        channels: [
          {
            id: "online",
            label: { en: "Online" },
            steps: [
              { id: "start", title: { en: "Start a maternity claim in Ishema" }, body: { en: "Enter the employee’s details and the dates of her leave." }, source: "schemes/maternity-leave.md › How employers claim" },
              { id: "upload", title: { en: "Upload the documents" }, source: "schemes/maternity-leave.md › How employers claim" },
              { id: "track", title: { en: "Follow the claim by email and SMS" }, source: "schemes/maternity-leave.md › How employers claim" },
            ],
          },
        ],
      },
      next: {
        heading: { en: "What you are paid" },
        items: [
          {
            id: "amount",
            title: { en: "The employee’s average salary, by the day" },
            body: { en: "Her average monthly salary before the leave ends, divided by 30, times the days RSSB covers, up to the salary you declared." },
            source: "schemes/maternity-leave.md › What you get",
          },
          {
            id: "extra",
            title: { en: "More in some cases" },
            body: { en: "One extra fully paid month after complications, and extra leave for a premature birth." },
            source: "schemes/maternity-leave.md › What you get",
          },
          {
            id: "weeks",
            title: { en: "Pay the full 14 weeks" },
            body: { en: "RSSB warns employers against paying for fewer weeks than the law requires." },
            source: "schemes/maternity-leave.md › What you get",
          },
        ],
      },
      faq: [
        { id: "eligible", question: { en: "Is my employee eligible?" }, answer: { en: "Yes, if you declare and pay the maternity contribution for her." } },
        {
          id: "stillbirth",
          question: { en: "What if the baby is stillborn?" },
          answer: { en: "From the 20th week of pregnancy, the mother gets 8 weeks’ salary, 2 of them paid back by RSSB." },
        },
        {
          id: "death",
          question: { en: "What if the mother dies during her leave?" },
          answer: { en: "RSSB pays the rest of the leave to the father or the child’s legal guardian." },
        },
        { id: "rate", question: { en: "What is the maternity contribution?" }, answer: { en: "0.6% of gross salary: 0.3% from you and 0.3% from the employee." }, check: true, ref: "Q-52" },
      ],
      support: [line4044, lineEmail],
      related: { schemeIds: ["maternity-leave"], portalId: "ishema", serviceIds: ["declare-contributions", "contribution-rates"], lifeMomentIds: ["having-a-baby"] },
      sources: ["services/employers.md › Tasks", "schemes/maternity-leave.md › Who it’s for; Contribution; What you get; How employers claim (Ishema, since 10 Jan 2025)", "faq.md › Maternity leave"],
    },
  },
  {
    id: "employers-declare-a-work-accident",
    slug: "declare-a-work-accident",
    audience: "employers",
    title: { en: "Declare a work accident" },
    summary: { en: "And claim reimbursement for occupational hazards, in Ishema" },
    priority: "P2",
    portalId: "ishema",
    schemeIds: ["occupational-hazards"],
    check: false,
    source: "services/employers.md › Tasks",
  },
  {
    id: "join-medical-scheme",
    slug: "join-medical-scheme",
    audience: "employers",
    title: { en: "Join the medical scheme (RAMA)", rw: "Injira mu bwishingizi bw’indwara" },
    summary: { en: "Apply online to enrol your staff and their families" },
    priority: "P2",
    schemeIds: ["medical"],
    check: true,
    ref: "Q-41",
    source: "services/employers.md › Tasks",
  },
  {
    id: "manage-users",
    slug: "manage-users",
    audience: "employers",
    title: { en: "Add colleagues to Ishema" },
    summary: { en: "As users of your company’s account, in Ishema’s settings" },
    priority: "P3",
    portalId: "ishema",
    schemeIds: [],
    check: false,
    source: "services/employers.md › Tasks",
  },
  {
    id: "public-employers",
    slug: "public-employers",
    audience: "employers",
    title: { en: "Public employers" },
    summary: { en: "Ishema with IPPIS; payments approved in IFMIS and paid by BNR" },
    priority: "P3",
    portalId: "ishema",
    schemeIds: ["pension"],
    check: false,
    source: "services/employers.md › Tasks",
  },
  {
    id: "audits",
    slug: "audits",
    audience: "employers",
    title: { en: "Prepare for an RSSB audit" },
    summary: { en: "Who is selected for a compliance and contributions audit" },
    priority: "P3",
    schemeIds: ["pension"],
    check: false,
    source: "services/employers.md › Tasks",
  },
  {
    id: "arrears-and-penalties",
    slug: "arrears-and-penalties",
    audience: "employers",
    title: { en: "Arrears and penalties" },
    summary: { en: "Fines, seized assets, and instalment plans for what is owed" },
    priority: "P2",
    schemeIds: ["pension"],
    check: false,
    source: "services/employers.md › Tasks",
  },

  /* ===== Health facilities ===== */
  {
    id: "become-a-partner",
    slug: "become-a-partner",
    audience: "health-facilities",
    title: { en: "Become an RSSB partner facility", rw: "Uko waba umufatanyabikorwa" },
    summary: { en: "Apply online for RAMA or Mutuelle, any time of year", rw: "Saba kuba umufatanyabikorwa ufitanye amasezerano n’ubwishingizi bw’indwara" },
    priority: "P1",
    portalId: "kwivuza",
    schemeIds: ["medical", "mutuelle"],
    check: false,
    source: "services/health-facilities.md › Tasks",
    page: {
      meta: {
        title: { en: "Become an RSSB partner facility" },
        description: { en: "Apply online, any time of year, for your facility or pharmacy to treat RAMA or Mutuelle de Santé patients. The same six steps for both schemes." },
      },
      outcome: { en: "Apply online, at any time of year, to treat RAMA or Mutuelle de Santé patients and be paid by RSSB." },
      primary: { kind: "portal", label: { en: "Apply on Kwivuza" }, url: "https://kwivuza.rssb.rw/rw/partner-application", host: "kwivuza.rssb.rw/rw/partner-application" },
      glance: [
        { id: "where", label: { en: "Where" }, value: { en: "Online only, on Kwivuza" }, source: "services/health-facilities.md › Tasks" },
        { id: "when", label: { en: "When" }, value: { en: "Open all year" }, note: { en: "Since 8 Jul 2025" }, source: "services/health-facilities.md › Tasks; schemes/medical-rama.md › For health facilities" },
        {
          id: "time",
          label: { en: "How long" },
          value: { en: "About 5 working days on average" },
          note: { en: "RSSB’s target" },
          source: "services/health-facilities.md › Partner application steps",
          check: true,
        },
        { id: "who", label: { en: "Who" }, value: { en: "Every type of facility and pharmacy, in every district" }, source: "services/health-facilities.md › Tasks" },
      ],
      before: {
        heading: { en: "What you need" },
        lead: { en: "The same for RAMA and Mutuelle de Santé." },
        items: [
          { id: "licence", text: { en: "Your operating licence" }, source: "services/health-facilities.md › Partner application steps" },
          { id: "documents", text: { en: "Accreditation, approvals and compliance documents" }, source: "services/health-facilities.md › Partner application steps" },
          { id: "id", text: { en: "Your representative’s ID" }, source: "services/health-facilities.md › Partner application steps" },
          { id: "bank", text: { en: "Your bank details" }, source: "services/health-facilities.md › Partner application steps" },
        ],
      },
      steps: {
        heading: { en: "The application" },
        lead: { en: "Six parts, the same for both schemes" },
        channels: [
          {
            id: "online",
            label: { en: "Online" },
            steps: [
              { id: "facility", title: { en: "Facility information" }, body: { en: "Name, location, ownership and contacts" }, source: "services/health-facilities.md › Partner application steps" },
              { id: "services", title: { en: "Services" }, body: { en: "Specialities, departments and level of care" }, source: "services/health-facilities.md › Partner application steps" },
              { id: "licence", title: { en: "Operating licence" }, source: "services/health-facilities.md › Partner application steps" },
              { id: "documents", title: { en: "Supporting documents" }, body: { en: "Accreditation, approvals and compliance" }, source: "services/health-facilities.md › Partner application steps" },
              { id: "representative", title: { en: "Your representative’s ID" }, source: "services/health-facilities.md › Partner application steps" },
              { id: "bank", title: { en: "Bank details" }, source: "services/health-facilities.md › Partner application steps" },
            ],
            visual: {
              kind: "screen",
              screen: browser(
                "/screens/kwivuza-live-landing.webp",
                "Kwivuza’s sign-in page in Kinyarwanda, with a link for facilities that want to become partners",
                "kwivuza.rssb.rw",
                { x: 0.3, y: 0.6 },
                { x: 0.3, y: 0.6 },
                { width: 1440, height: 900 },
              ),
            },
          },
        ],
      },
      next: {
        heading: { en: "What happens next" },
        items: [
          { id: "review", title: { en: "RSSB reviews your application" }, body: { en: "RAMA clinics and pharmacies also get a field visit." }, source: "services/health-facilities.md › Partner application steps" },
          {
            id: "result",
            title: { en: "You are told the result, with reasons" },
            body: { en: "Eligible or ineligible. Contracts are signed digitally." },
            source: "services/health-facilities.md › Partner application steps",
          },
          {
            id: "rules",
            title: { en: "Two policies come with the contract" },
            body: { en: "The Medical Contracting Policy and the Medical Anti-Fraud Policy." },
            source: "services/health-facilities.md › Rules for partners",
          },
        ],
      },
      faq: [
        {
          id: "who",
          question: { en: "Who can become a partner?" },
          answer: { en: "Every type of health facility, and pharmacies, in every district. Applications are open all year." },
        },
        { id: "both", question: { en: "Do I apply twice for RAMA and Mutuelle?" }, answer: { en: "The steps are the same for both schemes. You can apply for RAMA, Mutuelle de Santé or both." } },
        { id: "paper", question: { en: "Can I apply on paper?" }, answer: { en: "No. Applications are online only." } },
      ],
      support: [line4044, lineEmail],
      related: { schemeIds: ["medical", "mutuelle"], portalId: "kwivuza", serviceIds: ["check-eligibility", "invoice-rssb"] },
      sources: ["services/health-facilities.md › Tasks; Partner application steps; Rules for partners", "schemes/medical-rama.md › For health facilities", "faq.md › Medical (RAMA)"],
    },
  },
  {
    id: "check-eligibility",
    slug: "check-eligibility",
    audience: "health-facilities",
    title: { en: "Check patient eligibility", rw: "Genzura ko umurwayi afite ubwishingizi" },
    summary: { en: "By national ID or RSSB number, in Kwivuza", rw: "Genzura niba umuntu yemerewe gukoresha ubwishingizi bw’indwara" },
    priority: "P1",
    portalId: "kwivuza",
    schemeIds: ["medical", "mutuelle"],
    check: false,
    source: "services/health-facilities.md › Tasks",
    page: {
      meta: {
        title: { en: "Check patient eligibility" },
        description: { en: "Before treating a RAMA or Mutuelle de Santé patient, check their cover in Kwivuza with their national ID or RSSB number." },
      },
      outcome: { en: "Before you treat a RAMA or Mutuelle de Santé patient, confirm their cover in Kwivuza with one number." },
      primary: { kind: "portal", label: { en: "Go to Kwivuza" }, url: KWIVUZA, host: "kwivuza.rssb.rw" },
      glance: [
        { id: "where", label: { en: "Where" }, value: { en: "Kwivuza, at your facility" }, source: "services/health-facilities.md › Tasks" },
        { id: "need", label: { en: "You need" }, value: { en: "The patient’s national ID or RSSB number" }, source: "digital/kwivuza.md › Who uses it, and for what" },
        { id: "who", label: { en: "Who" }, value: { en: "Partner facilities’ staff" }, source: "digital/kwivuza.md › What it is" },
      ],
      steps: {
        heading: { en: "Steps" },
        channels: [
          {
            id: "online",
            label: { en: "In Kwivuza" },
            steps: [
              { id: "sign-in", title: { en: "Sign in to Kwivuza" }, body: { en: "It opens in Kinyarwanda, with English one switch away." }, source: "digital/kwivuza.md › What it is" },
              { id: "number", title: { en: "Enter the patient’s national ID or RSSB number" }, source: "digital/kwivuza.md › Who uses it, and for what" },
              {
                id: "visit",
                title: { en: "Then record the visit" },
                body: { en: "The cashier records visits and vouchers in Kwivuza, without paper." },
                source: "digital/kwivuza.md › Who uses it, and for what",
              },
            ],
            visual: {
              kind: "screen",
              screen: browser("/screens/kwivuza-voucher.webp", "Creating a voucher in Kwivuza: the four steps, then whether the patient is an in or out patient, in sample data", "kwivuza.rssb.rw", { x: 0.55, y: 0.45 }, { x: 0.6, y: 0.45 }),
            },
          },
        ],
      },
      next: {
        heading: { en: "If cover can’t be confirmed" },
        items: [
          {
            id: "patient",
            title: { en: "The patient can call RSSB" },
            body: { en: "When a RAMA member’s eligibility can’t be verified at a hospital, they contact RSSB on 4044 or at a branch." },
            source: "schemes/medical-rama.md › Digital services",
          },
        ],
      },
      faq: [
        { id: "private", question: { en: "Do private clinics take Mutuelle?" }, answer: { en: "Only private hospitals with an agreement with RSSB." } },
        {
          id: "support",
          question: { en: "Where do facility staff get help with Kwivuza?" },
          answer: { en: "Kwivuza has a help centre with guides for facility staff. Its public address is still to be confirmed; call 4044 meanwhile." },
          check: true,
          ref: "Q-75",
        },
      ],
      support: [line4044, lineEmail],
      related: { schemeIds: ["medical", "mutuelle"], portalId: "kwivuza", serviceIds: ["become-a-partner", "visits-and-vouchers"] },
      sources: ["services/health-facilities.md › Tasks", "digital/kwivuza.md › What it is; Who uses it, and for what", "schemes/medical-rama.md › Digital services", "schemes/cbhi-mutuelle.md › What you get", "contact.md › Facts"],
    },
  },
  {
    id: "visits-and-vouchers",
    slug: "visits-and-vouchers",
    audience: "health-facilities",
    title: { en: "Record visits and vouchers" },
    summary: { en: "Visits, vouchers and discharge, without paper" },
    priority: "P2",
    portalId: "kwivuza",
    schemeIds: ["medical", "mutuelle"],
    check: false,
    source: "services/health-facilities.md › Tasks",
  },
  {
    id: "eprescription",
    slug: "eprescription",
    audience: "health-facilities",
    title: { en: "Write ePrescriptions" },
    summary: { en: "For RAMA patients since October 2025, with no paper prescription" },
    priority: "P2",
    portalId: "kwivuza",
    schemeIds: ["medical"],
    check: false,
    source: "services/health-facilities.md › Tasks",
  },
  {
    id: "dispense-medicines",
    slug: "dispense-medicines",
    audience: "health-facilities",
    title: { en: "Dispense medicines" },
    summary: { en: "Kwivuza stops the same product being dispensed twice" },
    priority: "P3",
    portalId: "kwivuza",
    schemeIds: ["medical", "mutuelle"],
    check: false,
    source: "services/health-facilities.md › Tasks",
  },
  {
    id: "invoice-rssb",
    slug: "invoice-rssb",
    audience: "health-facilities",
    title: { en: "Invoice RSSB", rw: "Saba kwishyurwa serivise z’ubuvuzi" },
    summary: { en: "Month-end invoices, revisions and delivery notes in Kwivuza" },
    priority: "P2",
    portalId: "kwivuza",
    schemeIds: ["medical", "mutuelle"],
    check: false,
    source: "services/health-facilities.md › Tasks",
  },
  {
    id: "add-practitioners",
    slug: "add-practitioners",
    audience: "health-facilities",
    title: { en: "Add practitioners" },
    summary: { en: "Your facility’s admin adds doctors and staff in Kwivuza" },
    priority: "P3",
    portalId: "kwivuza",
    schemeIds: [],
    check: false,
    source: "services/health-facilities.md › Tasks",
  },
  {
    id: "get-support",
    slug: "get-support",
    audience: "health-facilities",
    title: { en: "Get support" },
    summary: { en: "Kwivuza’s help centre and guides for facility staff" },
    priority: "P2",
    portalId: "kwivuza",
    schemeIds: [],
    check: true,
    ref: "Q-75",
    source: "services/health-facilities.md › Tasks",
  },
];

/* ---------- The services overview (T16) ---------- */

export const servicesOverview: ServicesOverview = {
  meta: {
    title: { en: "All services" },
    description: { en: "Every task you can do with RSSB, for individuals, employers and health facilities: where to do it, and what you need." },
  },
  hero: {
    title: { en: "What do you need to do?" },
    lead: { en: "Every task for members, employers and health facilities. Most are online, and the rest are a phone call or a branch away." },
    searchLabel: { en: "Search for a task" },
    searchPlaceholder: { en: "Search" },
    searchSubmit: { en: "Search" },
  },
  list: {
    heading: { en: "Every task, by who it’s for" },
    lead: { en: "Narrow the list by who you are, or by scheme." },
    filterLabel: { en: "Filter tasks" },
    audienceLabel: { en: "For" },
    schemeLabel: { en: "Scheme" },
    countOne: { en: "1 task" },
    countOther: { en: "{count} tasks" },
    clearLabel: { en: "Clear all" },
    emptyLabel: { en: "No task matches both filters" },
    comingLabel: { en: "Page coming" },
    pendingLabel: { en: "Not yet online here" },
    hubLabel: { en: "Everything for" },
  },
  moments: {
    heading: { en: "Or start from a moment in your life" },
    lead: { en: "What RSSB does for you, and what to do, in order." },
  },
};

/* ---------- Words around the content ---------- */

export const servicePageUi: ServicePageUi = {
  breadcrumbHome: { en: "Home" },
  breadcrumbServices: { en: "Services" },
  glanceHeading: { en: "At a glance" },
  stepLabel: { en: "Step" },
  channelsLabel: { en: "Ways to do it" },
  stepsHeading: { en: "Steps" },
  beforeHeading: { en: "Before you start" },
  nextHeading: { en: "What happens next" },
  problemsHeading: { en: "Problems and questions" },
  somethingWrong: { en: "Something wrong?" },
  relatedHeading: { en: "Related" },
  relatedSchemesLabel: { en: "Schemes and portal" },
  relatedTasksLabel: { en: "Other tasks" },
  dialLabel: { en: "Dial" },
  noticeLabel: { en: "Latest change" },
  videoHeading: { en: "Watch how" },
  comingLabel: { en: "Page coming" },
  pendingLabel: { en: "Guides on the way" },
};
