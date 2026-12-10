import type { ChipGroup, PhoneAndUssdPage, Portal, PortalPageUi, PortalsOverview, ProductScreen, VideoRef } from "@/content/types";

/*
 * The four portals and their pages (T4), the portals overview and the phone and USSD page. Every fact
 * comes from rssb-web-research/content/topics/: digital/{imisanzu,ishema,kwivuza,ejoheza,ussd,
 * mobile-apps}.md, services/*.md, fact-sheet.md, news-timeline.md, stories.md, faq.md, contact.md.
 * Figures live in ./figures.ts (IMI-, ISH-, KWI-, EJO- and F- rows).
 *
 * Product screens: the design-system example screens and RSSB's own promotional images in
 * public/screens (docs/ASSETS.md › Product screens). They use sample people and numbers, so the alt
 * text says what the screen is for and never presents it as live data. `focus` is the part of the
 * screen a narrow frame keeps in view.
 *
 * Kinyarwanda: only RSSB's own text (TRANSLATION.md › Portals). Everything else falls back to English.
 */

/* ---------- Screens ---------- */

const W = 1920;
const H = 1200;
// The Ishema dashboard is cut to 990: its sample "due by 15 December 2026" banner was taken out (T8).
const DASHBOARD_H = 990;
const PHONE_W = 780;
const PHONE_H = 1688;

type Point = { x: number; y: number };

function browser(src: string, alt: string, address: string, focus: Point, size: { width: number; height: number } = { width: W, height: H }, zoom?: number, focusSmall?: Point): ProductScreen {
  return { frame: "browser", address, focus, focusSmall, zoom, image: { src, width: size.width, height: size.height, alt: { en: alt } } };
}

function phone(src: string, alt: string, focus: { x: number; y: number } = { x: 0.5, y: 0 }): ProductScreen {
  return { frame: "phone", focus, image: { src, width: PHONE_W, height: PHONE_H, alt: { en: alt } } };
}

/* ---------- Videos (docs/VIDEOS.md, public/posters/videos.json) ---------- */

const kinyarwanda = { en: "Kinyarwanda" };

export const videos: Record<string, VideoRef> = {
  introIshema: {
    id: "zuE8h3gaIYo",
    title: "Introducing Ishema - a new online platform for filing payroll taxes",
    titleLang: "en",
    about: { en: "A short introduction to Ishema for employers, released on launch day" },
    date: "22 May 2025",
    language: { en: "English" },
    poster: { src: "/posters/zuE8h3gaIYo.webp", width: 1280, height: 720, alt: { en: "" } },
  },
  declare: {
    id: "kattH7K9e1s",
    title: "Uko ukora declaration ku rubuga ISHEMA",
    titleLang: "rw",
    about: { en: "Step by step: filing a monthly declaration. RSSB’s most-watched tutorial" },
    date: "25 Mar 2025",
    language: kinyarwanda,
    poster: { src: "/posters/kattH7K9e1s.webp", width: 640, height: 480, alt: { en: "" } },
    screen: browser("/screens/ishema-monthly-declaration.webp", "", "ishema.rssb.rw", { x: 0.5, y: 0.35 }),
  },
  firstTime: {
    id: "YPPpCRcZI7I",
    title: "Ibisabwa ku gukoresha urubuga Ishema bwa mbere",
    titleLang: "rw",
    about: { en: "What you need before you use Ishema for the first time" },
    date: "11 Feb 2025",
    language: kinyarwanda,
    poster: { src: "/posters/YPPpCRcZI7I.webp", width: 640, height: 480, alt: { en: "" } },
    screen: browser("/screens/ishema-registration-hub.webp", "", "ishema.rssb.rw", { x: 0.35, y: 0.3 }),
  },
  colleague: {
    id: "i2Hpie09WIQ",
    title: "Uko ushobora kongera mugenzi wawe mukorana ku rubuga Ishema",
    titleLang: "rw",
    about: { en: "Adding a colleague as a user of your company’s account" },
    date: "11 Feb 2025",
    language: kinyarwanda,
    poster: { src: "/posters/i2Hpie09WIQ.webp", width: 640, height: 480, alt: { en: "" } },
    screen: browser("/screens/ishema-no-employees.webp", "", "ishema.rssb.rw", { x: 0.55, y: 0.45 }),
  },
  ejoheza: {
    id: "XXiQblSjPkg",
    title: "Iteganyirize na EjoHeza: Episode 1",
    titleLang: "rw",
    about: { en: "The first episode of RSSB’s series on saving with EjoHeza" },
    date: "11 Nov 2024",
    language: kinyarwanda,
    poster: { src: "/posters/XXiQblSjPkg.webp", width: 1280, height: 720, alt: { en: "" } },
  },
};

/* ---------- Shared chip groups ---------- */

// services/employers.md › Payment channels.
const ishemaBanks: ChipGroup = {
  id: "banks",
  label: { en: "Banks" },
  chips: ["Bank of Kigali", "Equity", "BPR", "I&M", "Access", "Ecobank", "Bank of Africa", "GT Bank", "Zigama CSS", "NCBA"].map((b) => ({ label: { en: b } })),
};

