import type { ImageRef, RateTable, Scheme, SchemePageUi, SchemesOverview, Stamp } from "@/content/types";

/*
 * The six schemes and their pages (T3), from rssb-web-research/content/topics/schemes/*.md, with
 * fact-sheet.md, faq.md, laws-and-publications.md and services/*.md. Answers are rewritten from the
 * corrected rules in the scheme files, never from the old FAQ text (corrections.md C-15, C-16: the
 * pension rate is 12%, 6% + 6%, to Dec 2026, then 14%). `check: true` marks anything the library
 * says needs checking; `ref` keeps its question (OPEN-QUESTIONS.md). Kinyarwanda only where RSSB's
 * own text exists (rssb.rw/rw), listed in TRANSLATION.md.
 */

/* ---------- Shared stamps ---------- */

const pensionOrder: Stamp = {
  asAt: "In force, Dec 2026",
  source: { en: "Presidential Order 086/01" },
  sourceLong: { en: "Presidential Order n° 086/01 of 12/12/2024, O.G. Special of 13/12/2024" },
  check: false,
};

const ramaLaw: Stamp = {
  asAt: "In force, Dec 2026",
  source: { en: "Law 24/2001" },
  sourceLong: { en: "Law n° 24/2001 of 27/04/2001, modified by Law n° 29/2002" },
  check: false,
};

const maternityLaw: Stamp = {
  asAt: "In force, Dec 2026",
  source: { en: "Law 049/2024" },
  sourceLong: { en: "Law n° 049/2024 of 04/06/2024, amending Law n° 003/2016" },
  check: false,
};

const rssbSite = (asAt = "Dec 2026"): Stamp => ({ asAt, source: { en: "rssb.rw" }, check: false });

/* The pension rules as the member portal states them (pension.md › What you get: Imisanzu text catalogue). */
const pensionRules: Stamp = { asAt: "Dec 2026", source: { en: "Imisanzu" }, check: false };

/* Why the rate rises (pension.md › Contribution rates: Pension reform FAQs, 2024). */
const reformFaqs: Stamp = { asAt: "2024", source: { en: "Pension reform FAQs" }, check: false };

/* ---------- Photos (public/images/CREDITS.md) ---------- */

const photo = (src: string, width: number, height: number, alt: string, credit?: string): ImageRef => ({
  src,
  width,
  height,
  alt: { en: alt },
  ...(credit ? { credit: { en: credit } } : {}),
});

/* ---------- Contribution rates in force (fact-sheet.md › Rates in force (December 2026)) ---------- */

const pensionRates: RateTable = {
  id: "pension-rates",
  caption: { en: "Pension contribution rates, 2025 to 2030" },
  columns: [
    { id: "from", label: { en: "From" } },
    { id: "total", label: { en: "Total" }, align: "end" },
    { id: "employee", label: { en: "You pay" }, align: "end" },
    { id: "employer", label: { en: "Your employer pays" }, align: "end" },
  ],
  rows: [
    { id: "2025", cells: { from: { en: "1 Jan 2025" }, total: { en: "12%" }, employee: { en: "6%" }, employer: { en: "6%" } }, status: { label: { en: "In force" }, tone: "primary" } },
    { id: "2027", cells: { from: { en: "1 Jan 2027" }, total: { en: "14%" }, employee: { en: "7%" }, employer: { en: "7%" } }, status: { label: { en: "Next" }, tone: "neutral" } },
    { id: "2028", cells: { from: { en: "1 Jan 2028" }, total: { en: "16%" }, employee: { en: "8%" }, employer: { en: "8%" } } },
    { id: "2029", cells: { from: { en: "1 Jan 2029" }, total: { en: "18%" }, employee: { en: "9%" }, employer: { en: "9%" } } },
    { id: "2030", cells: { from: { en: "1 Jan 2030" }, total: { en: "20%" }, employee: { en: "10%" }, employer: { en: "10%" } } },
  ],
  stamp: pensionOrder,
  note: {
    en: "Of your total gross salary, transport included, as RRA counts it. Your employer may choose to pay your share of each rise.",
  },
  timeline: {
    label: { en: "The total rate, year by year" },
    bars: [
      { id: "2025", label: "2025–26", value: 12, display: { en: "12%" }, current: true },
      { id: "2027", label: "2027", value: 14, display: { en: "14%" } },
      { id: "2028", label: "2028", value: 16, display: { en: "16%" } },
      { id: "2029", label: "2029", value: 18, display: { en: "18%" } },
      { id: "2030", label: "2030", value: 20, display: { en: "20%" } },
    ],
  },
};

/* ---------- The six schemes ---------- */