/* ---------- The four portals ---------- */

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
        focus: { x: 0.3, y: 0.2 },
        image: {
          src: "/screens/imisanzu-life-certificate.webp",
          width: 1920,
          height: 1200,
          alt: { en: "Imisanzu on a computer: the page for sending your yearly life certificate" },
        },
      },
    ],
    // The homepage stage (9 Dec 2026): the statement, sharp and as the library describes the portal; the
    // life-certificate screen's face photo contradicts the library (certificates are checked through Irembo).
    stage: phone("/screens/imisanzu-pension-statement-phone.webp", "Imisanzu on a phone: contributions listed month by month, with the employer and the amount paid, in sample data"),
    figureIds: [],
    check: false,
    // services/individuals.md › Tasks.
    tasks: [{ en: "Check every contribution", rw: "Reba imisanzu yawe" }, { en: "Apply for a pension" }, { en: "Download a contribution record" }],
    page: {
      meta: {
        title: { en: "Imisanzu, the member portal" },
        description: {
          en: "See every pension contribution your employers paid, report one that is missing, and apply for a pension online with Imisanzu, RSSB’s portal for members.",
        },
      },
      hero: {
        eyebrow: { en: "For members, pensioners and survivors" },
        // imisanzu.md › Summary.
        title: { en: "See every contribution your employers paid" },
        lead: {
          en: "Imisanzu lays out your pension record employer by employer and year by year, warns you when a payment is missing, and takes your pension application online.",
        },
        featuresLabel: { en: "See what you can do" },
        // RSSB’s own promotional image of the member dashboard (salary breakdown, retirement projection, history).
        screen: browser(
          "/screens/imisanzu-rssb-mockup.webp",
          "Imisanzu’s member dashboard, in RSSB’s promotional image: a salary breakdown, a retirement projection and the contribution history, with sample data",
          "imisanzu.rssb.rw",
          { x: 0.51, y: 0.43 },
          { width: 1600, height: 1043 },
          1.3,
          { x: 0.33, y: 0.5 },
        ),
      },
      numbers: {
        heading: { en: "Imisanzu in numbers" },
        lead: { en: "From the launch and its pilot. A current count of members using Imisanzu is not yet published." },
        figureIds: ["IMI-01", "IMI-02", "IMI-03"],
      },
      // imisanzu.md › The problem it solved; Features.
      beforeAfter: {
        heading: { en: "Missing contributions no longer wait for retirement" },
        lead: { en: "Some employers took pension from salaries and never paid it to RSSB. Members used to find out only when they retired." },
        beforeLabel: { en: "Before Imisanzu" },
        afterLabel: { en: "With Imisanzu" },
        items: [
          {
            id: "unpaid",
            before: { en: "An employer could deduct your pension and keep it, sometimes for up to 10 years, without you knowing" },
            after: { en: "Contribution health shows your last 12 months and flags a month that was not paid, so you can report it" },
            stamp: { asAt: "Feb 2023", source: { en: "The New Times" }, check: true },
          },
          {
            id: "record",
            before: { en: "You learned what had been paid for you when you came to retire" },
            after: { en: "Your whole record, every employer and every year, is there each time you sign in" },
          },
        ],
      },
      features: {
        heading: { en: "What you can do in Imisanzu" },
        lead: { en: "No papers, no trips: your record, your pension and your details in one place, in English or Kinyarwanda." },
        listLabel: { en: "Imisanzu features" },
        items: [
          {
            id: "contributions",
            title: { en: "Every contribution, employer by employer" },
            body: {
              en: "See what each employer paid for you, month by month and year by year, with your salary breakdown. Download an official record to share when someone asks for proof.",
            },
            screen: phone("/screens/imisanzu-pension-statement-phone.webp", "Imisanzu on a phone: contributions listed month by month, with the employer and the amount paid, in sample data"),
          },
          {
            id: "apply",
            title: { en: "Apply for your pension online" },
            body: {
              en: "Old-age, survivors’ and invalidity pensions are applied for here. Your eligibility is checked for you, and you can follow the application as it moves.",
            },
            screen: browser(
              "/screens/imisanzu-life-certificate.webp",
              "Imisanzu on a computer: sending the yearly life certificate that keeps a pension paid, in sample data",
              "imisanzu.rssb.rw",
              { x: 0.45, y: 0.3 }, undefined, undefined, { x: 0.47, y: 0.3 }),
          },
          {
            id: "details",
            title: { en: "Your details, and who may see them" },
            body: {
              en: "Correct your personal details, claim a contribution that never arrived, or merge two RSSB numbers. A bank sees your record only with your consent, for one month, withdrawable.",
            },
            screen: browser("/screens/imisanzu-settings.webp", "Imisanzu’s profile settings on a computer: contact details, messages and consents, in sample data", "imisanzu.rssb.rw", { x: 0.45, y: 0.22 }, undefined, undefined, { x: 0.42, y: 0.22 }),
          },
          {
            id: "reminders",
            title: { en: "Reminders, in your language" },
            body: {
              en: "Voluntary savers get their declarations, receipts and a reminder before each payment is due. Every screen in Imisanzu works in Kinyarwanda and in English.",
            },
            screen: phone("/screens/imisanzu-messages-phone.webp", "Imisanzu in Kinyarwanda on a phone: the text message settings, in sample data"),
          },
        ],
      },
      roles: {
        heading: { en: "Who signs in to Imisanzu" },
        lead: { en: "Anyone with an RSSB number: sign in with your phone number, email, national ID or passport." },
        items: [
          {
            id: "members",
            title: { en: "Members at work" },
            icon: "briefcase",
            tasks: [{ en: "Follow your contributions" }, { en: "Report a missing month" }, { en: "Plan with the pension calculator" }],
          },
          {
            id: "pensioners",
            title: { en: "Pensioners" },
            icon: "calendar-tick",
            tasks: [{ en: "Send the life certificate each January" }, { en: "Keep RAMA medical cover" }, { en: "Download a pension certificate" }],
          },
          {
            id: "survivors",
            title: { en: "Survivors" },
            icon: "people",
            tasks: [{ en: "Apply for a survivors’ pension" }, { en: "Start the application without signing in" }, { en: "Track its status" }],
          },
          {
            id: "abroad",
            title: { en: "Members abroad" },
            icon: "global",
            tasks: [{ en: "Sign in with a consular card" }, { en: "Pay into the voluntary pension" }, { en: "Get receipts and reminders" }],
          },
        ],
      },
      start: {
        heading: { en: "Get started with Imisanzu" },
        steps: [
          {
            id: "sign-in",
            title: { en: "Sign in" },
            body: { en: "Use your phone number, email, national ID or passport. Abroad, your consular card works too." },
          },
          {
            id: "check",
            title: { en: "Check your contributions", rw: "Reba imisanzu yawe" },
            body: { en: "Look through each employer and year. If a month is missing, ask that employer first." },
            link: { label: { en: "Check my contributions" }, path: "/services/individuals/check-contributions" },
          },
          {
            id: "report",
            title: { en: "Report what is missing" },
            body: { en: "Use the claim button to report a missing payment or merge two RSSB numbers." },
            link: { label: { en: "Report missing contributions" }, path: "/services/individuals/report-missing-contributions" },
          },
          {
            id: "apply",
            title: { en: "Apply for a pension", rw: "Saba pansiyo iyo ari yo yose" },
            body: { en: "When you reach retirement, apply in Imisanzu and choose whether to keep RAMA." },
            link: { label: { en: "Apply for an old-age pension" }, path: "/services/individuals/apply-old-age-pension" },
          },
        ],
      },
      worksWith: {
        heading: { en: "What Imisanzu connects to" },
        lead: { en: "The checks that used to need paper happen between systems." },
        groups: [
          {
            id: "government",
            label: { en: "Checked for you" },
            chips: [{ label: { en: "Irembo, for certificates of being alive" } }, { label: { en: "Your national ID record" } }],
          },
          {
            id: "shared",
            label: { en: "Shared with your consent" },
            chips: [{ label: { en: "Your bank, for one month at a time" } }],
          },
          {
            id: "cover",
            label: { en: "Chosen when you retire" },
            chips: [{ label: { en: "RAMA medical cover" } }],
          },
        ],
      },
      help: {
        heading: { en: "Help with Imisanzu" },
        lead: { en: "Call RSSB free, or write to us. Branch opening hours are not published yet." },
        lines: [
          { id: "call", label: { en: "Toll-free line" }, value: { en: "4044" }, href: "tel:4044" },
          { id: "email", label: { en: "Email" }, value: { en: "info@rssb.rw" }, href: "mailto:info@rssb.rw" },
        ],
        faqHeading: { en: "Questions about Imisanzu" },
        // faq.md › Pension; answers from services/individuals.md › Tasks.
        faq: [
          {
            id: "missing",
            question: { en: "A past employer’s contributions are missing. What do I do?" },
            answer: { en: "Ask that employer first. If the months are still missing, report them with the claim button in Imisanzu, or at a branch." },
          },
          {
            id: "numbers",
            question: { en: "I have several RSSB numbers" },
            answer: { en: "File a claim in Imisanzu to merge them, so every contribution counts towards one pension." },
          },
          {
            id: "phones",
            question: { en: "Phone numbers on my account aren’t mine" },
            answer: { en: "Dial *125# to remove numbers registered in your name that aren’t yours, then update your details in Imisanzu." },
          },
          {
            id: "birth",
            question: { en: "My date of birth is wrong" },
            answer: { en: "Correct it with a claim in Imisanzu. Your eligibility for a pension is checked against your national ID." },
          },
          {
            id: "calculator",
            question: { en: "Can I estimate my pension without signing in?" },
            answer: { en: "Yes. The pension calculator is public: enter your age, retirement age, years worked and gross salary." },
          },
        ],
      },
      explore: {
        heading: { en: "Keep exploring" },
        portalsLabel: { en: "Other portals" },
        schemesLabel: { en: "Schemes you manage in Imisanzu" },
        schemeIds: ["pension", "occupational-hazards"],
      },
      applicationCategory: "FinanceApplication",
      languages: ["en", "rw"],
      /*
       * Batch B (9 Dec 2026, plan-B.md › Imisanzu). digital/imisanzu.md:6, 13, 14, 18–30, 35, 39, 51;
       * services/individuals.md:13–25. The record is drawn, not data: no amounts, names or other numbers.
       */
      story: {
        kind: "imisanzu",
        hero: {
          screen: phone("/screens/imisanzu-pension-statement-phone.webp", "Imisanzu on a phone: contributions listed month by month, with the employer and the amount paid, in sample data"),
          layout: "split",
          second: { label: { en: "See what you can do" }, path: "#more" },
        },
        faqIds: ["missing", "numbers", "phones", "birth", "calculator"],
        record: {
          heading: { en: "Every month, and who paid it" },
          lead: {
            en: "Some employers took pension from salaries and never paid it to RSSB, sometimes for up to ten years. Members found out only when they retired. Imisanzu shows every month as it is paid, and flags the one that wasn’t.",
          },
          months: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"].map((m) => ({ en: m })),
          firstRow: { en: "5 years ago" },
          lastRow: { en: "This year" },
          key: {
            first: { en: "Your first employer" },
            next: { en: "Your next employer" },
            now: { en: "Your employer now" },
            gap: { en: "Taken from your pay, not paid" },
          },
          gapTag: { en: "Not paid. Imisanzu flags it." },
          window: { en: "Contribution health: your last 12 months" },
          nowLabel: { en: "Now" },
          action: { label: { en: "Report a missing contribution" }, path: "/services/individuals/check-contributions" },
        },
        more: {
          heading: { en: "What else you do in Imisanzu" },
          cell: {
            title: { en: "Reminders, in English or Kinyarwanda" },
            body: { en: "Payment reminders for the voluntary pension, and the status of a pension application as it moves." },
            screen: browser(
              "/screens/imisanzu-settings.webp",
              "Imisanzu’s profile settings on a computer: contact details, messages and consents, in sample data",
              "imisanzu.rssb.rw",
              { x: 0.45, y: 0.22 },
              undefined,
              undefined,
              { x: 0.42, y: 0.22 },
            ),
          },
          listLabel: { en: "Also in Imisanzu" },
          items: [
            { id: "calculator", title: { en: "The public pension calculator, no sign-in" } },
            { id: "reports", title: { en: "Contribution reports and pension certificates" } },
            { id: "voluntary", title: { en: "Join the voluntary pension" } },
            { id: "accidents", title: { en: "Declare a work accident or illness" } },
            { id: "corrections", title: { en: "Correct your details, or merge RSSB numbers" } },
            { id: "bank", title: { en: "Share your record with your bank, for one month" } },
            { id: "rama", title: { en: "Keep RAMA when you retire" } },
          ],
        },
        pilot: {
          heading: { en: "The pilot, and why" },
          quote: {
            // digital/imisanzu.md:51. The library does not name the speaker there.
            text: { en: "The platform really puts the power of information in the hands of our members." },
            who: { en: "RSSB’s chief executive, at the launch" },
            stamp: { asAt: "Feb 2023", source: { en: "The New Times" }, check: false },
          },
          figureIds: ["IMI-02", "IMI-03", "IMI-01"],
        },
      },
    },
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
        focus: { x: 0.3, y: 0.15 },
        image: {
          src: "/screens/ishema-dashboard.webp",
          width: 1920,
          height: DASHBOARD_H,
          alt: { en: "Ishema’s employer dashboard: employees declared, contributions paid by month and recent declarations" },
        },
      },
    ],
    figureIds: ["F-18"],
    check: false,
    // services/employers.md › Tasks.
    tasks: [{ en: "Declare PAYE and contributions" }, { en: "Pay by bank or mobile money" }, { en: "Claim maternity leave", rw: "Saba kwishyurwa ikiruhuko cyo kubyara" }],
    page: {
      meta: {
        title: { en: "Ishema, the employer portal" },
        description: {
          en: "Declare and pay PAYE and every RSSB contribution together on Ishema: upload your payroll once, get one invoice, and pay by bank or mobile money.",
        },
      },
      hero: {
        eyebrow: { en: "For employers" },
        // ishema.md › What it is (hero: "Upload your payroll once…").
        title: { en: "Upload your payroll once, file in a few clicks" },
        lead: {
          en: "Ishema is where employers in Rwanda declare and pay PAYE and every RSSB contribution together, in Kinyarwanda, English or French. Built with the Rwanda Revenue Authority by RSSB’s own Digital Factory.",
        },
        featuresLabel: { en: "See what you can do" },
        screen: browser(
          "/screens/ishema-dashboard.webp",
          "Ishema’s employer dashboard: employees declared, contributions due, payments by month and recent declarations, in sample data",
          "ishema.rssb.rw",
          { x: 0.4, y: 0.21 },
          { width: W, height: DASHBOARD_H },
          undefined,
          { x: 0.33, y: 0.15 },
        ),
      },
      numbers: {
        heading: { en: "Ishema in numbers" },
        lead: { en: "From its first year in service. Full migration of employers was targeted for February 2026." },
        figureIds: ["F-18", "ISH-01", "ISH-02", "ISH-03"],
      },
      // ishema.md › Before Ishema (the problem); Figures.
      beforeAfter: {
        heading: { en: "From 23 manual steps to 2" },
        lead: { en: "Contributions used to go through RRA’s eTax, one filing at a time. This is what changed for employers." },
        beforeLabel: { en: "Before Ishema" },
        afterLabel: { en: "With Ishema" },
        items: [
          {
            id: "steps",
            label: { en: "Manual steps to file" },
            beforeValue: { en: "23" },
            afterValue: { en: "2" },
            before: { en: "Deductions worked out by hand, a separate filing for each scheme" },
            after: { en: "One payroll list, kept on Ishema, files every scheme at once" },
            stamp: { asAt: "2025", source: { en: "The New Times" }, check: true },
          },
          {
            id: "maternity",
            label: { en: "Days to reimburse maternity leave" },
            beforeValue: { en: "Up to 63" },
            afterValue: { en: "Under 30" },
            before: { en: "Maternity claims went in on paper" },
            after: { en: "Claims go online, in Ishema, since 10 January 2025" },
            stamp: { asAt: "2025", source: { en: "The New Times" }, check: true },
          },
          {
            id: "mismatch",
            before: { en: "Amounts declared and amounts paid often did not match, and public payments arrived without a declaration number" },
            after: { en: "Each declaration comes with its own invoice, and the payment is confirmed in real time" },
          },
          {
            id: "letters",
            before: { en: "Employer accounts were opened by hand, followed by heavy audits and paper reminder letters" },
            after: { en: "Employers register themselves and see their compliance status at any time" },
          },
        ],
      },
      features: {
        heading: { en: "What you can do in Ishema" },
        lead: { en: "Every month’s payroll work, from the first employee to the receipt, in Kinyarwanda, English or French." },
        listLabel: { en: "Ishema features" },
        items: [
          {
            id: "payroll",
            title: { en: "Keep one payroll list" },
            body: {
              en: "Store your payroll on Ishema instead of uploading it every month. Ishema calculates each employee’s contribution to every scheme, and the PAYE, for you.",
            },
            screen: browser("/screens/ishema-monthly-declaration.webp", "Ishema’s monthly declaration on a computer: uploading the payroll file, in sample data", "ishema.rssb.rw", { x: 0.55, y: 0.35 }, undefined, undefined, { x: 0.62, y: 0.3 }),
          },
          {
            id: "declare",
            title: { en: "One declaration, one invoice" },
            body: {
              en: "File PAYE and every RSSB scheme in a single declaration. The invoice is generated for you. From November 2026, pension and work-injury cover each get their own payment number.",
            },
            screen: browser(
              "/screens/ishema-rssb-mockup.webp",
              "Ishema’s declaration steps, in RSSB’s promotional image: select the declaration, validate the payroll, review and submit",
              "ishema.rssb.rw",
              { x: 0.45, y: 0.55 },
              { width: 1600, height: 1057 },
              1.2,
              { x: 0.4, y: 0.62 },
            ),
          },
          {
            id: "pay",
            title: { en: "Pay the way you already pay" },
            body: {
              en: "Pay through your bank, internet banking, MTN MoMo or Airtel Money, and see the payment confirmed straight away, with a receipt.",
            },
            screen: browser("/screens/ishema-paying-contributions.webp", "Paying contributions on Ishema by mobile money or bank transfer, with the amount for each scheme, in sample data", "ishema.rssb.rw", { x: 0.4, y: 0.5 }, undefined, undefined, { x: 0.33, y: 0.45 }),
          },
          {
            id: "compliance",
            title: { en: "Know where you stand" },
            body: {
              en: "See your contribution history and whether you are compliant, a non-filer or partly paid. Request, view and print a clearance certificate from the same place.",
            },
            screen: browser("/screens/ishema-dashboard.webp", "Ishema’s dashboard: contributions paid month by month and the status of recent declarations, in sample data", "ishema.rssb.rw", { x: 0.55, y: 0.69 }, { width: W, height: DASHBOARD_H }, undefined, { x: 0.3, y: 0.66 }),
          },
          {
            id: "register",
            title: { en: "Register, then add your staff" },
            body: {
              en: "Register your company with its matricule number. Create RSSB numbers for new employees: Ishema maps each national ID to the right number.",
            },
            screen: browser("/screens/ishema-registration-hub.webp", "Registering a company on Ishema: company details, address, bank account and employees, in sample data", "ishema.rssb.rw", { x: 0.4, y: 0.45 }, undefined, undefined, { x: 0.46, y: 0.5 }),
          },
        ],
      },
      roles: {
        heading: { en: "Who works in Ishema" },
        lead: { en: "Every employer in Rwanda, private or public, and the people they choose to give access." },
        items: [
          {
            id: "private",
            title: { en: "Private employers" },
            icon: "building",
            tasks: [{ en: "Declare and pay each month" }, { en: "Claim maternity reimbursements" }, { en: "Declare work accidents" }],
          },
          {
            id: "public",
            title: { en: "Public institutions" },
            icon: "bank",
            tasks: [{ en: "Payroll comes from IPPIS" }, { en: "Payments approved in IFMIS" }, { en: "Funds disbursed by BNR" }],
          },
          {
            id: "colleagues",
            title: { en: "Colleagues you add" },
            icon: "profile-2user",
            tasks: [{ en: "Added as system users in settings" }, { en: "Shown how in an RSSB video tutorial" }],
          },
          {
            id: "rra",
            title: { en: "Rwanda Revenue Authority" },
            icon: "receipt-text",
            tasks: [{ en: "Receives PAYE through Ishema" }, { en: "Keeps eTax for other taxes" }, { en: "Shares the platform with RSSB" }],
          },
        ],
      },
      start: {
        heading: { en: "Get started with Ishema" },
        steps: [
          {
            id: "register",
            title: { en: "Register your business", rw: "Andikisha Ikigo cyawe" },
            body: { en: "Sign up with your company’s matricule number. Your old records come with you." },
            link: { label: { en: "Register your business" }, path: "/services/employers/register-your-business" },
          },
          {
            id: "numbers",
            title: { en: "Add your employees" },
            body: { en: "New staff without an RSSB number get one from their national ID." },
            link: { label: { en: "Create RSSB numbers" }, path: "/services/employers/create-rssb-numbers" },
          },
          {
            id: "declare",
            title: { en: "Declare each month" },
            body: { en: "Confirm the payroll and submit. PAYE and contributions go in together." },
            link: { label: { en: "Declare contributions" }, path: "/services/employers/declare-contributions" },
          },
          {
            id: "pay",
            title: { en: "Pay the invoice" },
            body: { en: "Choose a bank or mobile money. Pension and work-injury cover are paid separately from November 2026." },
            link: { label: { en: "Pay contributions" }, path: "/services/employers/pay-contributions" },
          },
        ],
      },
      videos: {
        heading: { en: "Watch how it works" },
        lead: { en: "RSSB’s own tutorials. The step-by-step guides are in Kinyarwanda." },
        items: [videos.introIshema, videos.declare, videos.firstTime, videos.colleague],
      },
      worksWith: {
        heading: { en: "What Ishema works with" },
        lead: { en: "Government systems, banks and mobile money, so a declaration never has to be typed twice." },
        groups: [
          {
            id: "government",
            label: { en: "Government" },
            chips: [
              { label: { en: "RRA, for PAYE" } },
              { label: { en: "IPPIS, MIFOTRA" } },
              { label: { en: "IFMIS, MINECOFIN" } },
              { label: { en: "BNR" } },
              { label: { en: "NIDA" } },
            ],
          },
          ishemaBanks,
          { id: "mobile", label: { en: "Mobile money" }, chips: [{ label: { en: "MTN MoMo" } }, { label: { en: "Airtel Money" } }] },
        ],
      },
      help: {
        heading: { en: "Help with Ishema" },
        lead: { en: "Call RSSB free, write to us, or watch the tutorials above." },
        lines: [
          { id: "call", label: { en: "Toll-free line" }, value: { en: "4044" }, href: "tel:4044" },
          { id: "email", label: { en: "Email" }, value: { en: "info@rssb.rw" }, href: "mailto:info@rssb.rw" },
        ],
        faqHeading: { en: "Questions about Ishema" },
        // faq.md › Employers (Ishema); answers from services/employers.md.
        faq: [
          {
            id: "etax",
            question: { en: "Does Ishema replace RRA eTax?" },
            answer: { en: "No. Ishema handles payroll taxes only. Keep using eTax for every other tax." },
          },
          {
            id: "payroll-taxes",
            question: { en: "What are payroll-based taxes?" },
            answer: { en: "PAYE, plus the RSSB contributions you deduct from salaries and pay as an employer." },
          },
          {
            id: "register",
            question: { en: "How do I register?" },
            answer: { en: "Sign up on ishema.rssb.rw with your company’s matricule number." },
          },
          {
            id: "records",
            question: { en: "Will I keep my old records?" },
            answer: { en: "Yes. Your history comes across, so past declarations stay visible." },
          },
          {
            id: "rates",
            question: { en: "What rates does Ishema apply?" },
            answer: {
              en: "Pension is 12% (6% + 6%) until December 2026 and 14% (7% + 7%) from January 2027; work-injury cover is 2%, paid by the employer.",
            },
          },
        ],
      },
      explore: {
        heading: { en: "Keep exploring" },
        portalsLabel: { en: "Other portals" },
        schemesLabel: { en: "Schemes you declare in Ishema" },
        schemeIds: ["pension", "maternity-leave", "occupational-hazards", "medical"],
      },
      applicationCategory: "BusinessApplication",
      languages: ["rw", "en", "fr"],
      /*
       * Batch B (9 Dec 2026, plan-B.md › Ishema). digital/ishema.md:6, 11, 14, 17–24, 29, 35–41, 48–60,
       * 74–76; services/employers.md:12–23. The drawing does not say which two steps remain (the library
       * doesn't), nor "one invoice" (pension and work-injury cover are paid separately from Nov 2026).
       */
      story: {
        kind: "ishema",
        hero: {
          screen: browser(
            "/screens/ishema-monthly-declaration.webp",
            "Ishema’s monthly declaration on a computer: uploading the payroll file, in sample data",
            "ishema.rssb.rw",
            { x: 0.55, y: 0.35 },
            undefined,
            undefined,
            { x: 0.62, y: 0.3 },
          ),
          layout: "wide",
          second: { label: { en: "Register your business" }, path: "/services/employers/register-your-business" },
        },
        faqIds: ["etax", "payroll-taxes", "register", "records", "rates"],
        untangle: {
          heading: { en: "From 23 manual steps to 2" },
          lead: { en: "Contributions used to go through RRA eTax, a filing for each scheme, worked out by hand." },
          before: {
            label: { en: "Before Ishema" },
            start: { en: "Your payroll" },
            end: { en: "Paid" },
            loops: [
              { en: "Filed through RRA eTax" },
              { en: "A filing for each scheme" },
              { en: "Deductions worked out by hand" },
              { en: "Accounts created by hand" },
              { en: "Payments without a declaration number" },
              { en: "Amounts declared and paid didn’t match" },
              { en: "Audits and paper reminder letters" },
            ],
          },
          after: {
            label: { en: "With Ishema" },
            stations: [
              { en: "Your payroll, uploaded once" },
              { en: "Ishema works out what’s due for each scheme and PAYE" },
              { en: "Paid, with confirmation in real time" },
            ],
          },
          result: {
            text: { en: "Manual steps in a monthly filing: 23 before Ishema, 2 with it" },
            stamp: { asAt: "2025", source: { en: "The New Times" }, check: true },
          },
        },
        figures: {
          heading: { en: "Ishema in figures" },
          lead: { en: "From its first year in service. Full migration of employers was targeted for February 2026." },
          figureIds: ["F-18", "ISH-01", "ISH-02"],
        },
        bento: {
          heading: { en: "What you do in Ishema" },
          lead: { en: "Every month’s payroll work, from the first employee to the receipt." },
          cells: [
            {
              id: "compliance",
              title: { en: "Know where you stand" },
              body: { en: "Your contribution history and whether you are compliant, a non-filer or partly paid. Request, view and print a clearance certificate." },
              screen: browser(
                "/screens/ishema-dashboard.webp",
                "Ishema’s dashboard: contributions paid month by month and the status of recent declarations, in sample data",
                "ishema.rssb.rw",
                { x: 0.4, y: 0.21 },
                { width: W, height: DASHBOARD_H },
                undefined,
                { x: 0.33, y: 0.15 },
              ),
              link: { label: { en: "Get a clearance certificate" }, path: "/services/employers/clearance-certificate" },
            },
            {
              id: "pay",
              title: { en: "Pay" },
              body: {
                en: "By bank, internet banking, MTN MoMo or Airtel Money, confirmed in real time. Pension and work-injury cover are paid separately from the November 2026 declaration.",
              },
              link: { label: { en: "Pay contributions" }, path: "/services/employers/pay-contributions" },
            },
            {
              id: "maternity",
              title: { en: "Maternity leave and work accidents" },
              body: { en: "Claim maternity leave reimbursement, online since 10 January 2025, and declare work accidents." },
              link: { label: { en: "Claim maternity leave" }, path: "/services/employers/claim-maternity-leave" },
            },
            {
              id: "employees",
              title: { en: "Add your employees" },
              body: { en: "New staff without an RSSB number get one from their national ID." },
              link: { label: { en: "Create RSSB numbers" }, path: "/services/employers/create-rssb-numbers" },
            },
            {
              id: "register",
              title: { en: "Register your business" },
              body: { en: "With your company’s matricule number. Your old records come with you." },
              screen: browser(
                "/screens/ishema-registration-hub.webp",
                "Registering a company on Ishema: company details, address, bank account and employees, in sample data",
                "ishema.rssb.rw",
                { x: 0.4, y: 0.45 },
                undefined,
                undefined,
                { x: 0.46, y: 0.5 },
              ),
              link: { label: { en: "Register your business" }, path: "/services/employers/register-your-business" },
            },
            {
              id: "works-with",
              title: { en: "Works with" },
              body: { en: "RRA for PAYE, IPPIS for public payroll, IFMIS for public payment approvals, BNR for disbursement and NIDA for identity." },
              names: [
                { name: "RRA", role: { en: "PAYE" } },
                { name: "IPPIS", role: { en: "Public payroll" } },
                { name: "IFMIS", role: { en: "Public payment approvals" } },
                { name: "BNR", role: { en: "Disbursement" } },
                { name: "NIDA", role: { en: "Identity" } },
              ],
            },
          ],
        },
        watch: {
          heading: { en: "Watch how it works" },
          lead: { en: "RSSB’s own films. The step-by-step guides are in Kinyarwanda." },
          topic: { en: "Launch film" },
          source: { en: "RSSB on YouTube" },
          rowsLabel: { en: "Step-by-step guides, in Kinyarwanda" },
          feature: videos.introIshema,
          rows: [videos.declare, videos.firstTime, videos.colleague],
        },
      },
    },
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
        focus: { x: 0.4, y: 0.4 },
        image: {
          src: "/screens/kwivuza-voucher.webp",
          width: 1320,
          height: 690,
          alt: { en: "Kwivuza creating a patient voucher: the four steps and the choice between an in and an out patient" },
        },
      },
    ],
    // The homepage stage (9 Dec 2026): the live sign-in page, sharp at the stage's width (1440 source,
    // drawn at most 870 wide), in place of the soft voucher crop.
    stage: browser(
      "/screens/kwivuza-live-landing.webp",
      "Kwivuza’s sign-in page as it appears today, in Kinyarwanda: “Welcome to RSSB Kwivuza”, with the phone-number sign-in",
      "kwivuza.rssb.rw",
      { x: 0.2, y: 0.35 },
      { width: 1440, height: 900 },
    ),
    figureIds: ["F-19"],
    check: false,
    // services/health-facilities.md › Tasks.
    tasks: [{ en: "Check a patient’s cover", rw: "Genzura ko umurwayi afite ubwishingizi" }, { en: "Prescribe and dispense" }, { en: "Invoice RSSB each month" }],
    page: {
      meta: {
        title: { en: "Kwivuza, the health facility portal" },
        description: {
          en: "Kwivuza is RSSB’s Intelligent Health Benefits System: facilities treating Mutuelle and RAMA patients check cover, record care, prescribe and invoice RSSB without paper.",
        },
      },
      hero: {
        eyebrow: { en: "For health facilities" },
        // kwivuza.md › Summary.
        title: { en: "Treat the patient, and get paid in weeks" },
        lead: {
          en: "Kwivuza, the Intelligent Health Benefits System, is RSSB’s only platform for facilities that treat Mutuelle de Santé and RAMA patients, from the first check to the month-end invoice.",
        },
        featuresLabel: { en: "See what you can do" },
        // The live sign-in page, in Kinyarwanda (the default).
        screen: browser(
          "/screens/kwivuza-live-landing.webp",
          "Kwivuza’s sign-in page as it appears today, in Kinyarwanda: “Welcome to RSSB Kwivuza”, with the phone-number sign-in",
          "kwivuza.rssb.rw",
          { x: 0.2, y: 0.35 },
          { width: 1440, height: 900 },
          undefined,
          { x: 0.12, y: 0.42 },
        ),
      },
      numbers: {
        heading: { en: "Kwivuza in numbers" },
        lead: { en: "How fast facilities are paid, and how far the platform reaches. A count of facilities live on Kwivuza is not yet published." },
        figureIds: ["F-19", "KWI-01", "KWI-02", "F-20"],
      },
      // kwivuza.md › Before Kwivuza (internal estimate: illustration only), Timeline.
      beforeAfter: {
        heading: { en: "The paper trail, taken out of health care" },
        lead: { en: "RSSB’s own estimate of what paper claims cost each facility, before Kwivuza. Treat the counts as an illustration." },
        beforeLabel: { en: "Before Kwivuza" },
        afterLabel: { en: "With Kwivuza" },
        items: [
          {
            id: "paper",
            before: { en: "About 1,979 sheets of paper a month in a health centre, and 486 in a health post" },
            after: { en: "Eligibility, visits, prescriptions and invoices are recorded on screen" },
            stamp: { asAt: "Undated", source: { en: "RSSB internal estimate" }, check: true },
          },
          {
            id: "trips",
            before: { en: "About 1,149 trips a month, carrying vouchers from health centres to districts to headquarters" },
            after: { en: "The accountant sends the month’s invoice to RSSB from the facility" },
            stamp: { asAt: "Undated", source: { en: "RSSB internal estimate" }, check: true },
          },
          {
            id: "prescription",
            before: { en: "RAMA members carried a paper prescription from the doctor to the pharmacy" },
            after: { en: "Since October 2025 the doctor prescribes in Kwivuza and the pharmacy dispenses from it" },
          },
          {
            id: "delivery",
            before: { en: "Collecting medicines meant a trip to the pharmacy" },
            after: { en: "Since 11 March 2026, KASHA can deliver prescribed medicines at home, in all 30 districts" },
          },
        ],
      },
      features: {
        heading: { en: "What you can do in Kwivuza" },
        lead: { en: "The screens a facility’s staff use every day. Kinyarwanda is the default, with English one switch away." },
        listLabel: { en: "Kwivuza features" },
        items: [
          {
            id: "eligibility",
            title: { en: "Check cover before treatment" },
            body: {
              en: "The cashier looks the patient up by national ID or RSSB member ID and sees straight away whether their Mutuelle or RAMA cover is valid.",
            },
            screen: browser(
              "/screens/kwivuza-rssb-mockup.webp",
              "Creating a voucher in Kwivuza, in RSSB’s promotional image, with sample data",
              "kwivuza.rssb.rw",
              { x: 0.62, y: 0.52 },
              { width: 1600, height: 1045 },
              1.3,
              { x: 0.6, y: 0.5 },
            ),
          },
          {
            id: "voucher",
            title: { en: "Record the visit as a voucher" },
            body: {
              en: "One voucher holds the visit, the diagnosis and the prescriptions, confirmed and saved in four steps. Health centres also issue capitation vouchers each month.",
            },
            screen: browser(
              "/screens/kwivuza-voucher.webp",
              "Creating a voucher in Kwivuza: enter patient information, select diagnosis, add prescriptions, confirm and save, in sample data",
              "kwivuza.rssb.rw",
              { x: 0.3, y: 0.6 },
              { width: 1320, height: 690 },
              undefined,
              { x: 0.2, y: 0.55 },
            ),
          },
        ],
      },
      roles: {
        heading: { en: "Who uses Kwivuza, and for what" },
        lead: { en: "Each person at the facility signs in to the part of Kwivuza that matches their job." },
        items: [
          {
            id: "cashier",
            title: { en: "Cashier" },
            icon: "receipt-add",
            tasks: [{ en: "Patient visits and vouchers" }, { en: "Eligibility checks" }, { en: "Discharge" }],
          },
          {
            id: "doctor",
            title: { en: "Doctor" },
            icon: "health",
            tasks: [{ en: "ePrescriptions" }, { en: "For RAMA patients since October 2025" }],
          },
          {
            id: "pharmacist",
            title: { en: "Pharmacist" },
            icon: "clipboard-tick",
            tasks: [{ en: "Dispensing, never twice for one product" }, { en: "Early refills" }, { en: "Medical-advisor approvals" }],
          },
          {
            id: "accountant",
            title: { en: "Accountant" },
            icon: "money-tick",
            tasks: [{ en: "Month-end invoices" }, { en: "Invoice revisions" }, { en: "Delivery notes" }],
          },
          {
            id: "admin",
            title: { en: "Administrator" },
            icon: "user-add",
            tasks: [{ en: "Adds the facility’s practitioners" }],
          },
          {
            id: "applicant",
            title: { en: "A facility applying to join" },
            icon: "hospital",
            tasks: [{ en: "Apply online, any time of year" }, { en: "Contract signed digitally" }],
          },
        ],
      },
      start: {
        heading: { en: "Get started with Kwivuza" },
        lead: { en: "Facilities of every type and in every district can apply to become partners, for RAMA, Mutuelle or both." },
        steps: [
          {
            id: "partner",
            title: { en: "Become a partner", rw: "Uko waba umufatanyabikorwa" },
            body: { en: "Apply online with your licence, documents and bank details. Applications are open all year." },
            link: { label: { en: "Become a partner" }, path: "/services/health-facilities/become-a-partner" },
          },
          {
            id: "eligibility",
            title: { en: "Check a patient’s cover", rw: "Genzura ko umurwayi afite ubwishingizi" },
            body: { en: "Search by national ID or RSSB member ID before treatment." },
            link: { label: { en: "Check patient eligibility" }, path: "/services/health-facilities/check-eligibility" },
          },
          {
            id: "vouchers",
            title: { en: "Record visits" },
            body: { en: "Open a voucher for each visit and close it at discharge." },
            link: { label: { en: "Visits and vouchers" }, path: "/services/health-facilities/visits-and-vouchers" },
          },
          {
            id: "invoice",
            title: { en: "Invoice RSSB", rw: "Saba kwishyurwa serivise z’ubuvuzi" },
            body: { en: "Send the month’s invoice by period, and revise it when asked." },
            link: { label: { en: "Invoice RSSB" }, path: "/services/health-facilities/invoice-rssb" },
          },
        ],
      },
      worksWith: {
        heading: { en: "What Kwivuza works with" },
        lead: { en: "The cover it pays for, and the partners that carry care beyond the facility." },
        groups: [
          { id: "cover", label: { en: "Cover it serves" }, chips: [{ label: { en: "Mutuelle de Santé" } }, { label: { en: "RAMA" } }] },
          { id: "find", label: { en: "Patients found by" }, chips: [{ label: { en: "National ID" } }, { label: { en: "RSSB member ID" } }] },
          { id: "partners", label: { en: "Partners" }, chips: [{ label: { en: "KASHA, medicines at home" } }] },
        ],
      },
      help: {
        heading: { en: "Help with Kwivuza" },
        lead: { en: "Facilities get support through RSSB’s help centre and guides, including one on ePrescription for pharmacies." },
        lines: [
          {
            id: "centre",
            label: { en: "Help centre" },
            value: { en: "Freshdesk help centre and guides" },
            note: { en: "The public address is being confirmed" },
            check: true,
            ref: "Q-75",
          },
          { id: "call", label: { en: "Toll-free line" }, value: { en: "4044" }, href: "tel:4044" },
        ],
        faqHeading: { en: "Questions from facilities" },
        // services/health-facilities.md › Tasks, Partner application steps, Figures.
        faq: [
          {
            id: "join",
            question: { en: "How does our facility become a partner?" },
            answer: {
              en: "Apply on Kwivuza with your facility’s details, services, operating licence, supporting documents, the representative’s ID and bank details. RSSB reviews it, visits RAMA clinics and pharmacies, and tells you whether you are eligible.",
            },
          },
          {
            id: "how-long",
            question: { en: "How long does the review take?" },
            answer: { en: "RSSB aims for about five working days on average. Contracts are signed digitally." },
            check: true,
          },
          {
            id: "paid",
            question: { en: "How quickly are we paid?" },
            answer: { en: "In 2024/25 RSSB paid facilities in 23 days on average, where it once took up to six months." },
          },
          {
            id: "double",
            question: { en: "Can two pharmacies dispense the same prescription?" },
            answer: { en: "No. Once a product is dispensed, Kwivuza blocks a second pharmacy from dispensing it." },
          },
          {
            id: "name",
            question: { en: "What does Kwivuza mean?" },
            answer: { en: "“To get treatment” in Kinyarwanda. IHBS stands for Intelligent Health Benefits System." },
          },
          // digital/kwivuza.md:13.
          {
            id: "languages",
            question: { en: "Which languages does Kwivuza speak?" },
            answer: { en: "Kinyarwanda, its default, and English." },
          },
          // schemes/medical-rama.md:40.
          {
            id: "verify",
            question: { en: "What if a patient’s cover can’t be verified?" },
            answer: { en: "The patient can contact RSSB free on 4044, or visit a branch." },
          },
        ],
      },
      explore: {
        heading: { en: "Keep exploring" },
        portalsLabel: { en: "Other portals" },
        schemesLabel: { en: "Cover paid through Kwivuza" },
        schemeIds: ["medical", "mutuelle"],
      },
      applicationCategory: "HealthApplication",
      languages: ["rw", "en"],
      /*
       * Batch B (9 Dec 2026, plan-B.md › Kwivuza). digital/kwivuza.md:6, 13, 16–21, 24–28, 38, 47;
       * services/health-facilities.md:6, 10–30, 39, 40; schemes/medical-rama.md:35–43. The cashier's
       * plate says what the library gives the cashier (visits, vouchers, discharge); the eligibility check
       * is named in the lead, with no role, as the library has it.
       */
      story: {
        kind: "kwivuza",
        hero: {
          screen: browser(
            "/screens/kwivuza-live-landing.webp",
            "Kwivuza’s sign-in page as it appears today, in Kinyarwanda: “Welcome to RSSB Kwivuza”, with the phone-number sign-in",
            "kwivuza.rssb.rw",
            { x: 0.2, y: 0.35 },
            { width: 1440, height: 900 },
            undefined,
            { x: 0.12, y: 0.42 },
          ),
          layout: "split",
          second: { label: { en: "Become a partner facility" }, path: "#partner" },
        },
        faqIds: ["name", "languages", "verify"],
        outcomes: {
          heading: { en: "How far Kwivuza reaches" },
          items: [
            {
              id: "partners",
              key: { en: "1,152 RAMA and 1,182 Mutuelle" },
              rest: { en: "partner facilities" },
              stamp: { asAt: "2025", source: { en: "press, FY2024/25 results" }, check: true },
            },
            {
              id: "live",
              key: { en: "Live since 1 April 2023," },
              rest: { en: "after a three-month pilot in 30 health posts and centres" },
              stamp: { asAt: "Apr 2023", source: { en: "The New Times" }, check: true },
            },
            {
              id: "kasha",
              key: { en: "Medicines at home" },
              rest: { en: "for RAMA members with KASHA, since 11 March 2026, in all 30 districts" },
              stamp: { asAt: "Mar 2026", source: { en: "The New Times" }, check: false },
            },
          ],
        },
        stack: {
          heading: { en: "One visit, recorded once" },
          lead: {
            en: "Every facility treating Mutuelle or RAMA patients works in Kwivuza. Patients are found by national ID or RSSB number, and everyone who sees them adds to the same record, so no paper travels.",
          },
          layers: [
            {
              id: "cashier",
              role: { en: "Cashier" },
              body: { en: "Records the patient’s visit and its voucher, then the discharge." },
              link: { label: { en: "Visits and vouchers" }, path: "/services/health-facilities/visits-and-vouchers" },
            },
            {
              id: "doctor",
              role: { en: "Doctor" },
              body: { en: "Writes the prescription in Kwivuza. For RAMA, no paper prescription since October 2025." },
              link: { label: { en: "Write ePrescriptions" }, path: "/services/health-facilities/eprescription" },
            },
            {
              id: "pharmacist",
              role: { en: "Pharmacist" },
              body: { en: "Dispenses it. Two pharmacies can’t dispense the same product." },
              link: { label: { en: "Dispense medicines" }, path: "/services/health-facilities/dispense-medicines" },
            },
            {
              id: "accountant",
              role: { en: "Accountant" },
              body: { en: "Sends RSSB the month’s invoice, with its delivery notes." },
              link: { label: { en: "Invoice RSSB" }, path: "/services/health-facilities/invoice-rssb" },
            },
          ],
          result: { figureId: "F-19", text: { en: "for RSSB to pay a facility, where it used to take up to six months" } },
        },
        also: {
          heading: { en: "Also in Kwivuza" },
          items: [
            { id: "capitation", title: { en: "Capitation vouchers each month, for health centres" } },
            { id: "external", title: { en: "Consultations with external partners" } },
            { id: "approvals", title: { en: "Medical-advisor approvals and early refills" } },
            { id: "invoices", title: { en: "Invoices by period, and their revisions" } },
            { id: "practitioners", title: { en: "The admin adds practitioners" } },
          ],
        },
        partner: {
          heading: { en: "Become a partner facility" },
          lead: { en: "Open all year, online only, for every facility type and district, since 8 July 2025." },
          steps: [
            { id: "apply", title: { en: "Apply online on Kwivuza" }, body: { en: "For RAMA, Mutuelle de Santé or both." } },
            {
              id: "details",
              title: { en: "Send the facility’s details" },
              body: { en: "Its information, services, operating licence and supporting documents, the representative’s ID and bank details." },
            },
            { id: "review", title: { en: "RSSB reviews the application" }, body: { en: "With a field visit for RAMA clinics and pharmacies." } },
            {
              id: "result",
              title: { en: "The result" },
              body: { en: "Eligible or ineligible, with reasons. Contracts are signed digitally. The target is about five working days on average." },
              check: true,
            },
          ],
          action: { label: { en: "Apply on Kwivuza" }, path: "https://kwivuza.rssb.rw/rw/partner-application" },
        },
      },
    },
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
        frame: "phone",
        image: {
          src: "/screens/ejoheza-saving-phone.webp",
          width: 780,
          height: 1688,
          alt: { en: "EjoHeza on a phone: saving an amount by mobile money" },
        },
      },
    ],
    // The homepage stage (9 Dec 2026): the saving screen without the unconfirmed top-up card
    // (public/hero/manifest.json tile 8), in its own 5 : 9 proportions; its hint reads "Any amount, any time".
    stage: {
      frame: "phone",
      image: { src: "/hero/ejoheza.webp", width: 1000, height: 1800, alt: { en: "EjoHeza on a phone: an amount typed in to save by mobile money, in sample data" } },
    },
    figureIds: ["F-16"],
    check: false,
    // services/individuals.md › Tasks; digital/ejoheza.md.
    tasks: [{ en: "Open an account by phone" }, { en: "Save for yourself or a child" }, { en: "Claim your benefits" }],
    page: {
      meta: {
        title: { en: "EjoHeza, the savings platform" },
        description: {
          en: "Open an EjoHeza account with a phone number, save any amount, follow your balance and claim benefits online at ejoheza.rssb.rw, or on any phone with *506#.",
        },
      },
      hero: {
        eyebrow: { en: "For savers, at home and abroad" },
        // English: plain words from ejoheza.md (account by phone number, save, check the balance).
        // Kinyarwanda: the site's own headline, "Gutegura ejo heza hawe bitangirira aha" (ejoheza.md).
        title: { en: "Save from your phone, whenever you can", rw: "Gutegura ejo heza hawe bitangirira aha" },
        lead: {
          en: "Open an account with your phone number, save whenever you can, see your balance grow and claim your benefits, on ejoheza.rssb.rw or by dialling *506#.",
        },
        featuresLabel: { en: "See what you can do" },
        screen: browser(
          "/screens/ejoheza-live-landing.webp",
          "ejoheza.rssb.rw as it appears today, in Kinyarwanda: the headline, the buttons to register and log in, and a view of the saver’s dashboard",
          "ejoheza.rssb.rw",
          { x: 0.5, y: 0.3 },
          undefined,
          undefined,
          { x: 0.5, y: 0.22 },
        ),
      },
      numbers: {
        heading: { en: "EjoHeza in numbers" },
        lead: { en: "As RSSB reported them in December 2025, and for the 2024/25 year." },
        figureIds: ["F-16", "F-17", "EJO-01"],
      },
      // ejoheza.md › Figures (audited savings series; membership growth).
      beforeAfter: {
        heading: { en: "From a new scheme to millions of savers" },
        lead: { en: "Savings held in EjoHeza in its first year and at the last audited count, and how far membership has grown." },
        beforeLabel: { en: "Then" },
        afterLabel: { en: "Now" },
        items: [
          {
            id: "savings",
            label: { en: "Savings held in EjoHeza" },
            beforeValue: { en: "Rwf 0.1 billion" },
            afterValue: { en: "Rwf 48.7 billion" },
            before: { en: "In 2019, the first year in the audited accounts" },
            after: { en: "On 30 June 2024, in the audited accounts" },
            stamp: { asAt: "30 Jun 2024", source: { en: "audited" }, sourceLong: { en: "RSSB financial statements, read from scanned PDFs" }, check: true },
          },
          {
            id: "members",
            before: { en: "EjoHeza’s membership in 2020" },
            after: { en: "Eleven times as many members by 2025" },
            stamp: { asAt: "2025", source: { en: "KT Press" }, check: true },
          },
        ],
      },
      features: {
        heading: { en: "What you can do on EjoHeza" },
        lead: { en: "The website and app speak Kinyarwanda first, with English and French versions." },
        listLabel: { en: "EjoHeza features" },
        items: [
          {
            id: "join",
            title: { en: "Join with a phone number" },
            body: {
              en: "Register or log in with your phone number. Living abroad? Pick your country’s flag and code, and save from wherever you are.",
            },
            screen: phone("/screens/ejoheza-joining-rw-phone.webp", "Registering for EjoHeza in Kinyarwanda on a phone, step by step, in sample data"),
          },
          {
            id: "save",
            title: { en: "Save any amount, whenever you can" },
            body: {
              en: "Pay in by mobile money, or set up a standing order, Save As You Spend, a saving group, or savings for someone else, such as a child under 16.",
            },
            screen: phone("/screens/ejoheza-saving-phone.webp", "Saving in EjoHeza on a phone: the amount and the mobile money number, in sample data"),
          },
        ],
      },
      roles: {
        heading: { en: "Who saves with EjoHeza" },
        lead: { en: "Made for people without a salaried job, and open to everyone from about 18 to 55." },
        items: [
          {
            id: "informal",
            title: { en: "People who work for themselves" },
            icon: "wallet-money",
            tasks: [{ en: "Farmers and traders" }, { en: "Moto drivers" }, { en: "Anyone self-employed" }],
          },
          {
            id: "parents",
            title: { en: "Parents" },
            icon: "people",
            tasks: [{ en: "Open an account for a child under 16" }, { en: "Save towards school fees" }],
          },
          {
            id: "abroad",
            title: { en: "Rwandans abroad" },
            icon: "global",
            tasks: [{ en: "Register with a foreign number" }, { en: "Save from any country" }],
          },
          {
            id: "heirs",
            title: { en: "Families of a saver who has died" },
            icon: "heart",
            tasks: [{ en: "Claim the savings" }, { en: "Claim life insurance, where it applies" }],
          },
        ],
      },
      start: {
        heading: { en: "Get started with EjoHeza" },
        steps: [
          {
            id: "open",
            title: { en: "Open an account" },
            body: { en: "Register on ejoheza.rssb.rw with your phone number, for yourself or for a child." },
            link: { label: { en: "Open an account and save" }, path: "/services/individuals/save-with-ejoheza" },
          },
          {
            id: "ussd",
            title: { en: "No internet? Dial *506#" },
            body: { en: "On MTN or Airtel, open an account, save or check your savings from any phone." },
            link: { label: { en: "Phone and USSD codes" }, path: "/portals/phone-and-ussd" },
          },
          {
            id: "claim",
            title: { en: "Claim when the time comes" },
            body: { en: "Use Benefit claims for yourself, or the public claim flow for a deceased member." },
            link: { label: { en: "Claim EjoHeza benefits" }, path: "/services/individuals/claim-ejoheza-benefits" },
          },
        ],
      },
      videos: {
        heading: { en: "Watch the series" },
        lead: { en: "Iteganyirize na EjoHeza, RSSB’s explainer series, in Kinyarwanda." },
        items: [videos.ejoheza],
      },
      worksWith: {
        heading: { en: "Who EjoHeza works with" },
        lead: { en: "The partners named on ejoheza.rssb.rw, and the networks that carry *506#." },
        groups: [
          {
            id: "partners",
            label: { en: "Partners" },
            chips: ["Access to Finance Rwanda", "Airtel", "Bank of Kigali", "Government of Rwanda", "BNR", "Mobicash", "MTN"].map((p) => ({ label: { en: p } })),
          },
          { id: "networks", label: { en: "*506# works on" }, chips: [{ label: { en: "MTN" } }, { label: { en: "Airtel" } }] },
        ],
      },
      help: {
        heading: { en: "Help with EjoHeza" },
        lead: { en: "EjoHeza has its own free line. RSSB’s main line can help too." },
        lines: [
          { id: "ejoheza", label: { en: "EjoHeza toll-free line" }, value: { en: "5006" }, href: "tel:5006" },
          { id: "rssb", label: { en: "RSSB toll-free line" }, value: { en: "4044" }, href: "tel:4044" },
        ],
        faqHeading: { en: "Questions about EjoHeza" },
        // faq.md › EjoHeza; answers from digital/ejoheza.md and schemes/ejoheza.md.
        faq: [
          {
            id: "phone",
            question: { en: "How do I save by phone?" },
            answer: { en: "Dial *506# on MTN or Airtel and follow the menu to save, or pay in by mobile money." },
          },
          {
            id: "child",
            question: { en: "How do I save for my child?" },
            answer: { en: "Parents can open an account for a child under 16 and save into it like their own." },
          },
          {
            id: "foreign",
            question: { en: "Can a foreign resident join?" },
            answer: { en: "Yes. EjoHeza is open to Rwandans and to foreign residents. Non-nationals who leave Rwanda for good receive their whole balance." },
          },
          {
            id: "claim-self",
            question: { en: "How do I claim for myself?" },
            answer: { en: "Sign in and open Benefit claims, then choose the benefit you are claiming." },
          },
          {
            id: "calculator",
            question: { en: "Can I see what my savings could become?" },
            answer: {
              en: "Yes. Once signed in you follow your contributions, payments, claims and dependants, and the calculator plans for a goal or a retirement income. It assumes a 10% return and shows estimates, not guarantees.",
            },
          },
          {
            id: "claim-heir",
            question: { en: "How do I claim for a member who has died?" },
            answer: { en: "Use the public claim flow on ejoheza.rssb.rw: heirs can claim the savings, and life insurance where the member qualified." },
          },
        ],
      },
      explore: {
        heading: { en: "Keep exploring" },
        portalsLabel: { en: "Other portals" },
        schemesLabel: { en: "The scheme behind the platform" },
        schemeIds: ["ejoheza"],
      },
      applicationCategory: "FinanceApplication",
      languages: ["rw", "en", "fr"],
      /*
       * Batch B (9 Dec 2026, plan-B.md › EjoHeza portal). digital/ejoheza.md:6, 9–15, 21;
       * schemes/ejoheza.md:11, 16, 17, 20, 74; digital/ussd.md:11; social-media.md:27. About the portal,
       * not the scheme: no scheme figures here (they stay on the EjoHeza scheme page, beside its curve).
       */
      story: {
        kind: "ejoheza",
        hero: {
          screen: browser(
            "/screens/ejoheza-live-landing.webp",
            "ejoheza.rssb.rw as it appears today, in Kinyarwanda: the headline, the buttons to register and log in, and a view of the saver’s dashboard",
            "ejoheza.rssb.rw",
            { x: 0.5, y: 0.3 },
            undefined,
            undefined,
            { x: 0.5, y: 0.22 },
          ),
          layout: "wide",
          second: { label: { en: "No smartphone? *506#" }, path: "#no-smartphone" },
        },
        faqIds: ["child", "foreign", "claim-self"],
        phone: {
          heading: { en: "Any amount, any time, from your phone" },
          lead: { en: "Sign in with your phone number and send a saving from your mobile money wallet. Your balance is on your dashboard." },
          // public/hero/manifest.json tile 8: the saving screen with the "Your saving" top-up card hidden.
          video: {
            webm: "/hero/ejoheza.webm",
            mp4: "/hero/ejoheza.mp4",
            poster: { src: "/hero/ejoheza.webp", width: 1000, height: 1800, alt: { en: "An amount being typed into the EjoHeza saving screen on a phone, in sample data" } },
          },
          notes: [{ en: "How much: any amount, any time" }, { en: "From your mobile money wallet" }, { en: "Pay, then follow your balance on your dashboard" }],
          action: { label: { en: "Open EjoHeza" }, path: "https://ejoheza.rssb.rw" },
        },
        account: {
          heading: { en: "Your account" },
          lead: { en: "What you find once you sign in." },
          rows: [
            { id: "sign-up", label: { en: "Sign up" }, text: { en: "With your phone number. Savers abroad choose their country’s flag." } },
            { id: "dashboard", label: { en: "Dashboard" }, text: { en: "Your balance, your contributions and your payments." } },
            { id: "claims", label: { en: "Claims" }, text: { en: "For yourself, or life insurance for a member who has died." } },
            { id: "dependants", label: { en: "Dependants and settings" }, text: { en: "Your dependants and your account settings, in the same place." } },
            {
              id: "calculator",
              label: { en: "Calculator" },
              text: { en: "Plan for a goal, a retirement income or a Dual Account. It assumes a 10% return and gives estimates, not guarantees." },
            },
            { id: "languages", label: { en: "Languages" }, text: { en: "Kinyarwanda, English and French." } },
          ],
        },
        offline: {
          id: "no-smartphone",
          key: { en: "*506# does the same on any phone:" },
          rest: { en: "open an account, save for yourself or a child, check your savings. MTN and Airtel." },
          action: { label: { en: "Every code and line" }, path: "/portals/phone-and-ussd" },
        },
        watch: {
          heading: { en: "Watch the series" },
          topic: { en: "Film" },
          source: { en: "RSSB on YouTube" },
          feature: videos.ejoheza,
        },
      },
    },
  },
];

/* ---------- Portals overview (T16) ---------- */

export const portalsOverview: PortalsOverview = {
  meta: {
    title: { en: "Portals" },
    description: {
      en: "RSSB’s four portals: Imisanzu for members, Ishema for employers, Kwivuza for health facilities and EjoHeza for savers. Plus the phone codes that work without internet.",
    },
  },
  hero: {
    title: { en: "Do it online, with no paper and no trip" },
    // services/individuals.md › Summary; about.md › Organisation (Digital Factory).
    lead: {
      en: "Four portals, built by RSSB’s own Digital Factory, for members, employers, health facilities and savers. No internet? Some services work on any phone with a short code.",
    },
  },
  chooser: {
    heading: { en: "Which portal is yours?" },
    lead: { en: "Each portal is made for one kind of user. Sign in where your work is." },
    tasksLabel: { en: "What you can do" },
    aboutLabel: { en: "About" },
  },
  // digital/ussd.md › Codes and lines.
  offline: {
    heading: { en: "RSSB from any phone, by short code or free call" },
    lead: { en: "Save, pay for Mutuelle de Santé and reach RSSB from any phone, with a short code or a free call." },
    lines: [
      { id: "506", label: { en: "Save in EjoHeza" }, value: { en: "*506#" }, note: { en: "MTN and Airtel" } },
      { id: "909", label: { en: "Pay Mutuelle and check your household" }, value: { en: "*909#" }, note: { en: "Irembo" } },
      { id: "4044", label: { en: "Call RSSB" }, value: { en: "4044" }, href: "tel:4044", note: { en: "Toll-free" } },
      { id: "5006", label: { en: "Call EjoHeza" }, value: { en: "5006" }, href: "tel:5006", note: { en: "Toll-free" } },
    ],
    link: { label: { en: "Every code and line" }, path: "/portals/phone-and-ussd" },
  },
  // news-timeline.md, rows marked ✓.
  milestones: {
    heading: { en: "How the paper went away" },
    lead: { en: "Each portal took one paper process online. The dates come from RSSB’s announcements and the press." },
    items: [
      {
        id: "imisanzu",
        date: "31 Jan 2023",
        title: { en: "Imisanzu launches" },
        body: { en: "Members see their contributions online, after a pilot with 46,000 people." },
        source: { en: "The New Times" },
        icon: "chart",
      },
      {
        id: "kwivuza",
        date: "1 Apr 2023",
        title: { en: "Kwivuza goes live" },
        body: { en: "Health claims go digital, starting with Mutuelle de Santé." },
        source: { en: "The New Times" },
        icon: "hospital",
      },
      {
        id: "maternity",
        date: "10 Jan 2025",
        title: { en: "Maternity claims move online" },
        body: { en: "Employers claim maternity leave reimbursements in Ishema" },
        source: { en: "The New Times" },
        icon: "people",
      },
      {
        id: "ishema",
        date: "22 May 2025",
        title: { en: "Ishema launches" },
        body: { en: "RSSB and RRA open one platform for payroll taxes and contributions." },
        source: { en: "The New Times" },
        icon: "building",
      },
      {
        id: "eprescription",
        date: "Oct 2025",
        title: { en: "ePrescription" },
        body: { en: "RAMA members no longer need a paper prescription." },
        source: { en: "The New Times" },
        icon: "document-text",
      },
      {
        id: "kasha",
        date: "11 Mar 2026",
        title: { en: "Medicines at home" },
        body: { en: "With KASHA, prescribed medicines are delivered in all 30 districts." },
        source: { en: "The New Times" },
        icon: "home",
      },
    ],
  },
  // impact.md › Faster, simpler service (digital); fact-sheet.md F-19.
  change: {
    heading: { en: "What changed when the paper went" },
    lead: { en: "Three measures of the work the portals took off people’s hands." },
    beforeLabel: { en: "Before" },
    afterLabel: { en: "Now" },
    items: [
      {
        id: "facility",
        label: { en: "Time for RSSB to pay a health facility" },
        beforeValue: { en: "6 months" },
        afterValue: { en: "23 days" },
        before: { en: "At worst, with paper claims" },
        after: { en: "On average, through Kwivuza" },
        stamp: { asAt: "FY2024/25", source: { en: "RSSB results" }, sourceLong: { en: "press, FY2024/25 results" }, check: true },
      },
      {
        id: "steps",
        label: { en: "Manual steps in a monthly filing" },
        beforeValue: { en: "23" },
        afterValue: { en: "2" },
        before: { en: "Through eTax, scheme by scheme" },
        after: { en: "Through Ishema, all schemes at once" },
        stamp: { asAt: "2025", source: { en: "The New Times" }, check: true },
      },
      {
        id: "maternity",
        label: { en: "Days to repay maternity leave" },
        beforeValue: { en: "63" },
        afterValue: { en: "Under 30" },
        before: { en: "The longest wait, on paper" },
        after: { en: "Claimed online in Ishema" },
        stamp: { asAt: "2025", source: { en: "The New Times" }, check: true },
      },
    ],
  },
  faq: {
    heading: { en: "Questions about the portals" },
    items: [
      {
        id: "app",
        // digital/mobile-apps.md › Facts (app stores searched 2 Dec 2026).
        question: { en: "Is there an RSSB app?" },
        answer: {
          en: "No. RSSB has not published an app in the App Store or Google Play; the apps named RSSB there belong to other organisations. On a phone, open the portals in your browser, or use the USSD codes, which work on any phone.",
        },
      },
      {
        id: "which",
        question: { en: "Which portal do I use?" },
        answer: { en: "Members and pensioners use Imisanzu, employers use Ishema, health facilities use Kwivuza, and savers use EjoHeza." },
      },
      {
        id: "mutuelle",
        question: { en: "Where do I pay for Mutuelle de Santé?" },
        answer: { en: "Through Irembo: dial *909#, use IremboApp or an agent. On MTN you can also dial *876#, including to pay in instalments." },
        check: true,
        ref: "Q-50",
      },
      {
        id: "languages",
        question: { en: "Which languages do the portals speak?" },
        answer: {
          en: "Imisanzu works in Kinyarwanda and English. Kwivuza opens in Kinyarwanda, with English. Ishema and EjoHeza add French.",
        },
      },
      {
        id: "phone",
        question: { en: "Do the portals work on a phone?" },
        answer: { en: "Yes. Imisanzu, Ishema and EjoHeza are built to work in a phone’s browser." },
      },
    ],
  },
  explore: {
    heading: { en: "Keep exploring" },
    links: [
      { label: { en: "Schemes" }, path: "/schemes", line: { en: "Pension, health cover, maternity leave, work injury and savings" } },
      { label: { en: "Services" }, path: "/services", line: { en: "Every task, step by step, for members, employers and facilities" } },
      { label: { en: "Help centre" }, path: "/help", line: { en: "Answers about every scheme and portal" } },
    ],
  },
  /*
   * Batch B (9 Dec 2026, plan-B.md › Portals overview). The router: each task links to its service page.
   * services/individuals.md › Tasks; services/employers.md › Tasks; services/health-facilities.md ›
   * Tasks; digital/ussd.md › Codes and lines. Who each portal is for: digital/imisanzu.md:13,
   * digital/ishema.md:6, digital/kwivuza.md:6, schemes/ejoheza.md:11.
   */
  router: {
    heading: { en: "What do you need to do?" },
    lead: { en: "Find your task. Its line leads to where you do it." },
    destinations: [
      { id: "imisanzu", name: { en: "Imisanzu" }, line: { en: "For members, pensioners and survivors" }, path: "/portals/imisanzu" },
      { id: "ishema", name: { en: "Ishema" }, line: { en: "For employers" }, path: "/portals/ishema" },
      { id: "kwivuza", name: { en: "Kwivuza" }, line: { en: "For health facilities" }, path: "/portals/kwivuza" },
      { id: "ejoheza", name: { en: "EjoHeza" }, line: { en: "For savers, at home and abroad" }, path: "/portals/ejoheza" },
      { id: "phone", name: { en: "Any phone, no internet" }, line: { en: "Short codes and free lines" }, path: "/portals/phone-and-ussd" },
    ],
    tasks: [
      { id: "contributions", label: { en: "Check every contribution your employers paid" }, path: "/services/individuals/check-contributions", to: ["imisanzu"] },
      { id: "missing", label: { en: "Report a missing contribution, or merge two RSSB numbers" }, path: "/services/individuals/report-missing-contributions", to: ["imisanzu"] },
      { id: "pension", label: { en: "Apply for a pension" }, path: "/services/individuals/apply-old-age-pension", to: ["imisanzu"] },
      { id: "accident", label: { en: "Declare a work accident" }, path: "/services/individuals/declare-a-work-accident", to: ["imisanzu", "ishema"], also: { en: "Also in Ishema, by the employer" } },
      { id: "declare", label: { en: "Declare salaries, contributions and PAYE each month" }, path: "/services/employers/declare-contributions", to: ["ishema"] },
      { id: "pay", label: { en: "Pay by bank or mobile money" }, path: "/services/employers/pay-contributions", to: ["ishema"] },
      { id: "maternity", label: { en: "Claim maternity leave reimbursement" }, path: "/services/employers/claim-maternity-leave", to: ["ishema"] },
      { id: "clearance", label: { en: "Get a clearance certificate" }, path: "/services/employers/clearance-certificate", to: ["ishema"] },
      { id: "cover", label: { en: "Check a patient’s cover" }, path: "/services/health-facilities/check-eligibility", to: ["kwivuza"] },
      { id: "prescribe", label: { en: "Prescribe, dispense and invoice RSSB" }, path: "/services/health-facilities/eprescription", to: ["kwivuza"] },
      { id: "partner", label: { en: "Apply to become a partner facility" }, path: "/services/health-facilities/become-a-partner", to: ["kwivuza"] },
      { id: "claim", label: { en: "Claim your savings, or life insurance for a member who died" }, path: "/services/individuals/claim-ejoheza-benefits", to: ["ejoheza"] },
      { id: "save", label: { en: "Save any amount, for yourself or a child" }, path: "/services/individuals/save-with-ejoheza", to: ["ejoheza", "phone"], also: { en: "Also by *506#" } },
      { id: "mutuelle", label: { en: "Pay for Mutuelle de Santé and check your household" }, path: "/services/individuals/join-and-pay-mutuelle", to: ["phone"] },
    ],
    doneIn: { en: "Done in" },
    alsoIn: { en: "Also in" },
    open: { en: "Open" },
  },
  // The measured change under three milestones, with the stamps of `change` above.
  paper: {
    to: { en: "to" },
    lines: [
      {
        milestoneId: "kwivuza",
        label: { en: "Time for RSSB to pay a health facility" },
        before: { en: "up to 6 months" },
        after: { en: "23 days" },
        stamp: { asAt: "FY2024/25", source: { en: "RSSB results" }, sourceLong: { en: "press, FY2024/25 results" }, check: true },
      },
      {
        milestoneId: "maternity",
        label: { en: "Days to repay maternity leave" },
        before: { en: "up to 63" },
        after: { en: "under 30" },
        stamp: { asAt: "2025", source: { en: "The New Times" }, check: true },
      },
      {
        milestoneId: "ishema",
        label: { en: "Manual steps in a monthly filing" },
        before: { en: "23" },
        after: { en: "2" },
        stamp: { asAt: "2025", source: { en: "The New Times" }, check: true },
      },
    ],
  },
  // "Which portal do I use?" is answered by the router.
  faqIds: ["app", "mutuelle", "languages", "phone"],
};