export const schemes: Scheme[] = [
  /* ================================ Pension ================================ */
  {
    id: "pension",
    slug: "pension",
    name: { en: "Pension", rw: "Pansiyo" },
    group: "retirement-and-savings",
    summary: {
      en: "If you work for a salary in Rwanda, you and your employer save part of your pay with RSSB every month. After 15 years of contributions, it becomes a monthly pension for life from 60.",
    },
    outcome: { en: "A monthly pension for life from 60, and cover for your family" },
    covers: { en: "Every salaried worker in Rwanda, public or private" },
    contribution: { text: { en: "12% of gross salary, shared equally; 14% from 1 Jan 2027" }, ...pensionOrder },
    pictogram: "pension",
    headline: { value: { en: "60" }, label: { en: "the age your monthly pension starts" }, stamp: pensionRules },
    figureIds: ["F-14", "F-21"],
    check: false,
    page: {
      meta: {
        title: { en: "Pension" },
        description: {
          en: "A monthly pension for life from 60 after 15 years of contributions, and cover for you and your family if you can no longer work or die. Rates, how to apply and documents.",
        },
      },
      hero: {
        title: { en: "A monthly income for life, from age 60", rw: "Teganyiriza ejo hazaza hawe, Uyu munsi" },
        lead: {
          en: "You and your employer save part of your pay with RSSB every month. After 15 years it becomes a pension for life, and it protects your family if you can no longer work or die.",
          rw: "Fata icyemezo cyo guteganyiriza ejo hazaza hawe binyuze muri gahunda z’ubwiteganyirize bwuzuye. Tangira uyu munsi, tugufashe kugera ku nzozi zawe zo mu gihe cy’izabukuru.",
        },
        image: photo("/images/people/older-man-smiling.webp", 1920, 1272, "An older man smiling outdoors", "Photo: President’s Malaria Initiative, public domain"),
        actions: [
          { label: { en: "Check my contributions" }, path: "/services/individuals/check-contributions" },
          { label: { en: "How to apply" }, path: "/schemes/pension#how-to" },
        ],
      },
      notice: {
        date: "1 Jan 2027",
        kind: { en: "Coming up" },
        text: { en: "The contribution rises from 12% to 14%: 7% from you and 7% from your employer" },
        link: { label: { en: "See the rates to 2030" }, path: "/schemes/pension#contributions" },
      },
      // 8 Dec 2026: the story shows these figures as ink report cards; the two photos behind them went (they did not tell the pension story).
      // The minimum pension (F-21) is told in the story's "How much you get" (review, 8 Dec 2026).
      numbers: { heading: { en: "Pension by the numbers" }, figureIds: ["F-14", "PEN-01", "PEN-02"] },
      audience: {
        heading: { en: "Who the pension covers" },
        lead: { en: "Membership comes with your job. If you work on your own, you can join by choice." },
        items: [
          {
            id: "salaried",
            title: { en: "Every salaried worker" },
            body: { en: "Public or private, whatever your nationality, including public servants and political appointees. Your employer registers you and pays every month." },
          },
          {
            id: "seconded",
            title: { en: "Seconded from abroad" },
            body: { en: "If a foreign company sends you to work in Rwanda for 12 months or less, you stay on your home country’s scheme" },
          },
          {
            id: "voluntary",
            title: { en: "Working on your own" },
            body: { en: "If you are self-employed, or no longer contribute through an employer, the voluntary pension lets you keep saving" },
          },
        ],
      },
      // The benefit rows' stand-in photos went on 8 Dec 2026: the story tells these benefits as chapters
      // (story.chapters) and the voluntary pension beside its own photo (story.voluntary).
      benefits: {
        heading: { en: "What the pension pays" },
        lead: { en: "Four kinds of pension, for retirement, for illness or disability, for the family you leave, and for saving on your own" },
        rows: [
          {
            id: "old-age",
            title: { en: "Old-age pension", rw: "Pansiyo y’izabukuru" },
            body: {
              en: "From 60, after 15 years of contributions, you get a monthly pension for life, paid on the first day of every month. With fewer years, you get your contributions back as one payment.",
            },
            link: { label: { en: "Apply for an old-age pension" }, path: "/services/individuals/apply-old-age-pension" },
            points: [
              { title: { en: "15 years: 30% of your salary" }, body: { en: "Your average gross salary over your last 5 years, not counting transport allowance" } },
              { title: { en: "Each extra year: 2% more" }, body: { en: "16 years gives 32%, 17 years 34%, and so on" } },
              { title: { en: "Apply within 6 months" }, body: { en: "You are paid from the month you became eligible. Apply later, and payment starts the month after you apply." } },
            ],
          },
          {
            id: "invalidity",
            title: { en: "Invalidity pension", rw: "Pansiyo y’ubumuga cyangwa uburwayi" },
            body: {
              en: "If illness or disability that is not caused by your work stops you working before 60, you get a pension based on the years you contributed.",
            },
            points: [
              { title: { en: "How it is worked out" }, body: { en: "Your average salary over your last 5 years, times the years you contributed up to your disability. Extra years may be added." } },
              { title: { en: "What you need" }, body: { en: "A certificate from a legal medical commission" } },
              {
                title: { en: "Aged before your time" },
                body: { en: "If a medical commission certifies you as prematurely aged, your pension is worked out like an old-age pension" },
                check: true,
                ref: "Q-30",
              },
            ],
          },
          {
            id: "survivors",
            title: { en: "Survivors’ pension", rw: "Pansiyo y’abasizwe n’uwiteganyirije" },
            body: { en: "If a member dies, their pension passes to the family they leave behind. A claim can be started on Imisanzu without signing in." },
            link: { label: { en: "Apply for a survivors’ pension" }, path: "/services/individuals/apply-survivors-pension" },
            points: [
              { title: { en: "Husband or wife" }, body: { en: "For life, or until they remarry" } },
              { title: { en: "Children" }, body: { en: "Until adulthood, or up to 25 while still in school, and longer if disabled" } },
              { title: { en: "Parents" }, body: { en: "Dependent parents, when there is no husband, wife or child" } },
            ],
          },
          {
            id: "voluntary",
            title: { en: "Voluntary pension" },
            body: { en: "Keep saving for a pension when you work on your own. You choose a monthly “voluntary salary” and pay 12% of it. Join online in Imisanzu or at a branch." },
            points: [
              { title: { en: "Who can join" }, body: { en: "Former members aged 55 or under, and self-employed people aged 50 or under who were never members" } },
              { title: { en: "Skipping a month" }, body: { en: "Allowed, but it lowers your pension" } },
              { title: { en: "Changing your salary" }, body: { en: "It can’t rise more than 30% in 3 years. Former members can choose up to 130% of their last salary." } },
            ],
          },
        ],
      },
      contributions: {
        heading: { en: "What you and your employer pay" },
        lead: { en: "The rate had not been reviewed since 1962, while life expectancy rose from 43 years then to almost 70 now. It now rises step by step to 2030." },
        tables: [pensionRates],
        points: [
          { id: "medical", title: { en: "Keep RAMA when you retire" }, body: { en: "On a monthly pension, you can keep your medical cover and your dependants’ for 7.5% of your pension" } },
          { id: "voluntary", title: { en: "Voluntary pension" }, body: { en: "12% of a salary you choose, paid by you" } },
          { id: "oh", title: { en: "Work-injury cover" }, body: { en: "Your employer pays another 2%, declared separately from the November 2026 declaration" } },
        ],
      },
      howTo: {
        visual: { portalId: "imisanzu", screenSrc: "/screens/imisanzu-life-certificate.webp" },
        heading: { en: "How to apply for your pension" },
        lead: { en: "Online in Imisanzu, or at a branch. You can follow your application as it moves." },
        steps: [
          {
            id: "check",
            title: { en: "Check your contributions" },
            body: { en: "See every payment, employer by employer. Report any that are missing first." },
            link: { label: { en: "Check my contributions" }, path: "/services/individuals/check-contributions" },
          },
          {
            id: "documents",
            title: { en: "Gather your documents" },
            body: { en: "A certificate of being alive from Irembo, your retirement or end-of-work letter, bank details and ID" },
          },
          {
            id: "apply",
            title: { en: "Apply and track it" },
            body: { en: "Apply in Imisanzu or at a branch, and track the status as it moves" },
            link: { label: { en: "Apply for an old-age pension" }, path: "/services/individuals/apply-old-age-pension" },
          },
          {
            id: "life-certificate",
            title: { en: "Confirm you’re alive each year" },
            body: { en: "Every January, pensioners send a life certificate. Imisanzu checks Irembo for it." },
            link: { label: { en: "Send your life certificate" }, path: "/services/individuals/life-certificate" },
          },
        ],
      },
      proof: { heading: { en: "Pensioners in their own words" }, storyId: "S-11" },
      documents: {
        heading: { en: "Laws behind the pension" },
        items: [
          {
            id: "order-086",
            title: { en: "Presidential Order n° 086/01 on pension contribution rates" },
            kind: { en: "Presidential order" },
            issuer: { en: "Official Gazette, Special of 13/12/2024" },
            date: "12 Dec 2024",
            status: { en: "In force" },
          },
          {
            id: "law-05-2015",
            title: { en: "Law n° 05/2015 governing pension schemes" },
            kind: { en: "Law" },
            date: "30 Mar 2015",
            status: { en: "In force" },
            check: true,
            ref: "Q-30",
          },
          {
            id: "orders-2016",
            title: { en: "Ministerial orders on pension registration and payment" },
            kind: { en: "Ministerial orders" },
            issuer: { en: "Official Gazette, Special of 05/05/2016" },
            date: "May 2016",
            check: true,
          },
          {
            id: "faqs-2024",
            title: { en: "Pension reform FAQs, in English, Kinyarwanda and French" },
            kind: { en: "Guide" },
            issuer: { en: "RSSB" },
            date: "Nov 2024",
          },
        ],
        link: { label: { en: "All laws and publications" }, path: "/publications/laws" },
      },
      faq: {
        heading: { en: "Questions about the pension" },
        items: [
          {
            id: "cost",
            question: { en: "How much do I pay?" },
            answer: { en: "12% of your gross salary in total until 31 December 2026: 6% from you and 6% from your employer. From 1 January 2027 it is 14%, 7% each, rising by 2 points a year to 20% in 2030." },
          },
          {
            id: "age",
            question: { en: "At what age can I retire?" },
            answer: { en: "At 60. You get a monthly pension for life if you have contributed for 15 years or more; with fewer years, your contributions are paid back as one sum." },
          },
          {
            // Moved here from the "Who the pension covers" cells, which the pension story replaced (8 Dec 2026).
            id: "seconded",
            question: { en: "Seconded to Rwanda by a foreign company?" },
            answer: { en: "If a foreign company sends you to work in Rwanda for 12 months or less, you stay on your home country’s scheme." },
          },
          {
            id: "change-jobs",
            question: { en: "What happens when I change jobs?" },
            answer: { en: "Nothing is lost. Your contributions stay under one RSSB number for life. If you have more than one RSSB number, ask to merge them with the claim button in Imisanzu." },
          },
          {
            id: "missing",
            question: { en: "Contributions from a past employer are missing. What do I do?" },
            answer: { en: "Ask that employer first. If that doesn’t solve it, file a claim in Imisanzu or at a branch. Imisanzu also alerts you when an employer misses a payment." },
          },
          {
            id: "withdraw",
            question: { en: "Can I take my money out before I retire?" },
            answer: { en: "Only in specific cases, such as permanent disability or leaving Rwanda for good. Call 4044 to check whether your case qualifies." },
            check: true,
            ref: "Q-32",
          },
          {
            id: "die",
            question: { en: "What happens if I die before I retire?" },
            answer: { en: "Your husband or wife, your children and, if there are none, your dependent parents receive a survivors’ pension. They can start the claim on Imisanzu without signing in." },
          },
          {
            id: "job-ends",
            question: { en: "Can I keep saving if my job ends?" },
            answer: { en: "Yes, with the voluntary pension, if you are 55 or under. You choose a monthly salary and pay 12% of it. Join in Imisanzu or at a branch." },
          },
          {
            id: "back-to-work",
            question: { en: "What if I go back to work after retiring?" },
            answer: { en: "Your monthly pension stops and is worked out again when you retire again. If you were paid a lump sum, you repay it first." },
          },
          {
            id: "ejoheza",
            question: { en: "How is EjoHeza different from the pension?" },
            answer: { en: "The pension comes with a salaried job and a fixed rate. EjoHeza is a savings plan anyone can join by choice, saving any amount, any time, for a pension or lump sum from 55." },
          },
        ],
      },
      related: { heading: { en: "Other schemes that may cover you" } },
      /*
       * The pension told as a story (8 Dec 2026, the schemes showcase spec). Copy checked against
       * pension.md; each chapter's stamp is the source in brackets in the spec. The rates, figures,
       * steps, proof, answers and documents above are reused as they are.
       */
      story: {
        kind: "pension",
        chapters: {
          heading: { en: "How your pension builds up" },
          lead: { en: "From your first payslip to the family you leave behind" },
          items: [
            {
              id: "payslip",
              pictogram: "salary",
              numeral: { value: { en: "12%" }, label: { en: "of your gross salary" } },
              title: { en: "It starts with your first payslip" },
              body: {
                en: "Every salaried worker in Rwanda is a member, public or private, whatever their nationality. Each month 12% of your gross salary goes to your pension: 6% from you, 6% from your employer. From 1 January 2027 it is 14%.",
              },
              stamp: pensionOrder,
              evidence: {
                kind: "share",
                whole: { en: "Gross salary" },
                share: { label: { en: "12%" }, percent: 12 },
                parts: [{ en: "6% you" }, { en: "6% your employer" }],
                next: { label: { en: "14% from 1 Jan 2027" }, percent: 14 },
              },
            },
            {
              id: "one-number",
              pictogram: "individuals",
              numeral: { value: { en: "1" }, label: { en: "RSSB number for life" } },
              title: { en: "It follows you from job to job" },
              body: { en: "Your contributions stay under one RSSB number when you change jobs. If you have more than one number, merge them with the claim button in Imisanzu." },
              stamp: rssbSite(),
              evidence: { kind: "merge", rows: [{ en: "Job 1" }, { en: "Job 2" }, { en: "Job 3" }], into: { en: "One RSSB number" } },
            },
            {
              id: "fifteen-years",
              pictogram: "calendar",
              numeral: { value: { en: "15 years" }, label: { en: "of contributions" } },
              title: { en: "Fifteen years make it a pension for life" },
              body: { en: "Once you have contributed for 15 years, your savings become a monthly pension for life. With fewer years, you get your contributions back as one payment." },
              stamp: pensionRules,
              evidence: {
                kind: "count",
                cells: 15,
                before: { en: "Under 15 years: contributions back as one payment" },
                at: { en: "A pension for life" },
              },
            },
            {
              id: "sixty",
              pictogram: "pension",
              numeral: { value: { en: "60" }, label: { en: "the age it starts" } },
              title: { en: "From 60, it pays every month" },
              body: {
                en: "Your pension is paid on the first day of every month. Apply within 6 months of becoming eligible and it is paid from that month; apply later and it starts the month after you apply.",
              },
              stamp: pensionRules,
              evidence: {
                kind: "calendar",
                days: 30,
                day: { number: 1, label: { en: "Paid on the 1st" } },
                months: 8,
                window: { months: 6, label: { en: "Apply within 6 months: paid from that month" } },
              },
            },
            {
              id: "invalidity",
              pictogram: "shield",
              numeral: { value: { en: "Before 60" }, label: { en: "if illness stops you working" } },
              title: { en: "If illness or disability stops you working" },
              body: {
                en: "If an illness or disability that is not caused by your work stops you working, you get an invalidity pension based on the years you contributed. You need a certificate from a legal medical commission.",
              },
              stamp: pensionRules,
              evidence: { kind: "rows", items: [{ id: "certificate", title: { en: "Certificate from a legal medical commission" } }] },
            },
            {
              id: "family",
              pictogram: "family",
              numeral: { value: { en: "3" }, label: { en: "kinds of family member protected" } },
              title: { en: "And it protects the family you leave" },
              body: {
                en: "If a member dies, the pension passes to their husband or wife, for life or until they remarry; to their children until adulthood, up to 25 if still in school and longer if disabled; and to dependent parents when there is no spouse or child. The claim can start in Imisanzu without signing in.",
              },
              stamp: pensionRules,
              evidence: {
                kind: "rows",
                items: [
                  { id: "spouse", title: { en: "Husband or wife" }, body: { en: "for life, or until they remarry" } },
                  { id: "children", title: { en: "Children" }, body: { en: "until adulthood, up to 25 in school, longer if disabled" } },
                  { id: "parents", title: { en: "Parents" }, body: { en: "if there is no spouse or child" } },
                ],
              },
            },
          ],
        },
        tiers: {
          heading: { en: "How much you get" },
          lead: {
            en: "30% of your average gross salary over your last 5 years, not counting transport allowance, for 15 years of contributions. Each extra year adds 2%.",
          },
          pictogram: "pension",
          items: [
            { id: "15", label: { en: "15 years" }, value: { en: "30%" } },
            { id: "20", label: { en: "20 years" }, value: { en: "40%" } },
            { id: "25", label: { en: "25 years" }, value: { en: "50%" } },
            { id: "30", label: { en: "30 years" }, value: { en: "60%" } },
          ],
          note: { text: { en: "Worked out from the rule: 30% at 15 years, plus 2% for each extra year. Imisanzu." }, check: false },
          figureId: "F-21",
          after: {
            heading: { en: "Once you retire" },
            items: [
              { id: "medical", title: { en: "Keep RAMA" }, body: { en: "Monthly pensioners can keep their RAMA medical cover, and their dependants’, for 7.5% of the pension." } },
              {
                id: "life-certificate",
                title: { en: "Send a life certificate every year" },
                body: { en: "Pensioners, and children over 18 still in school, send a certificate of being alive each year. It comes from Irembo." },
              },
              {
                id: "back-to-work",
                title: { en: "Going back to work" },
                body: { en: "Your monthly pension stops and is worked out again when you retire again. A lump sum already received is repaid first." },
              },
            ],
          },
        },
        climb: {
          heading: { en: "Why the rate is rising" },
          statements: [
            { id: "reviewed", label: { en: "Not reviewed since" }, value: { en: "1962" } },
            { id: "life", label: { en: "Life expectancy" }, value: { en: "43 → almost 70" }, change: { from: "43", to: "70", toLead: { en: "almost" } } },
          ],
          body: {
            en: "The rate had not been reviewed since 1962, while life expectancy rose from 43 years then to almost 70 years now. It now rises step by step to 2030.",
          },
          stamp: reformFaqs,
        },
        voluntary: {
          heading: { en: "Working on your own?" },
          lead: { en: "Keep saving for a pension when you work on your own. You choose a monthly “voluntary salary” and pay 12% of it." },
          items: [
            { id: "who", title: { en: "Who can join" }, body: { en: "Former members aged 55 or under, and self-employed people aged 50 or under who were never members" } },
            { id: "skip", title: { en: "Skipping a month" }, body: { en: "Allowed, but it lowers your pension" } },
            { id: "salary", title: { en: "Changing your salary" }, body: { en: "It can’t rise more than 30% in 3 years. Former members can choose up to 130% of their last salary." } },
            { id: "where", title: { en: "Where to join" }, body: { en: "Join online in Imisanzu or at a branch." } },
          ],
          // The service page (/services/individuals/join-voluntary-pension) is not built yet (docs/UNBUILT.md), so
          // the action goes to Imisanzu, where members join online.
          action: { label: { en: "Join in Imisanzu" }, path: "/portals/imisanzu" },
          // Hands weaving a basket: working on your own (review, 8 Dec 2026). Cropped 4:5 on the basket.
          image: photo("/images/people/basket-weaving-colour.webp", 1920, 1280, "Hands holding a coloured woven basket in progress", "Photo: Rogerirakoze, CC BY-SA 4.0"),
          imagePosition: "45% 50%",
        },
      },
    },
  },

  /* ================================ EjoHeza ================================ */
  {
    id: "ejoheza",
    slug: "ejoheza",
    name: { en: "EjoHeza", rw: "EjoHeza" },
    group: "retirement-and-savings",
    summary: { en: "A voluntary savings plan for everyone, especially people without a salaried job. Save any amount, whenever you like, by phone." },
    outcome: { en: "Save any amount, any time, for a pension from 55" },
    covers: { en: "Anyone in Rwanda or abroad, roughly 18 to 55, by choice" },
    contribution: { text: { en: "Any amount, any time, by phone with *506#" }, asAt: "Dec 2026", source: { en: "ejoheza.rssb.rw" }, check: false },
    pictogram: "ejoheza",
    headline: { value: { en: "*506#" }, label: { en: "save any amount, any time, by phone" }, stamp: { asAt: "Dec 2026", source: { en: "ejoheza.rssb.rw" }, check: false } },
    figureIds: ["F-16", "F-17"],
    check: false,
    page: {
      meta: {
        title: { en: "EjoHeza long-term savings" },
        description: {
          en: "Save any amount, any time, by phone. EjoHeza pays a pension or lump sum from 55, helps with a house or school fees, and protects your family.",
        },
      },
      hero: {
        title: { en: "Save any amount, any time, for a pension from 55", rw: "Gutegura ejo heza hawe bitangirira aha" },
        lead: {
          en: "EjoHeza is a savings plan for everyone, especially people without a salaried job. Your savings grow with interest and government incentives, help with a house or school fees, and protect your family.",
        },
        image: photo("/images/people/woman-working-hillside.webp", 1920, 1280, "A woman working a hillside field with a baby on her back", "Photo: Lramkin, CC BY-SA 4.0"),
        actions: [
          { label: { en: "Open an account and save" }, path: "/services/individuals/save-with-ejoheza" },
          { label: { en: "Check who can join" }, path: "/schemes/ejoheza#who" },
        ],
      },
      notice: {
        date: "28 Jan 2026",
        kind: { en: "Proposed" },
        text: { en: "Cabinet approved changes to the EjoHeza law. Until Parliament passes them, the rules on this page apply" },
        check: true,
        ref: "Q-62",
      },
      // The story draws the members (F-16) beside the savings curve; the two number-card photos (the tea
      // farmer, the market stalls) went on 9 Dec 2026, the market stalls to story.who.
      numbers: { heading: { en: "EjoHeza by the numbers" }, figureIds: ["F-16", "F-17", "EJO-01", "EJO-02"] },
      audience: {
        heading: { en: "Who can save with EjoHeza" },
        lead: { en: "Made for people who work for themselves, and open to everyone" },
        items: [
          { id: "anyone", title: { en: "Anyone aged about 18 to 55" }, body: { en: "Rwandans and foreign residents. Salaried workers can save too." } },
          { id: "informal", title: { en: "People who work for themselves" }, body: { en: "Farmers, traders, moto drivers and the self-employed: EjoHeza was designed for you" } },
          { id: "children", title: { en: "Children" }, body: { en: "Parents can open an account for a child under 16" } },
          { id: "diaspora", title: { en: "Rwandans abroad" }, body: { en: "Save from anywhere: members live on 7 continents" } },
        ],
      },
      benefits: {
        heading: { en: "What your savings pay for" },
        lead: { en: "A pension when you are older, help with a house or school fees now, and cover for your family" },
        rows: [
          {
            id: "pension",
            title: { en: "A pension from 55" },
            body: { en: "Save more than Rwf 4,000,000 and you get a 25% bonus straight away, then the rest every month for 20 years, kept in step with inflation" },
            // The benefit photos (the basket, the family planting) went on 9 Dec 2026: the story's goal picker tells these rows.
            link: { label: { en: "Open an EjoHeza account and save" }, path: "/services/individuals/save-with-ejoheza" },
            points: [
              { title: { en: "Under Rwf 4,000,000" }, body: { en: "You get your savings and interest as one payment" } },
              { title: { en: "Interest and incentives" }, body: { en: "Your savings earn interest, about 12% a year as cited in December 2025, and government incentives are added" }, check: true, ref: "Q-64" },
              { title: { en: "If you can no longer work" }, body: { en: "Benefits for permanent illness or disability, before and after 55" } },
            ],
          },
          {
            id: "family",
            title: { en: "Cover for your family" },
            body: { en: "If a member dies, before or after 55, their heirs receive the benefits. Savers in social categories 1 and 2 also get life insurance and funeral cover." },
            points: [
              { title: { en: "Life and funeral cover" }, body: { en: "For Rwandans with a permanent ID, aged 16 or over, in social category 1 or 2, who save Rwf 15,000 or more a year and have been members for a year" } },
              { title: { en: "Leaving Rwanda for good" }, body: { en: "Members who are not Rwandan get their whole balance as one payment" } },
            ],
          },
        ],
        table: {
          id: "ejoheza-withdrawals",
          heading: { en: "When you can take money out" },
          lead: { en: "The rules in force today, for each reason to withdraw" },
          caption: { en: "When EjoHeza savers can take money out" },
          columns: [
            { id: "reason", label: { en: "Reason" } },
            { id: "share", label: { en: "What you get" } },
            { id: "condition", label: { en: "Condition" } },
          ],
          rows: [
            { id: "pension", cells: { reason: { en: "Pension, from 55" }, share: { en: "A 25% bonus, then monthly for 20 years" }, condition: { en: "Savings over Rwf 4,000,000" } } },
            { id: "small", cells: { reason: { en: "Pension, from 55" }, share: { en: "All of it, with interest, at once" }, condition: { en: "Savings under Rwf 4,000,000" } } },
            { id: "housing", cells: { reason: { en: "A house" }, share: { en: "40% of savings and interest" }, condition: { en: "Paid as one sum" } } },
            { id: "education", cells: { reason: { en: "School fees, yours or your children’s" }, share: { en: "40%" }, condition: { en: "Rwf 4,000,000 stays in the account" } } },
            { id: "emigration", cells: { reason: { en: "Leaving Rwanda for good" }, share: { en: "All of it, at once" }, condition: { en: "Members who are not Rwandan" } } },
          ],
          stamp: { asAt: "Dec 2026", source: { en: "ejoheza.rssb.rw" }, sourceLong: { en: "ejoheza.rssb.rw › Benefits (current rules)" }, check: false },
          layout: "text",
        },
      },
      contributions: {
        heading: { en: "Save any amount, any time" },
        lead: { en: "There is no fixed rate and no minimum. Save when you can, in the way that suits you." },
        tables: [],
        points: [
          { id: "ussd", title: { en: "By phone: *506#" }, body: { en: "On MTN and Airtel, from any phone" } },
          { id: "momo", title: { en: "Mobile money or bank" }, body: { en: "Send savings from your mobile money wallet or bank account" } },
          { id: "web", title: { en: "Online" }, body: { en: "Save and follow your balance at ejoheza.rssb.rw" } },
          { id: "habit", title: { en: "Standing orders and groups" }, body: { en: "Save automatically, “Save As You Spend”, save as a group, or save for someone else" } },
        ],
      },
      howTo: {
        visual: { portalId: "ejoheza", screenSrc: "/screens/ejoheza-live-landing.webp" },
        heading: { en: "How to start saving" },
        steps: [
          {
            id: "open",
            title: { en: "Open an account" },
            body: { en: "Dial *506# or go to ejoheza.rssb.rw, for yourself, a child or from abroad" },
            link: { label: { en: "Open an account and save" }, path: "/services/individuals/save-with-ejoheza" },
          },
          { id: "save", title: { en: "Save when you can" }, body: { en: "Any amount, any time, by phone, mobile money, bank or standing order" } },
          {
            id: "claim",
            title: { en: "Claim your benefits" },
            body: { en: "For yourself on the EjoHeza portal; heirs of a member who has died can claim there too" },
            link: { label: { en: "Claim EjoHeza benefits" }, path: "/services/individuals/claim-ejoheza-benefits" },
          },
        ],
      },
      proof: {
        heading: { en: "Saving with EjoHeza, explained" },
        card: {
          topic: { en: "EjoHeza" },
          title: { en: "One of the few voluntary schemes in the world to reach so many people" },
          body: { en: "So found the World Bank’s 2023 study, The Promise of Ejo Heza. In May 2023 EjoHeza also received ISSA’s Good Practice merit certificate for Africa. RSSB’s video series explains how to save, in Kinyarwanda." },
          who: { en: "Iteganyirize na EjoHeza" },
          role: { en: "Episode 1, in Kinyarwanda" },
          date: "11 Nov 2024",
          source: { en: "RSSB video" },
          check: false,
          videoId: "XXiQblSjPkg",
          videoTitle: "Iteganyirize na EjoHeza: Episode 1",
          poster: { src: "/posters/XXiQblSjPkg.webp", width: 1280, height: 720, alt: { en: "The opening frame of RSSB’s EjoHeza video series" } },
        },
      },
      documents: {
        heading: { en: "Laws that set up EjoHeza" },
        items: [
          { id: "law-29-2017", title: { en: "Law n° 29/2017 establishing the long-term savings scheme" }, kind: { en: "Law" }, date: "29 Jun 2017", status: { en: "In force" } },
          {
            id: "orders",
            title: { en: "Prime Minister’s Order naming the administrator, and ministerial orders on benefits and incentives" },
            kind: { en: "Orders" },
            date: "Undated",
            check: true,
            ref: "Q-63",
          },
          { id: "world-bank", title: { en: "The Promise of Ejo Heza" }, kind: { en: "Study" }, issuer: { en: "World Bank" }, date: "2023" },
        ],
        link: { label: { en: "All laws and publications" }, path: "/publications/laws" },
      },
      faq: {
        heading: { en: "Questions people ask about EjoHeza" },
        items: [
          { id: "phone", question: { en: "How do I save by phone?" }, answer: { en: "Dial *506# on MTN or Airtel and follow the steps. You can also save by mobile money, through your bank, or at ejoheza.rssb.rw." } },
          { id: "child", question: { en: "Can I save for my child?" }, answer: { en: "Yes. Parents can open an account for a child under 16, and anyone can save into another person’s account." } },
          { id: "foreign", question: { en: "Can a foreign resident join?" }, answer: { en: "Yes. EjoHeza is open to foreign residents as well as Rwandans. If you leave Rwanda for good, you take your whole balance with you." } },
          { id: "how-much", question: { en: "How much do I have to save?" }, answer: { en: "Any amount, whenever you like. To qualify for life insurance and funeral cover, save at least Rwf 15,000 a year." } },
          { id: "claim-self", question: { en: "How do I claim my benefits?" }, answer: { en: "Use “Benefit claims” on the EjoHeza portal, or call 5006 for help." } },
          { id: "claim-heirs", question: { en: "How do we claim for a member who has died?" }, answer: { en: "Heirs can start a claim on the EjoHeza portal without the member’s account. Benefits are paid whether the member died before or after 55." } },
          { id: "pension", question: { en: "How is EjoHeza different from the RSSB pension?" }, answer: { en: "The pension comes with a salaried job, at a rate set by law. EjoHeza is by choice: you decide how much and when, and you can use part of it for a house or school fees." } },
        ],
      },
      related: { heading: { en: "Other schemes that may cover you" } },
      /*
       * EjoHeza told as a story (9 Dec 2026, spec-scheme-stories.md, batch 3): save from your phone, for
       * life at 55. Copy checked against ejoheza.md; the curve's years are the investment series' (the
       * audited statements, fs-2023-24.md, give only the last two). The steps, the video, the answers
       * and the laws above are reused as they are; the notice (the reform, Q-62) stays as it is.
       */
      story: {
        kind: "ejoheza",
        dial: { code: "*506#" },
        who: {
          heading: { en: "Made for people without a payslip" },
          cards: [
            {
              id: "farmers",
              title: { en: "Farmers" },
              image: photo("/images/people/woman-working-hillside.webp", 1920, 1280, "A woman working a hillside field with a baby on her back", "Photo: Lramkin, CC BY-SA 4.0"),
              imagePosition: "40% 50%",
            },
            {
              id: "traders",
              title: { en: "Traders" },
              // Cropped 4:5 on the woman at the stalls (the photo's right edge).
              image: photo("/images/people/market-stalls.webp", 1920, 1440, "A woman at the grain and flour stalls in Kimironko market", "Photo: Hanay, CC BY-SA 3.0"),
              imagePosition: "95% 50%",
            },
            {
              id: "moto-drivers",
              title: { en: "Moto drivers" },
              image: photo("/images/people/moto-taxi.webp", 1920, 1440, "A moto taxi rider passing pedestrians in Kigali", "Photo: Fanny Schertzer, CC BY-SA 3.0"),
              imagePosition: "80% 50%",
            },
          ],
          line: {
            text: {
              en: "Rwandans and foreign residents, roughly 18 to 55. Parents can open accounts for children under 16, and the diaspora can save from abroad. Salaried workers can also save.",
            },
            stamp: { asAt: "Dec 2026", source: { en: "ejoheza.rssb.rw" }, check: false },
          },
        },
        ways: {
          // The H1 already says "any amount, any time": the heading is the lead's own words.
          heading: { en: "Save in the way that suits you" },
          lead: { en: "There is no fixed rate and no minimum." },
          code: "*506#",
          items: [
            { id: "ussd", text: { en: "*506# on MTN and Airtel." } },
            { id: "momo", text: { en: "Mobile money or banks." } },
            { id: "web", text: { en: "Online at ejoheza.rssb.rw." } },
            { id: "standing", text: { en: "Standing orders." } },
            { id: "saye", text: { en: "Save As You Spend." } },
            { id: "groups", text: { en: "Saving groups." } },
            { id: "others", text: { en: "Saving for others." } },
          ],
          stamp: { asAt: "Dec 2026", source: { en: "ejoheza.rssb.rw" }, check: false },
        },
        growth: {
          heading: { en: "How it grows" },
          seriesId: "ejoheza-savings",
          pointIds: ["2019", "2020", "2021", "2022", "2023", "2024"],
          measure: { en: "Member savings, audited" },
          figures: [
            { figureId: "F-16", label: { en: "Registered members" } },
            { figureId: "EJO-03", label: { en: "Membership since 2020" } },
          ],
        },
        goals: {
          heading: { en: "What your savings can do" },
          lead: { en: "A pension when you are older, help with a house or school fees now, and cover for your family" },
          items: [
            {
              id: "pension",
              tab: { en: "At 55" },
              pictogram: "pension",
              value: "25%",
              text: {
                en: "Savings over Rwf 4,000,000: an immediate 25% bonus, then the rest paid monthly over 20 years, indexed to inflation. Less than that: a lump sum with interest.",
              },
            },
            { id: "house", tab: { en: "A house" }, pictogram: "house", value: "40%", text: { en: "Withdraw 40% of your savings and interest as a lump sum." } },
            {
              id: "school",
              tab: { en: "School fees" },
              pictogram: "book",
              value: "40%",
              text: { en: "For your own or your children’s education, as long as Rwf 4,000,000 stays in the account." },
            },
            {
              id: "family",
              tab: { en: "Your family" },
              pictogram: "family",
              heading: { en: "Life insurance and funeral cover" },
              conditions: {
                intro: { en: "If you meet all of these:" },
                items: [
                  { id: "id", label: { en: "You’re a Rwandan with a permanent ID, aged 16+" } },
                  { id: "category", label: { en: "Your household is in social category 1 or 2" } },
                  { id: "save", label: { en: "You save Rwf 15,000+ a year" } },
                  { id: "member", label: { en: "You’ve been a member for at least a year" } },
                ],
              },
              after: { en: "Heirs receive benefits if a member dies, before or after 55." },
            },
            {
              id: "illness",
              tab: { en: "If you fall ill or are disabled" },
              pictogram: "shield",
              text: { en: "Permanent illness or disability benefits, before and after 55." },
            },
          ],
          stamp: { asAt: "Dec 2026", source: { en: "ejoheza.rssb.rw" }, sourceLong: { en: "ejoheza.rssb.rw › Benefits (current rules)" }, check: false },
        },
      },
    },
  },

  /* ================================ Medical (RAMA) ================================ */
  {
    id: "medical",
    slug: "medical",
    name: { en: "Medical scheme (RAMA)", rw: "RAMA" },
    group: "health",
    summary: { en: "Health insurance for employees and their families. You and your employer each pay 7.5% of your basic salary." },
    outcome: { en: "RSSB pays 85% of your care and medicines; you pay 15%" },
    covers: { en: "Public servants and staff of enrolled employers, with their families" },
    contribution: { text: { en: "15% of basic salary: 7.5% from you, 7.5% from your employer" }, ...ramaLaw },
    pictogram: "medical",
    headline: { value: { en: "85%" }, label: { en: "of your care and medicines, paid by RSSB" }, stamp: ramaLaw },
    figureIds: ["F-20"],
    check: false,
    page: {
      meta: {
        title: { en: "Medical scheme (RAMA)" },
        description: { en: "Health insurance for employees and their families: RSSB pays 85% of your care and medicines at hospitals, pharmacies and private clinics across Rwanda." },
      },
      hero: {
        title: { en: "RSSB pays 85% of your care and medicines", rw: "Ubuzima bwacu, Ahazaza hacu" },
        lead: {
          en: "RAMA is health insurance for employees and their families. It works at public hospitals, pharmacies and private clinics across Rwanda, and you can keep it when you retire.",
          rw: "Ubuzima bwawe ni ingenzi. Twiyemeje kukugezaho serivisi z’ubuvuzi zinoze kuri wowe n’abawe.",
        },
        image: photo("/images/people/vaccination-kigali.webp", 1920, 1282, "A health worker vaccinating a young man in Kigali", "Photo: Davyimage, CC BY-SA 4.0"),
        actions: [
          { label: { en: "Use RAMA at a facility" }, path: "/services/individuals/use-cover-at-a-facility" },
          { label: { en: "Check who is covered" }, path: "/schemes/medical#who" },
        ],
      },
      notice: {
        date: "11 Mar 2026",
        kind: { en: "New" },
        text: { en: "RAMA members can now have their medicines delivered at home, in all 30 districts" },
        link: { label: { en: "How it works" }, path: "/impact/projects/eprescription-and-home-delivery" },
      },
      // 9 Dec 2026: the story draws the partner network (MED-01) as its dark band; the number cards and
      // their two photos (Butaro hospital, the couple at a laptop) went.
      numbers: { heading: { en: "RAMA by the numbers" }, figureIds: ["MED-01", "MED-02", "MED-03", "MED-04"] },
      audience: {
        heading: { en: "Who the medical scheme covers" },
        items: [
          { id: "public", title: { en: "Public servants" }, body: { en: "Membership is automatic" } },
          {
            id: "private",
            title: { en: "Staff of private employers" },
            body: { en: "Employers with at least 7 employees can enrol their staff online, with registration and tax documents" },
            check: true,
            ref: "Q-41",
          },
          { id: "families", title: { en: "Families" }, body: { en: "Members’ husbands, wives and children are covered too" } },
          { id: "pensioners", title: { en: "Pensioners" }, body: { en: "On a monthly pension, keep your cover for 7.5% of your pension, if you contributed while you worked" } },
        ],
      },
      // The story tells these rows as the bill, the care map, the network and the medicines rows; the
      // scanner photo went on 9 Dec 2026 and the pharmacist photo moved to story.medicines.
      benefits: {
        heading: { en: "What RAMA pays for" },
        lead: { en: "Most of the care you and your family need, at most facilities in Rwanda" },
        rows: [
          {
            id: "share",
            title: { en: "You pay 15% of the bill" },
            body: {
              en: "RSSB pays 85% of the cost of eligible care and prescribed medicines. You pay the other 15% at the counter.",
              rw: "RSSB yishyura 85% by’ikiguzi cy’ubuvuzi n’imiti umunyamuryango yandikiwe na muganga, mu gihe umunyamuryango warwaye yishyura 15% bisigaye.",
            },
            diagram: {
              kind: "split",
              parts: [
                { label: { en: "RSSB pays" }, share: 85, display: "85%", accent: true },
                { label: { en: "You pay" }, share: 15, display: "15%", accent: false },
              ],
              stamp: ramaLaw,
            },
            points: [
              { title: { en: "Care" }, body: { en: "Consultations, imaging including CT and MRI, dental care, surgery, hospital stays and full check-ups" } },
              { title: { en: "Medicines and treatment" }, body: { en: "Medicines including chemotherapy, dialysis, physiotherapy and laboratory tests" } },
              { title: { en: "Devices" }, body: { en: "Glasses, lenses and frames, artificial limbs and braces" } },
            ],
          },
          {
            id: "where",
            title: { en: "Where you can be treated" },
            body: { en: "Show your national ID or RSSB number. The facility checks your cover in Kwivuza and you are seen." },
            points: [
              { title: { en: "Public facilities" }, body: { en: "Health centres, and district, provincial, referral and specialised hospitals" } },
              { title: { en: "Pharmacies" }, body: { en: "Across the country" } },
              { title: { en: "Private clinics" }, body: { en: "Polyclinics, clinics and hospitals under contract with RSSB" } },
            ],
          },
          {
            id: "digital",
            title: { en: "Prescriptions and medicines, without paper" },
            body: { en: "Since October 2025 your doctor sends prescriptions digitally. Since March 2026 you can have medicines delivered at home." },
            points: [
              { title: { en: "Order your medicines" }, body: { en: "By the KASHA app, WhatsApp, *911# or the free line 9111" } },
              { title: { en: "Delivery fee" }, body: { en: "Rwf 590 to 1,770, paid by you, in all 30 districts" } },
              { title: { en: "If your cover can’t be checked" }, body: { en: "Call 4044 or visit a branch" } },
            ],
          },
        ],
      },
      contributions: {
        heading: { en: "What you and your employer pay" },
        tables: [
          {
            id: "rama-rates",
            caption: { en: "RAMA contribution and co-payment" },
            columns: [
              { id: "what", label: { en: "What" } },
              { id: "rate", label: { en: "Rate" }, align: "end" },
              { id: "who", label: { en: "Who pays" } },
            ],
            rows: [
              { id: "employee", cells: { what: { en: "Your contribution" }, rate: { en: "7.5%" }, who: { en: "You, from your basic salary" } } },
              { id: "employer", cells: { what: { en: "Your employer’s contribution" }, rate: { en: "7.5%" }, who: { en: "Your employer" } } },
              { id: "total", cells: { what: { en: "Total contribution" }, rate: { en: "15%" }, who: { en: "Of your basic salary" } } },
              { id: "copay", cells: { what: { en: "Your share of each bill" }, rate: { en: "15%" }, who: { en: "You, at the facility" } } },
              { id: "pensioner", cells: { what: { en: "Keeping RAMA after you retire" }, rate: { en: "7.5%" }, who: { en: "You, from your monthly pension" } } },
            ],
            stamp: ramaLaw,
          },
        ],
      },
      howTo: {
        visual: { portalId: "kwivuza", screenSrc: "/screens/kwivuza-voucher.webp" },
        heading: { en: "How to get and use RAMA" },
        steps: [
          {
            id: "join",
            title: { en: "Your employer enrols you" },
            body: { en: "Public servants join automatically. A private employer applies online and declares you and your dependants." },
            link: { label: { en: "Join the medical scheme" }, path: "/services/employers/join-medical-scheme" },
            check: true,
            ref: "Q-41",
          },
          {
            id: "use",
            title: { en: "Show your ID at a facility" },
            body: { en: "Give your national ID or RSSB number at any partner facility and pay your 15%" },
            link: { label: { en: "Use RAMA at a facility" }, path: "/services/individuals/use-cover-at-a-facility" },
          },
          {
            id: "medicines",
            title: { en: "Get medicines at home" },
            body: { en: "Order prescribed medicines and have them delivered, anywhere in Rwanda" },
            link: { label: { en: "Get medicines delivered" }, path: "/services/individuals/medicines-at-home" },
          },
        ],
      },
      proof: {
        heading: { en: "How RAMA works, in RSSB’s own video" },
        card: {
          topic: { en: "Medical scheme (RAMA)" },
          title: { en: "What RAMA covers and how to use it, in RSSB’s own explainer" },
          body: { en: "The first episode of RSSB Connect walks through the medical scheme, in Kinyarwanda" },
          who: { en: "RSSB Connect" },
          role: { en: "Episode 1, in Kinyarwanda" },
          date: "3 Sep 2025",
          source: { en: "RSSB video" },
          check: false,
          videoId: "Zs_wzxGnuCE",
          videoTitle: "EP1 RSSB Connect: Menya birambuye ubwishingizi bwo kwivuza bwa RAMA",
          poster: { src: "/posters/Zs_wzxGnuCE.webp", width: 1280, height: 720, alt: { en: "The opening frame of RSSB Connect, episode 1" } },
        },
      },
      documents: {
        heading: { en: "Laws behind the medical scheme" },
        items: [
          {
            id: "law-24-2001",
            title: { en: "Law n° 24/2001 on the medical scheme, modified by Law n° 29/2002" },
            kind: { en: "Law" },
            issuer: { en: "Official Gazette n° 13 of 1/7/2001" },
            date: "27 Apr 2001",
            status: { en: "In force" },
            check: true,
            ref: "Q-42",
          },
          {
            id: "medicines-list",
            title: { en: "List of reimbursable medicines" },
            kind: { en: "List" },
            issuer: { en: "RSSB" },
            date: "Jun 2024",
            check: true,
            ref: "Q-43",
          },
          {
            id: "service-package",
            title: { en: "Ministerial order on medical services by facility level" },
            kind: { en: "Ministerial order" },
            issuer: { en: "Official Gazette n° 06 of 08/02/2016" },
            date: "Feb 2016",
            check: true,
            ref: "Q-82",
          },
        ],
        link: { label: { en: "All laws and publications" }, path: "/publications/laws" },
      },
      faq: {
        heading: { en: "Questions about the medical scheme" },
        items: [
          { id: "cost", question: { en: "How much does RAMA cost?" }, answer: { en: "15% of your basic salary: 7.5% from you and 7.5% from your employer. When you get care, you pay 15% of the bill and RSSB pays 85%." } },
          { id: "covers", question: { en: "What does it cover?" }, answer: { en: "Consultations, scans including CT and MRI, dental care, surgery, hospital stays, check-ups, medicines including chemotherapy, dialysis, physiotherapy, lab tests, glasses and artificial limbs." } },
          { id: "family", question: { en: "Is my family covered?" }, answer: { en: "Yes. Your husband or wife and your children are covered once your employer declares them as dependants." } },
          { id: "pensioners", question: { en: "Can I keep RAMA when I retire?" }, answer: { en: "Yes, on a monthly pension: 7.5% is taken from your pension and your dependants stay covered. You choose this when you apply for your pension." } },
          { id: "not-verified", question: { en: "The hospital can’t confirm my cover. What do I do?" }, answer: { en: "Call RSSB free on 4044 or go to a branch. The facility checks your cover by national ID or RSSB number." } },
          {
            id: "private",
            question: { en: "How can a private company join?" },
            answer: { en: "A company with at least 7 employees applies online, sends its registration and tax documents, and declares its employees and their dependants." },
            check: true,
            ref: "Q-41",
          },
          { id: "partner", question: { en: "How does a clinic or pharmacy become a partner?" }, answer: { en: "Applications are open all year, online only, for every kind of facility and pharmacy in every district." } },
        ],
      },
      related: { heading: { en: "Other schemes that may cover you" } },
      /*
       * RAMA told as a story (9 Dec 2026, spec-scheme-stories.md, batch 1): one bill, two payers. Copy
       * checked against medical-rama.md. The audience cells, the rates, the steps, the video, the
       * answers and the laws above are reused as they are.
       */
      story: {
        kind: "medical",
        bill: {
          heading: { en: "One bill, two payers" },
          lead: { en: "When you get care, RSSB pays 85% of the bill and you pay 15%." },
          title: { en: "Bill" },
          // The library's covered services, drawn without amounts.
          items: [
            { id: "consultation", label: { en: "Consultation" } },
            { id: "laboratory", label: { en: "Laboratory tests" } },
            { id: "imaging", label: { en: "Imaging" } },
            { id: "medicines", label: { en: "Medicines" } },
          ],
          total: { en: "Total" },
          payers: [
            { id: "rssb", percent: 85, value: { en: "85%" }, label: { en: "paid by RSSB" }, key: { en: "RSSB" } },
            { id: "you", percent: 15, value: { en: "15%" }, label: { en: "paid by you" }, key: { en: "You" } },
          ],
          note: { en: "Eligible services and prescribed medicines." },
          stamp: ramaLaw,
        },
        who: { heading: { en: "Who it covers" }, pictogram: "family" },
        // medical-rama.md › What's covered (rssb.rw; 2014–15 report).
        care: {
          heading: { en: "What it covers" },
          lead: { en: "Most of the care you and your family need, at most facilities in Rwanda" },
          groups: [
            {
              id: "care",
              title: { en: "Care" },
              items: [
                { id: "consultations", label: { en: "Consultations" } },
                { id: "imaging", label: { en: "Imaging, including CT and MRI" } },
                { id: "dental", label: { en: "Dental care and prostheses" } },
                { id: "surgery", label: { en: "Surgery" } },
                { id: "hospitalisation", label: { en: "Hospitalisation" } },
                { id: "check-ups", label: { en: "Comprehensive check-ups" } },
              ],
            },
            {
              id: "treatment",
              title: { en: "Medicines and treatment" },
              items: [
                { id: "medicines", label: { en: "Medicines, including chemotherapy" } },
                { id: "dialysis", label: { en: "Dialysis" } },
                { id: "physiotherapy", label: { en: "Physiotherapy" } },
                { id: "laboratory", label: { en: "Laboratory tests" } },
              ],
            },
            {
              id: "devices",
              title: { en: "Devices" },
              items: [
                { id: "eye-care", label: { en: "Eye care, including lenses and frames" } },
                { id: "limbs", label: { en: "Limb prostheses and orthoses" } },
              ],
            },
          ],
        },
        // medical-rama.md › Where: 810 (2020) → 1,152 (2025), press, FY2024/25 results. rssb.rw's undated
        // "785+" is not used (Q-40).
        network: {
          heading: { en: "Where you can use it" },
          lead: { en: "Show your national ID or RSSB number. The facility checks your cover in Kwivuza and you are seen." },
          label: { en: "Partner facilities" },
          from: { value: { en: "810" }, count: 810, year: "2020" },
          to: { figureId: "MED-01", count: 1152, year: "2025" },
          kinds: [
            { en: "Public health centres, and district, provincial, referral and specialised hospitals" },
            { en: "Pharmacies nationwide" },
            { en: "Private polyclinics, clinics and hospitals under contract" },
          ],
          fieldLabel: { en: "810 partner facilities in 2020, 1,152 in 2025." },
        },
        // medical-rama.md › Digital services (The New Times, 13 Mar 2026).
        medicines: {
          heading: { en: "Medicines, now without paper" },
          items: [
            { id: "eprescription", text: { en: "ePrescription since October 2025: no paper prescription needed." } },
            { id: "home", text: { en: "Medicines at home since 11 March 2026, with KASHA." } },
            { id: "order", text: { en: "Order by app, WhatsApp, *911# or the toll-free line 9111." } },
            { id: "delivery", text: { en: "Delivery in all 30 districts, for a fee of Rwf 590–1,770 paid by the patient." } },
          ],
          stamp: { asAt: "Mar 2026", source: { en: "The New Times" }, sourceLong: { en: "The New Times, 13 Mar 2026" }, check: true },
          action: { label: { en: "How it works" }, path: "/impact/projects/eprescription-and-home-delivery" },
          image: photo("/images/people/pharmacist-kigali.webp", 1920, 1440, "A pharmacist in a white coat in a Kigali pharmacy", "Photo: President’s Malaria Initiative, public domain"),
          imagePosition: "92% 50%",
        },
      },
    },
  },

  /* ================================ Mutuelle de Santé ================================ */
  {
    id: "mutuelle",
    slug: "mutuelle",
    name: { en: "Mutuelle de Santé", rw: "Ubwisungane mu kwivuza (Mituweli)" },
    group: "health",
    summary: {
      en: "Rwanda's solidarity health insurance. Every household pays a yearly contribution per person, set by its income category; the poorest pay nothing.",
    },
    outcome: { en: "Care from Rwf 200 a visit at public health centres" },
    covers: { en: "Every household without other health insurance" },
    contribution: {
      text: { en: "Rwf 4,000 to 20,000 a person a year, by household income" },
      asAt: "From Jul 2026",
      source: { en: "rssb.rw" },
      sourceLong: { en: "rssb.rw; Prime Minister’s Order of 16 Feb 2026" },
      check: true,
      ref: "Q-45",
    },
    pictogram: "mutuelle",
    headline: { value: { en: "Rwf 200" }, label: { en: "a visit at a public health centre" }, stamp: rssbSite() },
    figureIds: ["F-10", "F-12"],
    check: false,
    page: {
      meta: {
        title: { en: "Mutuelle de Santé" },
        description: { en: "Rwanda’s solidarity health insurance: care from Rwf 200 a visit at public health centres, with a yearly premium set by your household’s income. The poorest pay nothing." },
      },
      hero: {
        title: { en: "Health care for every household, from Rwf 200 a visit", rw: "Ubuvuzi kuri bose" },
        lead: {
          en: "Mutuelle de Santé is Rwanda’s solidarity health insurance. Each household pays a yearly premium per person, set by its income; the poorest pay nothing. In 2026 it turned 25 and added cancer care and dialysis.",
          rw: "Buri wese akwiye kubona ubuvuzi bufite ireme. Ni yo mpamvu gahunda y’ubwisungane mu kwivuza itanga ubwishingizi bw’indwara buhendutse ariko bwuzuye ku banyarwanda bose.",
        },
        // 9 Dec 2026: a household is the story, so the hero is RSSB's own photo of a family planting
        // together (no licence credit); the health post moved to story.copay.
        image: photo("/images/people/rssb-family-planting.webp", 1600, 1067, "A family planting a pepper plant together"),
        actions: [
          { label: { en: "Join and pay for Mutuelle" }, path: "/services/individuals/join-and-pay-mutuelle" },
          { label: { en: "See what you pay" }, path: "/schemes/mutuelle#contributions" },
        ],
      },
      notice: {
        date: "Jul 2026",
        kind: { en: "New" },
        text: { en: "New yearly premiums by income category, and you can now pay in instalments" },
        link: { label: { en: "See the premiums" }, path: "/schemes/mutuelle#contributions" },
        check: true,
        ref: "Q-45",
      },
      // 9 Dec 2026: the story draws the coverage (F-10) as its dark band; the number cards and their two
      // photos (the tea farmers, the hillside homes) went.
      numbers: { heading: { en: "Mutuelle by the numbers" }, figureIds: ["F-10", "F-12", "MUT-01", "F-11"] },
      audience: {
        heading: { en: "Who Mutuelle de Santé covers" },
        lead: { en: "Cover is for the whole household: it starts when every member has paid" },
        items: [
          { id: "households", title: { en: "Households without other insurance" }, body: { en: "In the informal or formal sector, if no one in the household has other medical insurance" } },
          { id: "registry", title: { en: "Your category" }, body: { en: "Set by your household’s income in the national social registry, confirmed by local leaders" } },
          { id: "foreigners", title: { en: "Some foreign residents" }, body: { en: "Some foreign residents can join. Call 4044 to check whether you can." }, check: true, ref: "Q-49" },
        ],
      },
      // The story tells these rows as the Rwf 200 cells and the services added in 2026; their stand-in
      // photos (the father and child, the surgical team) went on 9 Dec 2026.
      benefits: {
        heading: { en: "What Mutuelle pays for" },
        lead: { en: "Care at every public facility, for a small share of the cost" },
        rows: [
          {
            id: "copay",
            title: { en: "Rwf 200 a visit to the health centre" },
            body: { en: "You pay Rwf 200 for each health-centre visit and 10% of a hospital bill. Mutuelle pays the rest, at every public health facility." },
            link: { label: { en: "Join and pay for Mutuelle de Santé" }, path: "/services/individuals/join-and-pay-mutuelle" },
            points: [
              { title: { en: "Public facilities" }, body: { en: "Every public health facility, from health centres to hospitals" } },
              { title: { en: "Scans" }, body: { en: "CT and MRI scans at more facilities since March 2024" } },
              { title: { en: "Private hospitals" }, body: { en: "Only those with an agreement with RSSB" } },
            ],
          },
          {
            id: "added-2026",
            title: { en: "More care since 2026" },
            body: { en: "In its 25th year, Mutuelle started paying for treatments it did not cover before" },
            points: [
              { title: { en: "Cancer" }, body: { en: "Diagnosis and treatment" } },
              { title: { en: "Kidneys and heart" }, body: { en: "Haemodialysis, kidney transplants and interventional cardiology" } },
              { title: { en: "Surgery and more" }, body: { en: "Neurosurgery, advanced orthopaedics, blood products, nutrition support and more medicines" } },
            ],
          },
        ],
      },
      contributions: {
        heading: { en: "What your household pays" },
        lead: { en: "A yearly premium for each person in the household, set by its income category. The government pays for the poorest." },
        tables: [
          {
            id: "mutuelle-premiums",
            caption: { en: "Mutuelle de Santé premiums by income category, from July 2026" },
            columns: [
              { id: "category", label: { en: "Category" } },
              { id: "income", label: { en: "Household income a month" } },
              { id: "premium", label: { en: "Premium a person a year" }, align: "end" },
              { id: "who", label: { en: "Who pays" } },
            ],
            rows: [
              { id: "1", cells: { category: { en: "I" }, income: { en: "None" }, premium: { en: "Rwf 4,000" }, who: { en: "The government, in full" } } },
              { id: "2", cells: { category: { en: "II" }, income: { en: "Under Rwf 30,000" }, premium: { en: "Rwf 4,000" }, who: { en: "You Rwf 3,000, the government Rwf 1,000" } } },
              { id: "3", cells: { category: { en: "III" }, income: { en: "Rwf 30,001 to 60,000" }, premium: { en: "Rwf 5,000" }, who: { en: "You" } } },
              { id: "4", cells: { category: { en: "IV" }, income: { en: "Rwf 60,001 to 120,000" }, premium: { en: "Rwf 8,000" }, who: { en: "You" } } },
              { id: "5", cells: { category: { en: "V" }, income: { en: "Over Rwf 120,000" }, premium: { en: "Rwf 20,000" }, who: { en: "You" } } },
            ],
            stamp: {
              asAt: "From Jul 2026",
              source: { en: "rssb.rw" },
              sourceLong: { en: "rssb.rw; Prime Minister’s Order of 16 Feb 2026 (text not yet found)" },
              check: true,
              ref: "Q-45",
            },
            note: { en: "Over 90% of members are in the Rwf 4,000 to 8,000 categories" },
            layout: "text",
          },
        ],
        points: [
          { id: "instalments", title: { en: "Pay in instalments" }, body: { en: "You can pay in parts and still get care before the full amount is paid" } },
          { id: "employees", title: { en: "Salaried employees" }, body: { en: "Pay 0.5% of net salary towards Mutuelle, collected by the employer through Ishema" }, check: true, ref: "Q-48" },
          { id: "funding", title: { en: "Who funds Mutuelle" }, body: { en: "Members pay about 48% and the government about 52%. Banks and insurers now contribute too." }, check: true },
        ],
      },
      // The market-hall photo over the steps went on 9 Dec 2026: it did not show joining or paying.
      howTo: {
        heading: { en: "How to join and pay" },
        steps: [
          { id: "category", title: { en: "Know your category" }, body: { en: "Your village or cell registers your household in the social registry and confirms its category" } },
          { id: "register", title: { en: "Register everyone" }, body: { en: "Register every member of the household with their IDs. Cover starts when all have paid." } },
          {
            id: "pay",
            title: { en: "Pay the way that suits you" },
            body: { en: "Mobile money, *909#, *876# on MTN, IremboApp, Irembo agents, banks, Umurenge SACCOs or Mobicash agents" },
            link: { label: { en: "Join and pay for Mutuelle" }, path: "/services/individuals/join-and-pay-mutuelle" },
            check: true,
            ref: "Q-50",
          },
        ],
      },
      proof: { heading: { en: "Mutuelle de Santé at 25" }, storyId: "I-01" },
      trend: {
        heading: { en: "From 7% to almost 9 in 10 Rwandans" },
        lead: { en: "Mutuelle de Santé marked 25 years in February 2026. In 2019 Rwanda received ISSA’s Outstanding Achievement Award for it." },
        bars: [
          { id: "2003", label: "2003", value: 7, display: { en: "~7%" } },
          { id: "2018", label: "2018/19", value: 77.9, display: { en: "77.9%" } },
          { id: "2020", label: "~2020", value: 79.6, display: { en: "79.6%" } },
          { id: "2025", label: "2024/25", value: 88.3, display: { en: "88.3%" }, current: true },
        ],
        stamp: {
          asAt: "2003 to 2024/25",
          source: { en: "Strategic plan; RSSB in the press" },
          sourceLong: { en: "RSSB Strategic Plan 2020–25; RSSB in The New Times, Feb 2026" },
          check: true,
        },
        note: { en: "Share of the population covered" },
      },
      documents: {
        heading: { en: "Laws behind Mutuelle de Santé" },
        items: [
          {
            id: "law-03-2015",
            title: { en: "Law n° 03/2015 on community-based health insurance" },
            kind: { en: "Law" },
            issuer: { en: "Official Gazette n° 15 of 13/04/2015" },
            date: "2 Mar 2015",
            status: { en: "In force" },
          },
          {
            id: "pm-order-2026",
            title: { en: "Prime Minister’s Order on Mutuelle contributions" },
            kind: { en: "Prime Minister’s order" },
            date: "16 Feb 2026",
            status: { en: "In force" },
            check: true,
            ref: "Q-45",
          },
          {
            id: "pm-order-034",
            title: { en: "Prime Minister’s Order n° 034/01 on Mutuelle subsidies" },
            kind: { en: "Prime Minister’s order" },
            issuer: { en: "Official Gazette, Special of 13/02/2020" },
            date: "Feb 2020",
            check: true,
          },
          { id: "id-requirements", title: { en: "Member identification requirements" }, kind: { en: "Guide" }, issuer: { en: "RSSB" }, date: "Jul 2024" },
        ],
        link: { label: { en: "All laws and publications" }, path: "/publications/laws" },
      },
      faq: {
        heading: { en: "Questions about Mutuelle de Santé" },
        items: [
          { id: "what", question: { en: "What is Mutuelle de Santé?" }, answer: { en: "Rwanda’s solidarity health insurance. Households pay a small yearly premium per person, set by their income, and get care at every public facility for Rwf 200 a health-centre visit." } },
          { id: "who", question: { en: "Who can join?" }, answer: { en: "Any household in Rwanda where no one has other medical insurance. Some foreign residents can join too: call 4044 to check." }, check: true, ref: "Q-49" },
          { id: "category", question: { en: "How is my category set?" }, answer: { en: "By your household’s income in the national social registry. Your village or cell records it and local leaders confirm it." } },
          { id: "how-much", question: { en: "How much do I pay?" }, answer: { en: "From July 2026, between Rwf 4,000 and Rwf 20,000 a person a year, by category. The government pays in full for category I and Rwf 1,000 of category II’s premium." }, check: true, ref: "Q-45" },
          { id: "how-pay", question: { en: "How do I pay?" }, answer: { en: "By mobile money, *909#, *876# on MTN, IremboApp, an Irembo agent, a bank, an Umurenge SACCO or a Mobicash agent." }, check: true, ref: "Q-50" },
          { id: "instalments", question: { en: "Can I pay in instalments?" }, answer: { en: "Yes. You can pay in parts and still get care before the full amount is paid." } },
          { id: "household", question: { en: "Does the whole household have to pay?" }, answer: { en: "Yes. Cover is for the household and starts when every member has paid." } },
          { id: "private", question: { en: "Can I use it at a private hospital?" }, answer: { en: "Only at private hospitals that have an agreement with RSSB. Every public facility accepts it." } },
        ],
      },
      related: { heading: { en: "Other schemes that may cover you" } },
      /*
       * Mutuelle de Santé told as a story (9 Dec 2026, spec-scheme-stories.md, batch 1): a household,
       * not a person. Copy checked against cbhi-mutuelle.md. The premium table, the trend, the steps,
       * the answers and the laws above are reused as they are.
       */
      story: {
        kind: "mutuelle",
        household: {
          heading: { en: "Cover starts when the whole household has paid" },
          body: { en: "Membership is per household: cover starts when every member of the household has paid." },
          stamp: { asAt: "In force, Dec 2026", source: { en: "Law 03/2015" }, sourceLong: { en: "Law n° 03/2015 of 02/03/2015" }, check: false },
          members: 5,
          bracket: { en: "Cover starts" },
          note: {
            text: { en: "Instalments allowed, with care available before the full amount is paid." },
            stamp: { asAt: "Feb 2026", source: { en: "The New Times" }, sourceLong: { en: "The New Times, 26 Feb 2026" }, check: true },
          },
        },
        // The bars split each premium between the member and the government, as the table's "Who pays".
        premiums: {
          heading: { en: "What each person pays a year" },
          lead: {
            en: "Your household’s category follows its income in the national social registry, confirmed by local authorities. For the year starting July 2026.",
          },
          tableId: "mutuelle-premiums",
          shares: [
            { rowId: "1", member: 0, government: 4000 },
            { rowId: "2", member: 3000, government: 1000 },
            { rowId: "3", member: 5000, government: 0 },
            { rowId: "4", member: 8000, government: 0 },
            { rowId: "5", member: 20000, government: 0 },
          ],
          keys: { member: { en: "You pay" }, government: { en: "Government pays" } },
          notes: [
            {
              text: { en: "Over 90% of members are in the Rwf 4,000–8,000 categories." },
              stamp: { asAt: "Feb 2026", source: { en: "The New Times" }, sourceLong: { en: "The New Times, 24 Feb 2026" }, check: true },
            },
            // cbhi-mutuelle.md › Funding (press-cbhi-reform-2026.md); as the funding point above, to check.
            {
              text: { en: "Members fund about 48% of Mutuelle, the government about 52%." },
              stamp: { asAt: "Feb 2026", source: { en: "KT Press; The New Times" }, sourceLong: { en: "KT Press and The New Times, Feb 2026" }, check: true },
            },
          ],
        },
        copay: {
          heading: { en: "Then care from Rwf 200 a visit" },
          figureIds: ["MUT-02", "MUT-03"],
          image: photo("/images/places/health-post-rugobagoba.webp", 1920, 1440, "The health post at Rugobagoba, among green hedges", "Photo: Patricia Debinta, CC BY-SA 4.0"),
          imagePosition: "50% 55%",
          caption: { en: "Care at all public health facilities." },
        },
        // cbhi-mutuelle.md › What you get (The New Times, 24 Feb 2026; the March 2024 notice).
        added: {
          heading: { en: "Added in 2026" },
          lead: { en: "In its 25th year, Mutuelle started paying for treatments it did not cover before" },
          items: [
            { id: "cancer", title: { en: "Cancer diagnosis and treatment" } },
            { id: "haemodialysis", title: { en: "Haemodialysis" } },
            { id: "kidney-transplants", title: { en: "Kidney transplants" } },
            { id: "cardiology", title: { en: "Interventional cardiology" } },
            { id: "neurosurgery", title: { en: "Neurosurgery" } },
            { id: "orthopaedics", title: { en: "Advanced orthopaedics" } },
            { id: "blood", title: { en: "Blood products" } },
            { id: "nutrition", title: { en: "Nutrition support" } },
            { id: "medicines", title: { en: "More medicines" } },
          ],
          stamp: { asAt: "Feb 2026", source: { en: "The New Times" }, sourceLong: { en: "The New Times, 24 Feb 2026" }, check: true },
          note: { text: { en: "CT scan and MRI at more facilities." }, stamp: { asAt: "Mar 2024", source: { en: "RSSB notice" }, check: false } },
        },
        // The points are the trend's (above). Each financial year sits at its middle (2018/19 at 2019);
        // 2018/19 steps down to a smaller numeral and ~2020 to a dot, so the two do not crowd.
        // cbhi-mutuelle.md › Recognition: the award went to the country, not to RSSB (C-46). The quote's
        // lead-in leaves out ISSA's "more than 90%" (2019), which would sit beside 77.9% for 2018/19.
        coverage: {
          heading: { en: "25 years, from 7% to about 9 in 10" },
          lead: { en: "Mutuelle de Santé marked 25 years in February 2026." },
          points: [
            { barId: "2003", at: 2003 },
            { barId: "2018", at: 2019, weight: "medium" },
            { barId: "2020", at: 2020, weight: "minor" },
            { barId: "2025", at: 2025 },
          ],
          quote: {
            lead: { en: "ISSA, on Rwanda’s coverage:" },
            text: { en: "“…in such a short time frame… exceptional from a global perspective”" },
            attribution: { en: "ISSA Outstanding Achievement Award, awarded to Rwanda for its CBHI, Brussels, 18 Oct 2019." },
            stamp: { asAt: "18 Oct 2019", source: { en: "RSSB press release" }, check: false },
          },
        },
      },
    },
  },

  /* ================================ Maternity leave ================================ */
  {
    id: "maternity-leave",
    slug: "maternity-leave",
    name: { en: "Maternity leave", rw: "Ikiruhuko cyo kubyara" },
    group: "family-and-work",
    summary: { en: "New mothers get 14 weeks of leave on full salary. RSSB reimburses the employer for the last 8 weeks." },
    outcome: { en: "14 weeks of leave on full salary when you have a baby" },
    covers: { en: "Women employees whose employer pays the maternity contribution" },
    contribution: {
      text: { en: "0.6% of gross salary: 0.3% from you, 0.3% from your employer" },
      asAt: "Since 2016",
      source: { en: "Law 003/2016" },
      check: true,
      ref: "Q-52",
    },
    pictogram: "maternity-leave",
    headline: { value: { en: "14 weeks" }, label: { en: "of leave on full salary" }, stamp: maternityLaw },
    figureIds: ["F-15"],
    check: false,
    page: {
      meta: {
        title: { en: "Maternity leave" },
        description: { en: "14 weeks of leave on full salary when you have a baby. Your employer keeps paying you; RSSB pays the last 8 weeks back within 30 days." },
      },
      hero: {
        title: { en: "14 weeks of leave on full salary", rw: "Turagushyigikira kuri Buri ntambwe" },
        lead: {
          en: "When you have a baby, your employer keeps paying your salary for 14 weeks, and RSSB pays the last 8 weeks back. Having a baby doesn’t cost you your income or your job.",
          rw: "Dukora ibishoboka byose kugira ngo ubone ubufasha n’ibyiza by’ubwishingizi ukwiye, bikagufasha kwita ku buzima bwawe, ubw’umuryango wawe, ndetse n’umwana wawe uri gukura.",
        },
        image: photo("/images/people/pregnant-woman-with-friends.webp", 1920, 1280, "A pregnant woman laughing with her friends among trees", "Photo: Muhirehussein12, CC BY-SA 4.0"),
        actions: [
          { label: { en: "Claim maternity leave" }, path: "/services/employers/claim-maternity-leave" },
          // The story has no "who" band (9 Dec 2026): the answers open with "Am I eligible?".
          { label: { en: "Check who is eligible" }, path: "/schemes/maternity-leave#faq" },
        ],
      },
      // The figures are told in the story (the paid-within-30-days band); their two photos (the couple
      // in an office, the women winnowing sorghum) went on 9 Dec 2026.
      numbers: { heading: { en: "Maternity leave by the numbers" }, figureIds: ["F-15", "MAT-03", "MAT-01", "MAT-02"] },
      audience: {
        heading: { en: "Who gets maternity leave pay" },
        items: [
          { id: "employees", title: { en: "Women employees" }, body: { en: "Whose employer declares and pays the maternity contribution to RSSB" } },
          { id: "employers", title: { en: "Their employers" }, body: { en: "Every employer must register with RSSB. You claim the 8 weeks back in Ishema." } },
          { id: "families", title: { en: "Fathers and guardians" }, body: { en: "If a mother dies during her leave, RSSB pays the rest to the father or legal guardian" } },
        ],
      },
      benefits: {
        heading: { en: "What maternity leave pays" },
        lead: { en: "Your full salary for 14 weeks, with more time when a birth is difficult" },
        rows: [
          {
            id: "weeks",
            title: { en: "14 weeks on your full salary" },
            body: {
              en: "Your employer keeps paying your salary for all 14 weeks, then claims the last 8 weeks back from RSSB. RSSB’s part starts in your 7th week.",
              rw: "Umukoresha akomeza guhemba umukozi we mu gihe cyose cy’ikiruhuko cyo kubyara kingana n’ibyumweru 14, hanyuma agasaba kwishyurwa na RSSB ibyumweru umunani (8) bya nyuma by’icyo kiruhuko.",
            },
            diagram: {
              kind: "weeks",
              unit: { en: "Week" },
              total: 14,
              segments: [
                { to: 6, label: { en: "Weeks 1 to 6: your employer pays" }, accent: false },
                { to: 14, label: { en: "Weeks 7 to 14: RSSB pays your employer back" }, accent: true },
              ],
              stamp: maternityLaw,
            },
            link: { label: { en: "Claim maternity leave" }, path: "/services/employers/claim-maternity-leave" },
            points: [
              {
                title: { en: "How much" },
                body: { en: "Your average monthly salary before the leave ends, divided by 30, for each day RSSB covers, up to your declared salary" },
              },
              { title: { en: "Paid within 30 days" }, body: { en: "RSSB pays your employer within 30 days of a complete claim" } },
            ],
          },
          {
            id: "difficult",
            title: { en: "When a birth is difficult" },
            body: { en: "The law gives more time, or pay, when a birth does not go as planned" },
            // The ultrasound photo went on 9 Dec 2026: the story draws these cases as branches of the weeks.
            points: [
              { title: { en: "Complications" }, body: { en: "One more month, on full pay" } },
              { title: { en: "A premature baby" }, body: { en: "Extra leave while your baby is cared for, partly paid back, then your full 14 weeks" } },
              { title: { en: "Stillbirth from week 20" }, body: { en: "8 weeks’ salary, 2 of them paid back by RSSB" } },
            ],
          },
        ],
      },
      contributions: {
        heading: { en: "What you and your employer pay" },
        tables: [
          {
            id: "maternity-rates",
            caption: { en: "Maternity leave contribution" },
            columns: [
              { id: "who", label: { en: "Who pays" } },
              { id: "rate", label: { en: "Rate of gross salary" }, align: "end" },
            ],
            rows: [
              { id: "employee", cells: { who: { en: "You" }, rate: { en: "0.3%" } } },
              { id: "employer", cells: { who: { en: "Your employer" }, rate: { en: "0.3%" } } },
              { id: "total", cells: { who: { en: "Total" }, rate: { en: "0.6%" } } },
            ],
            stamp: {
              asAt: "Since 2016",
              source: { en: "Law 003/2016" },
              sourceLong: { en: "Law n° 003/2016 of 30/03/2016; whether the rate is still current is being confirmed" },
              check: true,
              ref: "Q-52",
            },
          },
        ],
      },
      howTo: {
        visual: { portalId: "ishema", screenSrc: "/screens/ishema-dashboard.webp" },
        heading: { en: "How your employer claims" },
        lead: { en: "Online in Ishema since 10 January 2025: no paper, no trip to a branch" },
        steps: [
          { id: "start", title: { en: "Start a claim in Ishema" }, body: { en: "With the employee’s details and the dates of her leave" } },
          {
            id: "upload",
            title: { en: "Upload the documents" },
            // The documents are listed once, in the checklist card under the steps (review, 9 Dec 2026).
            body: { en: "Upload the documents listed below." },
          },
          {
            id: "track",
            title: { en: "Track it, get paid" },
            body: { en: "Follow the claim by email and SMS. RSSB pays within 30 days of a complete claim." },
            link: { label: { en: "Claim maternity leave" }, path: "/services/employers/claim-maternity-leave" },
          },
        ],
      },
      documents: {
        heading: { en: "Laws behind maternity leave" },
        items: [
          {
            id: "law-049-2024",
            title: { en: "Law n° 049/2024 amending the maternity leave benefits law" },
            kind: { en: "Law" },
            issuer: { en: "Official Gazette, Special of 11/06/2024" },
            date: "4 Jun 2024",
            status: { en: "In force" },
          },
          { id: "law-003-2016", title: { en: "Law n° 003/2016 establishing maternity leave benefits" }, kind: { en: "Law" }, date: "30 Mar 2016", status: { en: "Amended" } },
        ],
        link: { label: { en: "All laws and publications" }, path: "/publications/laws" },
      },
      faq: {
        heading: { en: "Questions about maternity leave" },
        items: [
          { id: "eligible", question: { en: "Am I eligible?" }, answer: { en: "Yes, if you are an employee and your employer declares and pays the maternity contribution to RSSB." } },
          { id: "how-much", question: { en: "How much will I get?" }, answer: { en: "Your full salary for 14 weeks. Your employer pays you throughout, and RSSB pays the employer back for the last 8 weeks, up to your declared salary." } },
          { id: "documents", question: { en: "Which documents are needed?" }, answer: { en: "Your payslip, your child’s birth certificate, a leave or consent form signed by you and your employer, and a medical certificate if needed." } },
          { id: "track", question: { en: "How can the claim be tracked?" }, answer: { en: "Your employer files it in Ishema and gets updates by email and SMS." } },
          { id: "when", question: { en: "How long until payment?" }, answer: { en: "Within 30 days of a complete claim. It used to take up to 63 days." } },
          { id: "fewer-weeks", question: { en: "Can my employer give me fewer weeks?" }, answer: { en: "No. The law gives you 14 weeks, and RSSB warns employers against paying for fewer." } },
        ],
      },
      related: { heading: { en: "Other schemes that may cover you" } },
      /*
       * Maternity leave told as a story (9 Dec 2026, spec-scheme-stories.md, batch 2): 14 weeks, week by
       * week. Copy checked against maternity-leave.md. The steps and their screen, the contribution table,
       * the answers and the laws above are reused as they are; the figures (MAT-01, MAT-02, F-15) stamp
       * the paid-within-30-days band. The pre-digital "10 papers" is not used: its year is unconfirmed.
       */
      story: {
        kind: "maternity",
        weeks: {
          // "Week by week", not "14 weeks on full salary": the hero's H1 already says it (review, 9 Dec 2026).
          heading: { en: "Week by week" },
          lead: { en: "Your employer keeps paying your salary the whole time. RSSB then pays your employer back for the last 8 weeks." },
          stamp: { ...maternityLaw, source: { en: "Law 049/2024, Art. 11–12" }, sourceLong: { en: "Law n° 049/2024 of 04/06/2024, Art. 11–12" } },
          total: 14,
          runs: [
            { to: 6, label: { en: "Your employer pays" }, rssb: false },
            { to: 14, label: { en: "RSSB pays your employer back" }, rssb: true },
          ],
          line: { en: "Full salary, every week" },
          marker: { en: "From week 7" },
          trackLabel: { en: "Weeks 1 to 6: your employer pays. Weeks 7 to 14: RSSB pays your employer back." },
          // maternity-leave.md › What you get (rssb.rw; Law 049/2024, Art. 12).
          branches: {
            heading: { en: "When a birth is difficult" },
            items: [
              { id: "complications", title: { en: "Delivery complications" }, body: { en: "one extra fully paid month." } },
              { id: "premature", title: { en: "Premature birth" }, body: { en: "extra leave while the baby is cared for, partly reimbursed, then the full 14 weeks." } },
              { id: "stillbirth", title: { en: "Stillbirth from week 20" }, body: { en: "8 weeks’ salary, 2 of them reimbursed by RSSB." } },
              { id: "mother", title: { en: "If the mother dies during leave" }, body: { en: "RSSB pays the rest to the father or legal guardian." } },
            ],
            stamp: { ...maternityLaw, source: { en: "Law 049/2024, Art. 12; rssb.rw" }, sourceLong: { en: "Law n° 049/2024 of 04/06/2024, Art. 12; rssb.rw, Maternity leave scheme" } },
          },
        },
        // maternity-leave.md › What you get: the amount (Law 049/2024, Art. 11).
        amount: {
          heading: { en: "How the amount is worked out" },
          parts: [
            { id: "salary", kind: "term", text: { en: "Average monthly salary" }, caption: { en: "of the months before the leave ends" } },
            { id: "divide", kind: "op", text: "÷" },
            { id: "thirty", kind: "op", text: "30" },
            { id: "times", kind: "op", text: "×" },
            { id: "days", kind: "term", text: { en: "reimbursable days" }, caption: { en: "for each day RSSB covers" } },
          ],
          said: { en: "Your average monthly salary before the leave ends, divided by 30, for each day RSSB covers, up to your declared salary" },
          note: {
            text: { en: "Capped at the declared salary." },
            stamp: { ...maternityLaw, source: { en: "Law 049/2024, Art. 11" }, sourceLong: { en: "Law n° 049/2024 of 04/06/2024, Art. 11" } },
          },
        },
        // maternity-leave.md › What you get (30 days: rssb.rw; up to 63 days: press) and › Before and after
        // going digital (+47%: press, FY2024/25); › Who it's for (838,000+: press, FY2024/25).
        paid: {
          heading: { en: "Paid within 30 days" },
          from: { value: "63", days: 63 },
          to: { value: "30 days", days: 30 },
          lines: [
            { text: { en: "A complete claim is paid within 30 days. It used to take up to 63." }, figureId: "MAT-01" },
            { text: { en: "Maternity payouts rose 47% in FY2024/25 with digital claims." }, figureId: "MAT-02" },
          ],
          members: { figureId: "F-15", label: { en: "members covered" } },
        },
        // maternity-leave.md › How employers claim (Ishema, since 10 Jan 2025).
        uploads: {
          heading: { en: "Upload the documents" },
          items: [
            { id: "payslip", label: { en: "The payslip" } },
            { id: "birth-certificate", label: { en: "The child’s birth certificate" } },
            { id: "form", label: { en: "A leave or consent form signed by employer and employee" } },
            { id: "medical", label: { en: "A medical certificate if needed" } },
          ],
          stamp: { asAt: "Since 10 Jan 2025", source: { en: "Ishema" }, check: false },
        },
        costs: { heading: { en: "What it costs" } },
      },
    },
  },

  /* ================================ Occupational hazards ================================ */
  {
    id: "occupational-hazards",
    slug: "occupational-hazards",
    name: { en: "Occupational hazards", rw: "Ibyago bikomoka ku kazi" },
    group: "family-and-work",
    summary: { en: "If you are hurt at work, or your job makes you ill, RSSB pays for your treatment and replaces your income." },
    outcome: { en: "Treatment and income if you are hurt at work" },
    covers: { en: "Every employee of an employer registered with RSSB" },
    contribution: {
      text: { en: "2% of salary, paid by your employer only" },
      asAt: "Dec 2026",
      source: { en: "rssb.rw" },
      sourceLong: { en: "rssb.rw publications, Nov 2026 notice; the salary base is being confirmed" },
      check: true,
      ref: "Q-36",
    },
    pictogram: "occupational-hazards",
    // The rate's own stamp (rssb.rw), which keeps the open question on the salary base (Q-36).
    headline: {
      value: { en: "2%" },
      label: { en: "of salary, paid by your employer only" },
      stamp: { asAt: "Dec 2026", source: { en: "rssb.rw" }, sourceLong: { en: "rssb.rw publications, Nov 2026 notice; the salary base is being confirmed" }, check: true, ref: "Q-36" },
    },
    figureIds: ["F-14"],
    check: false,
    page: {
      meta: {
        title: { en: "Occupational hazards" },
        description: { en: "If you are hurt at work, on the way to work or made ill by your job, RSSB pays for your treatment and replaces your income. Your employer pays; nothing comes from your salary." },
      },
      hero: {
        title: { en: "Treatment and income if you are hurt at work", rw: "Kurinda ubuzima n’umutekano ku kazi" },
        lead: {
          en: "If you are hurt at work, on the way to or from work, or on a work trip, or your job makes you ill, RSSB pays for your care and replaces your income. Your employer pays for this cover; nothing comes from your salary.",
        },
        image: photo("/images/people/builders-brick-wall.webp", 1920, 1280, "Two men building a brick wall for a community centre", "Photo: Masako Kato, CC BY-SA 4.0"),
        actions: [
          { label: { en: "Declare a work accident" }, path: "/services/individuals/declare-a-work-accident" },
          { label: { en: "How to claim" }, path: "/schemes/occupational-hazards#how-to" },
        ],
      },
      notice: {
        date: "Nov 2026",
        kind: { en: "New" },
        text: { en: "Employers now declare and pay work-injury cover separately from pension, each with its own payment number" },
        link: { label: { en: "See what employers pay" }, path: "/schemes/occupational-hazards#contributions" },
      },
      // The story keeps the reserves (OH-01) and draws the 75% on its scale; the two number-card photos
      // (the young men carrying bricks, the tea worker) went on 9 Dec 2026.
      numbers: { heading: { en: "Work-injury cover by the numbers" }, figureIds: ["F-14", "OH-02", "OH-01"] },
      audience: {
        heading: { en: "Who is covered, and for what" },
        lead: { en: "Every employee whose employer is registered with RSSB" },
        items: [
          { id: "at-work", title: { en: "Hurt while working" }, body: { en: "An accident while you are doing your job" } },
          { id: "commute", title: { en: "On the way to or from work" }, body: { en: "An accident on your way to work, on your way home, or on a work trip you were sent on" } },
          { id: "illness", title: { en: "Made ill by your work" }, body: { en: "A disease caused by your work or your workplace" } },
        ],
      },
      benefits: {
        heading: { en: "What work-injury cover pays" },
        lead: { en: "Your care, your income while you recover, and a pension if you can’t work again" },
        rows: [
          {
            id: "recover",
            title: { en: "Care and income while you recover" },
            body: { en: "RSSB pays for the treatment of your injury or illness, and pays you 75% of your usual daily earnings until you recover" },
            // The benefit photos (the site workers in helmets, the nurse) went on 9 Dec 2026: the story draws the benefits as a scale.
            points: [
              { title: { en: "Medical care" }, body: { en: "Treatment for the injury or illness" } },
              { title: { en: "75% of your earnings" }, body: { en: "Your average daily earnings over the last 3 months, for up to 180 days" } },
            ],
          },
          {
            id: "permanent",
            title: { en: "If you can’t work as before" },
            body: { en: "When a doctor certifies a lasting injury, RSSB pays according to how much it affects your ability to work" },
            points: [
              { title: { en: "Fully unable to work" }, body: { en: "A pension of 85% of your average monthly earnings over the last 3 months" } },
              { title: { en: "Partly unable, 15% or more" }, body: { en: "A pension in proportion to your degree of incapacity" } },
              { title: { en: "Partly unable, under 15%" }, body: { en: "One payment equal to 3 years of that pension" } },
            ],
          },
        ],
        table: {
          id: "oh-survivors",
          heading: { en: "If a worker dies" },
          lead: { en: "Their family receives a share of the pension" },
          caption: { en: "Survivors’ shares of the work-injury pension" },
          columns: [
            { id: "who", label: { en: "Who" } },
            { id: "share", label: { en: "Share" }, align: "end" },
          ],
          rows: [
            { id: "spouse", cells: { who: { en: "Widow or widower" }, share: { en: "30%" } } },
            { id: "child-one", cells: { who: { en: "Each child, when one parent is living" }, share: { en: "15%" } } },
            { id: "child-both", cells: { who: { en: "Each child, when both parents have died" }, share: { en: "20%" } } },
            { id: "parent", cells: { who: { en: "Each dependent parent" }, share: { en: "10%" } } },
          ],
          stamp: rssbSite(),
        },
      },
      contributions: {
        heading: { en: "Your employer pays for this cover" },
        lead: { en: "Nothing is taken from your salary" },
        tables: [
          {
            id: "oh-rates",
            caption: { en: "Occupational hazards contribution" },
            columns: [
              { id: "who", label: { en: "Who pays" } },
              { id: "rate", label: { en: "Rate of salary" }, align: "end" },
            ],
            rows: [
              { id: "employer", cells: { who: { en: "Your employer" }, rate: { en: "2%" } } },
              { id: "employee", cells: { who: { en: "You" }, rate: { en: "0%" } } },
            ],
            stamp: {
              asAt: "Dec 2026",
              source: { en: "rssb.rw" },
              sourceLong: { en: "rssb.rw publications; unchanged since at least 2015; whether the base is gross or basic salary is being confirmed" },
              check: true,
              ref: "Q-36",
            },
            note: { en: "From the November 2026 declaration, employers declare and pay it separately from pension, with its own payment number and receipt" },
          },
        ],
      },
      howTo: {
        heading: { en: "How to claim after an accident" },
        lead: { en: "You, your employer or your next of kin can declare. Everything is online: no branch visit needed." },
        steps: [
          {
            id: "declare",
            title: { en: "Report and declare it" },
            body: { en: "Employees declare in Imisanzu; employers declare in Ishema" },
            link: { label: { en: "Declare a work accident" }, path: "/services/individuals/declare-a-work-accident" },
          },
          { id: "medical", title: { en: "Get a medical report" }, body: { en: "From the doctor who treats you, who can send it digitally" } },
          {
            id: "employer",
            title: { en: "Add your employer’s acknowledgement" },
            body: { en: "Your employer confirms the accident. Employers can declare it themselves in Ishema." },
            link: { label: { en: "For employers: declare an accident" }, path: "/services/employers/declare-a-work-accident" },
          },
          { id: "details", title: { en: "Add next of kin and bills" }, body: { en: "Your next of kin’s details, and any medical bills you have already paid" } },
        ],
      },
      documents: {
        heading: { en: "Laws behind work-injury cover" },
        items: [
          {
            id: "decree-1974",
            title: { en: "Decree-law on the organisation of social security, amended by Law n° 06/2003" },
            kind: { en: "Decree-law" },
            date: "22 Aug 1974",
            check: true,
            ref: "Q-56",
          },
          {
            id: "ohs-order",
            title: { en: "Ministerial order on health and safety at work" },
            kind: { en: "Ministerial order" },
            issuer: { en: "Official Gazette n° 05 of 02/02/2015" },
            date: "Feb 2015",
            check: true,
          },
          {
            id: "committees",
            title: { en: "Ministerial order on workplace health and safety committees" },
            kind: { en: "Ministerial order" },
            date: "25 May 2012",
            check: true,
          },
        ],
        link: { label: { en: "All laws and publications" }, path: "/publications/laws" },
      },
      faq: {
        heading: { en: "Questions about work-injury cover" },
        items: [
          { id: "what", question: { en: "What counts as a work accident?" }, answer: { en: "An accident while you do your job, on your way to or from work, or on a work trip you were sent on. An illness caused by your work or workplace counts too." } },
          { id: "cost", question: { en: "Do I pay for this cover?" }, answer: { en: "No. Your employer pays 2% of your salary. Nothing is taken from your pay." } },
          { id: "who-declares", question: { en: "Who can declare an accident?" }, answer: { en: "You, your employer or your next of kin. Employees declare in Imisanzu, employers in Ishema." } },
          { id: "branch", question: { en: "Do I need to visit a branch?" }, answer: { en: "No. Declaring and claiming are online, in Imisanzu or Ishema." }, check: true, ref: "Q-55" },
          { id: "report", question: { en: "Do I need a medical report?" }, answer: { en: "Yes. The doctor who treats you writes it and can send it to RSSB digitally." } },
          { id: "life-certificate", question: { en: "I receive a work-injury pension. What do I send each year?" }, answer: { en: "A life certificate every year, as pensioners do." } },
        ],
      },
      related: { heading: { en: "Other schemes that may cover you" } },
      /*
       * Occupational hazards told as a story (9 Dec 2026, spec-scheme-stories.md, batch 2): the day an
       * accident happens, and after. Copy checked against occupational-hazards.md. The survivors' table,
       * the contribution table, the answers and the laws above are reused as they are; the reserves
       * (OH-01) are the one figure kept from the numbers band.
       */
      story: {
        kind: "hazards",
        // occupational-hazards.md › What's covered (rssb.rw; Imisanzu).
        covered: {
          heading: { en: "Covered on the job, on the way, and on the road" },
          lead: { en: "Every employee whose employer is registered with RSSB" },
          pictogram: "occupational-hazards",
          items: [
            { id: "job", title: { en: "While doing your job" } },
            { id: "commute", title: { en: "On the way to or from work" } },
            { id: "trip", title: { en: "On an authorised work trip" } },
            { id: "illness", title: { en: "An illness your work causes" } },
          ],
        },
        // occupational-hazards.md › How to claim (rssb.rw). Declaring online with no branch visit rests on
        // Q-55 (rssb.rw still marks online claims "Coming soon", C-24).
        incident: {
          heading: { en: "If it happens" },
          steps: [
            { id: "report", title: { en: "Report the incident." } },
            {
              id: "declare",
              title: { en: "Declare it." },
              note: { en: "You, your employer or your next of kin can declare. Employees declare in Imisanzu; employers declare in Ishema. No branch visit is needed." },
              check: true,
              ref: "Q-55",
            },
            { id: "medical", title: { en: "Get a medical report from the treating doctor, who can submit it digitally." } },
            { id: "employer", title: { en: "Get the employer’s acknowledgement." } },
            { id: "kin", title: { en: "Add next-of-kin details." } },
            { id: "bills", title: { en: "Add medical bills if you’ve already paid them." } },
          ],
          stamp: rssbSite(),
          // No quiet action here: "Declare a work accident" (the hero's) goes to a service page not built yet.
          // Young men carrying bricks (CREDITS.md), cropped on the first two. It replaced the road-repair
          // photo, which shows a car repair (review, 9 Dec 2026); RSSB's site-workers photo (960 × 768) was
          // tried first and is visibly soft at 2x in this 4:5 frame.
          image: photo("/images/people/builders-carrying-bricks.webp", 1920, 1280, "Young men carrying bricks on a building site", "Photo: Masako Kato, CC BY-SA 4.0"),
          imagePosition: "30% 50%",
        },
        // occupational-hazards.md › What you get (rssb.rw).
        scale: {
          heading: { en: "What you get" },
          lead: { en: "Your care, your income while you recover, and a pension if you can’t work again" },
          from: { en: "You recover" },
          to: { en: "You can’t work again" },
          stops: [
            { id: "recover", value: { en: "75%" }, text: { en: "of your average daily earnings over the last 3 months, while you recover, for up to 180 days" } },
            { id: "lump-sum", value: { en: "Under 15%" }, qualifier: { en: "permanent incapacity" }, text: { en: "a lump sum equal to 3 years of that pension" } },
            { id: "pension", value: { en: "15% or more" }, qualifier: { en: "permanent incapacity" }, text: { en: "a pension in proportion to your incapacity" } },
            { id: "full", value: { en: "85%" }, text: { en: "of your average monthly earnings over the last 3 months, if you can never work again" } },
          ],
          care: { en: "Medical care for the injury or illness, throughout." },
          stamp: rssbSite(),
        },
        // occupational-hazards.md › What you get › Survivors, in the library's words (the shares are the
        // survivors' table's); the life certificate: press releases, 2018–2025.
        family: {
          heading: { en: "If the worst happens, your family" },
          pictogram: "family",
          tableId: "oh-survivors",
          shares: [
            { rowId: "spouse", text: { en: "to the widow or widower" } },
            { rowId: "child-one", text: { en: "for each child if one parent survives" } },
            { rowId: "child-both", text: { en: "for each child if both parents have died" } },
            { rowId: "parent", text: { en: "for each dependent parent" } },
          ],
          note: { text: { en: "Annuitants send a life certificate every year." } },
        },
        // occupational-hazards.md › Contribution: 2% of gross salary, employer only (rssb.rw); the base,
        // gross or basic, is Q-36. Declared and paid separately from the November 2026 declaration (Ishema).
        employer: {
          heading: { en: "Your employer pays for it" },
          value: { en: "2%" },
          label: { text: { en: "of gross salary, paid by your employer only. Nothing is taken from your salary." }, check: true, ref: "Q-36" },
          line: {
            text: { en: "From the November 2026 declaration, it is declared and paid separately from the pension." },
            stamp: { asAt: "Nov 2026", source: { en: "Ishema" }, check: false },
          },
        },
        reserves: { figureId: "OH-01" },
      },
    },
  },
];