/* ---------- Phone and USSD (T5, P2) ---------- */

// digital/ussd.md › Codes and lines; digital/mobile-apps.md.
export const phoneAndUssd: PhoneAndUssdPage = {
  meta: {
    title: { en: "Phone and USSD" },
    description: {
      en: "Every USSD code and toll-free line for RSSB services: save in EjoHeza with *506#, pay Mutuelle de Santé with *909#, and call RSSB free on 4044.",
    },
  },
  hero: {
    eyebrow: { en: "Phone and USSD" },
    title: { en: "Use RSSB from any phone, no internet needed" },
    lead: { en: "You don’t need a smartphone or data. Save in EjoHeza, pay for Mutuelle de Santé, check your household’s cover, or call RSSB for free." },
    actions: [
      { label: { en: "Call 4044, free" }, path: "tel:4044" },
      { label: { en: "See every code" }, path: "#codes" },
    ],
  },
  codes: {
    heading: { en: "Every code and line" },
    lead: { en: "Dial the code and follow the menu on screen. Costs on the network are not published, except for the free lines." },
    // The four confirmed codes and lines, shown large above the table; the rest stay in the table.
    dial: ["506", "909", "4044", "5006"],
    table: {
      id: "codes",
      caption: { en: "USSD codes and phone lines for RSSB services" },
      layout: "text",
      columns: [
        { id: "code", label: { en: "Code or line" } },
        { id: "does", label: { en: "What it does" } },
        { id: "where", label: { en: "Run by, or works on" } },
        { id: "cost", label: { en: "Cost" } },
      ],
      rows: [
        {
          id: "506",
          cells: { code: { en: "*506#" }, does: { en: "Open an EjoHeza account, save for yourself or a child, check your savings" }, where: { en: "EjoHeza, on MTN and Airtel" }, cost: { en: "Not published" } },
        },
        {
          id: "909",
          cells: { code: { en: "*909#" }, does: { en: "Pay Mutuelle de Santé, check your household’s members and contributions" }, where: { en: "Irembo" }, cost: { en: "Not published" } },
        },
        {
          id: "876",
          cells: { code: { en: "*876#" }, does: { en: "Pay Mutuelle de Santé, including in instalments" }, where: { en: "MTN" }, cost: { en: "Not published" } },
          check: true,
          ref: "Q-50",
        },
        {
          id: "911",
          cells: { code: { en: "*911# or 9111" }, does: { en: "Order prescribed medicines for home delivery, for RAMA members" }, where: { en: "KASHA" }, cost: { en: "Not published" } },
          check: true,
        },
        {
          id: "125",
          cells: { code: { en: "*125#" }, does: { en: "Remove phone numbers registered in your name that aren’t yours" }, where: { en: "Your network" }, cost: { en: "Not published" } },
        },
        {
          id: "4044",
          cells: { code: { en: "4044" }, does: { en: "RSSB’s help line, for every scheme" }, where: { en: "RSSB" }, cost: { en: "Free" } },
        },
        {
          id: "5006",
          cells: { code: { en: "5006" }, does: { en: "EjoHeza’s help line" }, where: { en: "EjoHeza" }, cost: { en: "Free" } },
        },
      ],
      stamp: { asAt: "2 Dec 2026", source: { en: "RSSB, Irembo and the press" }, check: true },
      note: { en: "Imisanzu may get a USSD code; none has been published yet." },
    },
  },
  howTo: {
    heading: { en: "What you can do by phone" },
    lead: { en: "Four everyday tasks, and the number to dial for each." },
    steps: [
      {
        id: "save",
        title: { en: "Save in EjoHeza" },
        body: { en: "Dial *506# on MTN or Airtel to open an account, save for yourself or a child, or see your savings." },
        link: { label: { en: "Open an account and save" }, path: "/services/individuals/save-with-ejoheza" },
      },
      {
        id: "mutuelle",
        title: { en: "Pay for Mutuelle de Santé" },
        body: { en: "Dial *909# for Irembo, or *876# on MTN. The whole household is paid for together." },
        link: { label: { en: "Join and pay for Mutuelle" }, path: "/services/individuals/join-and-pay-mutuelle" },
      },
      {
        id: "household",
        title: { en: "Check your household’s cover" },
        body: { en: "On *909#, see who in your household is covered and what has been paid." },
      },
      {
        id: "call",
        title: { en: "Call us for free" },
        body: { en: "Ring 4044 for any scheme, or 5006 for EjoHeza." },
        link: { label: { en: "Call 4044" }, path: "tel:4044" },
      },
    ],
  },
  irembo: {
    heading: { en: "Certificates for a claim come from Irembo" },
    lead: { en: "RSSB claims often need a civil certificate. Get it on irembo.gov.rw or IremboApp, where you can also pay for Mutuelle de Santé." },
    groups: [
      {
        id: "certificates",
        label: { en: "Certificates on Irembo" },
        chips: [
          { label: { en: "Being alive" } },
          { label: { en: "Death" } },
          { label: { en: "Succession" } },
          { label: { en: "Birth" } },
          { label: { en: "Marriage" } },
        ],
      },
      { id: "apps", label: { en: "Apps that carry RSSB services" }, chips: [{ label: { en: "IremboApp, for Mutuelle payments" } }, { label: { en: "KASHA, for RAMA medicines" } }] },
    ],
    link: { label: { en: "irembo.gov.rw" }, path: "https://irembo.gov.rw" },
  },
  faq: {
    heading: { en: "Questions about phone services" },
    items: [
      {
        id: "app",
        question: { en: "Does RSSB have its own app?" },
        answer: {
          en: "No. Searches of both app stores found none published by RSSB. Two other apps carry RSSB services: IremboApp for Mutuelle payments and KASHA for RAMA medicines.",
        },
        check: true,
        ref: "Q-73",
      },
      {
        id: "imisanzu",
        question: { en: "Can I check my pension contributions by USSD?" },
        answer: { en: "No code for Imisanzu has been published. Open imisanzu.rssb.rw in your phone’s browser, or call 4044." },
        check: true,
        ref: "Q-76",
      },
      {
        id: "networks",
        question: { en: "Which networks does *506# work on?" },
        answer: { en: "MTN and Airtel" },
      },
    ],
  },
  explore: {
    heading: { en: "Prefer the web? Use a portal" },
  },
  /*
   * Batch B (9 Dec 2026, plan-B.md › Phone and USSD): the codes and free lines as one pocket card.
   * digital/ussd.md:6, 11–18, 22; schemes/cbhi-mutuelle.md:48–50; schemes/medical-rama.md:38;
   * contact.md:6, 15, 16, 21; digital/mobile-apps.md:6–11. *125# names no runner: the library doesn't.
   */
  card: {
    heading: { en: "Keep these numbers" },
    lead: { en: "They work on any phone, with no internet and no app. Dial a code and follow the menu on the screen, or call a free line." },
    rows: [
      { id: "506", code: { en: "*506#" }, text: { en: "EjoHeza: open an account, save for yourself or a child, check your savings" }, by: { en: "MTN and Airtel" } },
      { id: "909", code: { en: "*909#" }, text: { en: "Mutuelle de Santé: check your household’s members and contributions, and pay" }, by: { en: "Irembo" } },
      { id: "876", code: { en: "*876#" }, text: { en: "Pay Mutuelle de Santé, including in instalments" }, by: { en: "MTN" }, check: true, ref: "Q-50" },
      { id: "125", code: { en: "*125#" }, text: { en: "Remove phone numbers registered in your name that aren’t yours" } },
      { id: "911", code: { en: "*911#" }, text: { en: "KASHA: prescribed medicines delivered at home, for RAMA members" }, by: { en: "KASHA" }, check: true },
      { id: "9111", code: { en: "9111" }, href: "tel:9111", text: { en: "The same, by calling KASHA" }, by: { en: "KASHA" }, check: true },
    ],
    stub: {
      label: { en: "Call free" },
      lines: [
        { id: "4044", code: { en: "4044" }, href: "tel:4044", text: { en: "RSSB, for every scheme" } },
        { id: "5006", code: { en: "5006" }, href: "tel:5006", text: { en: "EjoHeza" } },
      ],
    },
    foot: { text: { en: "Imisanzu has no published code yet. Open imisanzu.rssb.rw in a phone’s browser, or call 4044." }, check: true, ref: "Q-76" },
    stamp: { asAt: "2 Dec 2026", source: { en: "RSSB, Irembo and the press" }, check: true },
  },
  inPerson: {
    heading: { en: "In person" },
    cells: [
      { id: "agents", title: { en: "Pay Mutuelle with an agent" }, body: { en: "Irembo agents, banks, Umurenge SACCOs or Mobicash agents." } },
      { id: "head-office", title: { en: "RSSB head office" }, body: { en: "Kiyovu, Kigali." } },
      { id: "gasabo", title: { en: "Gasabo service centre" }, body: { en: "Opened on 9 October 2025, with a digital self-service corner." } },
    ],
    link: { label: { en: "All contact details" }, path: "/contact" },
  },
  apps: {
    heading: { en: "Certificates and apps" },
    rows: [
      {
        id: "irembo",
        label: { en: "Certificates for a claim, on Irembo" },
        text: { en: "Being alive, death, succession, birth and marriage, at irembo.gov.rw or in IremboApp." },
      },
      { id: "iremboapp", label: { en: "IremboApp" }, text: { en: "Mutuelle de Santé payments, under “Make payments → Mutuelle de santé”." } },
      { id: "kasha", label: { en: "KASHA app" }, text: { en: "RAMA medicines delivered at home." } },
      { id: "rssb-app", label: { en: "An RSSB app" }, text: { en: "None is published." }, check: true, ref: "Q-73" },
    ],
  },
};

/* ---------- Words around the content ---------- */

export const portalPageUi: PortalPageUi = {
  breadcrumbHome: { en: "Home" },
  breadcrumbPortals: { en: "Portals" },
  stepLabel: { en: "Step" },
  signInLabel: { en: "Sign in to" },
  aboutLabel: { en: "About" },
  beforeLabel: { en: "Before" },
  afterLabel: { en: "Now" },
  videoLanguageLabel: { en: "In" },
};