/* ---------- The schemes overview (T16) ---------- */

export const schemesOverview: SchemesOverview = {
  meta: {
    title: { en: "Schemes" },
    description: { en: "RSSB’s six schemes: pension, EjoHeza savings, RAMA and Mutuelle de Santé health insurance, maternity leave and work-injury cover. Who each covers, who pays and what you get." },
  },
  hero: {
    title: { en: "Six schemes for every stage of life" },
    lead: { en: "A pension and long-term savings, two health insurances, paid maternity leave and cover if you are hurt at work. Find the ones that cover you, what they pay and what they cost." },
  },
  latest: {
    date: "1 Jan 2027",
    kind: { en: "Coming up" },
    text: { en: "The pension contribution rises from 12% to 14%, shared 7% and 7%" },
    link: { label: { en: "See the rates" }, path: "/schemes/pension#contributions" },
  },
  cards: {
    coversLabel: { en: "Who it covers" },
    getLabel: { en: "What you get" },
    payLabel: { en: "What it costs" },
    linkLabel: { en: "About" },
  },
  journey: {
    heading: { en: "Where the schemes meet your life" },
    lead: { en: "Six moments, and the schemes that help in each" },
  },
  bento: {
    heading: { en: "The six schemes" },
    lead: { en: "What each one gives you, at a glance" },
    schemeIds: ["pension", "medical", "mutuelle", "maternity-leave", "occupational-hazards", "ejoheza"],
  },
  compare: {
    heading: { en: "The six schemes side by side" },
    lead: { en: "Who each scheme covers, who pays, and where to start" },
    table: {
      id: "compare",
      caption: { en: "RSSB schemes compared: who is covered, who pays, the rate, the main benefit and where to apply" },
      columns: [
        { id: "scheme", label: { en: "Scheme" } },
        { id: "who", label: { en: "Who is covered" } },
        { id: "pays", label: { en: "Who pays" } },
        { id: "rate", label: { en: "Rate" } },
        { id: "benefit", label: { en: "Main benefit" } },
        { id: "where", label: { en: "Where to apply" } },
      ],
      rows: [
        {
          id: "pension",
          cells: {
            scheme: { en: "Pension" },
            who: { en: "Salaried workers" },
            pays: { en: "You and your employer" },
            rate: { en: "12% of gross salary; 14% from 2027" },
            benefit: { en: "A monthly pension from 60" },
            where: { en: "Imisanzu or a branch" },
          },
        },
        {
          id: "ejoheza",
          cells: {
            scheme: { en: "EjoHeza" },
            who: { en: "Anyone, about 18 to 55" },
            pays: { en: "You" },
            rate: { en: "Any amount" },
            benefit: { en: "A pension or lump sum from 55" },
            where: { en: "*506# or ejoheza.rssb.rw" },
          },
        },
        {
          id: "medical",
          cells: {
            scheme: { en: "Medical (RAMA)" },
            who: { en: "Employees and their families" },
            pays: { en: "You and your employer" },
            rate: { en: "15% of basic salary" },
            benefit: { en: "85% of your care paid" },
            where: { en: "Your employer enrols you" },
          },
        },
        {
          id: "mutuelle",
          cells: {
            scheme: { en: "Mutuelle de Santé" },
            who: { en: "Households without other cover" },
            pays: { en: "Your household; the government for the poorest" },
            rate: { en: "Rwf 4,000 to 20,000 a person a year" },
            benefit: { en: "Care from Rwf 200 a visit" },
            where: { en: "Irembo, *909# or mobile money" },
          },
          check: true,
          ref: "Q-45",
        },
        {
          id: "maternity-leave",
          cells: {
            scheme: { en: "Maternity leave" },
            who: { en: "Women employees" },
            pays: { en: "You and your employer" },
            rate: { en: "0.6% of gross salary" },
            benefit: { en: "14 weeks on full salary" },
            where: { en: "Your employer claims in Ishema" },
          },
          check: true,
          ref: "Q-52",
        },
        {
          id: "occupational-hazards",
          cells: {
            scheme: { en: "Occupational hazards" },
            who: { en: "Every employee" },
            pays: { en: "Your employer only" },
            rate: { en: "2% of salary" },
            benefit: { en: "Care and income if hurt at work" },
            where: { en: "Imisanzu or Ishema" },
          },
          check: true,
          ref: "Q-36",
        },
      ],
      stamp: {
        asAt: "Rates in force, Dec 2026",
        source: { en: "RSSB fact sheet" },
        sourceLong: { en: "Presidential Order 086/01; Law 24/2001; Law 003/2016; PM Order of 16 Feb 2026; rssb.rw" },
        check: true,
      },
      layout: "text",
    },
  },
  guide: {
    heading: { en: "Not sure which applies to you?" },
    lead: { en: "Start from who you are, or from what is happening in your life" },
    audiences: [
      { id: "individuals", title: { en: "For individuals" }, body: { en: "Workers, savers, pensioners and families" }, link: { label: { en: "Your schemes and tasks" }, path: "/individuals" } },
      { id: "employers", title: { en: "For employers" }, body: { en: "Register, declare and pay for your staff" }, link: { label: { en: "What employers do" }, path: "/employers" } },
      { id: "health-facilities", title: { en: "For health facilities" }, body: { en: "Treat RAMA and Mutuelle members" }, link: { label: { en: "What facilities do" }, path: "/health-facilities" } },
    ],
    momentsLabel: { en: "Or start from a moment in life" },
    moments: [
      { label: { en: "Starting work" }, path: "/life/starting-work" },
      { label: { en: "Having a baby" }, path: "/life/having-a-baby" },
      { label: { en: "Hurt at work" }, path: "/life/hurt-at-work" },
      { label: { en: "Saving on your own" }, path: "/life/saving-on-your-own" },
      { label: { en: "Retiring" }, path: "/life/retiring" },
      { label: { en: "Losing a loved one" }, path: "/life/losing-a-loved-one" },
    ],
  },
};

export const schemePageUi: SchemePageUi = {
  breadcrumbHome: { en: "Home" },
  breadcrumbSchemes: { en: "Schemes", rw: "Gahunda z’ubwiteganyirize" },
  stepLabel: { en: "Step" },
  noticeLabel: { en: "Latest change" },
};
