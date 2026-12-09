import type { ImageRef, LifeMoment } from "@/content/types";

/*
 * Six stages of life (services/individuals.md › Life moments) and their pages (T5, SITEMAP T6). Each
 * page says what RSSB does for you at that moment, what to do in order, and two or three facts people
 * miss, all from rssb-web-research/content/topics (each page lists its sources). Steps link to the
 * service pages; a step whose page is not built yet keeps its link, marked aria-disabled
 * (docs/UNBUILT.md). Photos: docs/ASSETS.md › Life moments; credits in public/images/CREDITS.md.
 *
 * Kinyarwanda: none of these pages has RSSB’s own Kinyarwanda text yet, so they fall back to English
 * (TRANSLATION.md), except the step name RSSB publishes on rssb.rw/rw.
 */

/** A photo; RSSB's own photos (from rssb.rw) carry no credit line (public/images/CREDITS.md). */
const photo = (src: string, width: number, height: number, alt: string, credit?: string): ImageRef => ({
  src,
  width,
  height,
  alt: { en: alt },
  ...(credit ? { credit: { en: credit } } : {}),
});

export const lifeMoments: LifeMoment[] = [
  {
    id: "starting-work",
    slug: "starting-work",
    icon: "briefcase",
    title: { en: "Starting work" },
    schemes: [{ en: "Pension" }, { en: "Medical scheme (RAMA)" }, { en: "Occupational hazards" }],
    nextStep: { label: { en: "Get an RSSB number" }, path: "/services/individuals/get-rssb-number" },
    check: false,
    page: {
      meta: {
        title: { en: "Starting work" },
        description: { en: "What RSSB does for you from your first job: your RSSB number, your pension, medical cover and work-injury cover, and what to check." },
      },
      hero: {
        title: { en: "Your first job starts your pension" },
        lead: { en: "From your first payslip, you and your employer save for your pension together, and your employer covers you if you are hurt at work." },
        image: photo("/images/people/builders-carrying-bricks.webp", 1920, 1280, "Young men carrying bricks on a building site", "Photo: Masako Kato, CC BY-SA 4.0"),
      },
      // plan-A.md › Starting work (9 Dec 2026).
      story: {
        kind: "starting-work",
        // schemes/pension.md › Summary; Contribution rates (in force); schemes/occupational-hazards.md ›
        // What’s covered; Contribution (Q-36); schemes/medical-rama.md › Who it’s for; Contribution.
        gives: {
          heading: { en: "What a job gives you" },
          items: [
            {
              id: "pension",
              title: { en: "A pension" },
              body: {
                en: "You pay 6% of your gross salary and your employer pays the same, 7% each from 2027. After 15 years of contributions, it becomes a monthly pension for life from 60.",
              },
              stamp: { asAt: "1 Jan 2025", source: { en: "Presidential Order 086/01" }, check: false },
              link: { label: { en: "About the pension" }, path: "/schemes/pension" },
            },
            {
              id: "oh",
              title: { en: "Work-injury cover" },
              body: {
                en: "If you are hurt at work, on the way there or back, or on a work trip, RSSB pays for your care and replaces your income. Your employer pays all of it: 2% of your salary.",
              },
              stamp: { asAt: "Nov 2026", source: { en: "RSSB notice" }, check: true, ref: "Q-36" },
              link: { label: { en: "About work-injury cover" }, path: "/schemes/occupational-hazards" },
            },
            {
              id: "rama",
              title: { en: "Medical cover (RAMA)" },
              body: {
                en: "If you work in the public sector, or your employer enrols its staff, you, your spouse and your children are covered. RSSB pays 85% of a covered bill.",
              },
              stamp: { asAt: "2001", source: { en: "Law 24/2001" }, check: false },
              link: { label: { en: "About RAMA" }, path: "/schemes/medical" },
            },
          ],
        },
        // services/individuals.md › Tasks; digital/ishema.md; schemes/pension.md › Rules members often
        // ask about; digital/imisanzu.md › The problem it solved; schemes/occupational-hazards.md › How to claim.
        lanes: {
          heading: { en: "You and your employer, from day one" },
          employer: { en: "Your employer" },
          you: { en: "You" },
          rows: [
            {
              id: "first-days",
              label: { en: "Your first days" },
              first: "employer",
              employer: { en: "Creates your RSSB number in Ishema, from your national ID." },
              you: { en: "Keep it: it’s yours for life, at every job." },
            },
            {
              id: "every-month",
              label: { en: "Every month" },
              first: "employer",
              employer: { en: "Declares your salary and pays its share and yours." },
              you: { en: "Check in Imisanzu that each payment arrived, employer by employer." },
            },
            {
              id: "missed",
              label: { en: "If a payment is missed" },
              first: "you",
              employer: { en: "RSSB can fine an employer that doesn’t pay." },
              you: { en: "Imisanzu alerts you, so you don’t find out at retirement." },
            },
            {
              id: "hurt",
              label: { en: "If you’re hurt" },
              first: "employer",
              employer: { en: "Can declare it in Ishema." },
              you: { en: "Declare it in Imisanzu, or your next of kin can." },
              youLink: { label: { en: "Hurt at work" }, path: "/life/hurt-at-work" },
            },
          ],
          action: { label: { en: "Check my contributions", rw: "Reba imisanzu yawe" }, path: "/services/individuals/check-contributions" },
        },
        // schemes/pension.md › Contribution rates (base); Voluntary pension.
        goodToKnow: {
          heading: { en: "Good to know" },
          items: [
            { id: "base", title: { en: "Your transport allowance counts" }, body: { en: "Your pension is worked out on your total gross salary, transport included." } },
            {
              id: "later",
              title: { en: "Working on your own later? You can keep paying in" },
              body: { en: "If you leave salaried work at 55 or under, you can join the voluntary pension." },
              link: { label: { en: "Saving on your own" }, path: "/life/saving-on-your-own" },
            },
          ],
        },
      },
      sources: [
        "services/individuals.md › Tasks; Life moments",
        "schemes/pension.md › Summary; Contribution rates (in force); What you get; Voluntary pension; Rules members often ask about",
        "schemes/medical-rama.md › Who it’s for; Contribution and co-payment",
        "schemes/occupational-hazards.md › Summary; Contribution; What’s covered; How to claim",
        "digital/ishema.md › Features",
        "digital/imisanzu.md › The problem it solved",
      ],
    },
  },
  {
    id: "having-a-baby",
    slug: "having-a-baby",
    icon: "heart",
    title: { en: "Having a baby" },
    schemes: [{ en: "Maternity leave" }, { en: "Mutuelle de Santé or RAMA for the newborn" }],
    nextStep: { label: { en: "See what maternity leave pays" }, path: "/schemes/maternity-leave" },
    check: false,
    page: {
      meta: {
        title: { en: "Having a baby" },
        description: { en: "What RSSB does when you have a baby: 14 weeks of maternity leave on full salary, and health cover for your newborn with Mutuelle de Santé or RAMA." },
      },
      hero: {
        title: { en: "A new baby, and your salary stays" },
        lead: { en: "If you are employed, you get 14 weeks of leave on full salary, and your employer keeps your job and pays you throughout. Your newborn can be covered too." },
        // RSSB's own photo from its maternity page (9 Dec 2026): the maternity scheme keeps the friends photo.
        image: photo("/images/people/rssb-maternity-ultrasound.webp", 960, 768, "A doctor giving a smiling pregnant woman an ultrasound scan"),
      },
      // plan-A.md › Having a baby (9 Dec 2026).
      story: {
        kind: "having-a-baby",
        // schemes/maternity-leave.md › What you get.
        outcomes: {
          heading: { en: "What you get" },
          lead: { en: "RSSB warns employers against paying for fewer weeks than the law requires." },
          items: [
            { id: "weeks", key: { en: "14 weeks" }, rest: { en: "of leave on full salary" }, stamp: { asAt: "Jun 2024", source: { en: "Law 049/2024" }, check: false } },
            { id: "complications", key: { en: "One extra month," }, rest: { en: "fully paid, after a difficult delivery" } },
            { id: "premature", key: { en: "More leave" }, rest: { en: "for a premature baby, then the full 14 weeks" } },
          ],
        },
        // schemes/maternity-leave.md › Summary; What you get; How employers claim.
        loop: {
          heading: { en: "Your salary keeps coming" },
          lead: { en: "Having a baby doesn’t cost you your income or your job." },
          you: { en: "You" },
          employer: { en: "Your employer" },
          rssb: { en: "RSSB" },
          salary: { en: "Your employer pays your full salary, every month of your leave." },
          claim: { en: "Your employer claims it back from RSSB in Ishema." },
          repay: { en: "RSSB repays 8 of the 14 weeks, within 30 days of a complete claim." },
          repayStamp: { asAt: "Jun 2024", source: { en: "Law 049/2024" }, check: false },
          action: { label: { en: "How maternity leave works" }, path: "/schemes/maternity-leave" },
        },
        // schemes/maternity-leave.md › How employers claim (Ishema, since 10 Jan 2025).
        steps: {
          heading: { en: "What you and your employer do" },
          items: [
            { id: "form", title: { en: "Sign the leave form together" }, body: { en: "A leave or consent form signed by you both is part of your employer’s claim." } },
            { id: "birth", title: { en: "Get your child’s birth certificate" }, body: { en: "From Irembo. Your employer needs it to claim from RSSB." } },
            {
              id: "claim",
              title: { en: "Your employer claims in Ishema" },
              body: { en: "With your payslip, the birth certificate and the signed form. You keep your full salary." },
              link: { label: { en: "Claim maternity leave", rw: "Saba kwishyurwa ikiruhuko cyo kubyara" }, path: "/services/employers/claim-maternity-leave" },
            },
            {
              id: "cover",
              title: { en: "Make sure your baby is covered" },
              body: { en: "By RAMA as your child, or by your household’s Mutuelle de Santé." },
              link: { label: { en: "Your baby’s health cover" }, path: "#baby-cover" },
            },
          ],
        },
        // schemes/medical-rama.md › Who it’s for; Contribution and co-payment; schemes/cbhi-mutuelle.md ›
        // Who it’s for; What you get.
        cover: {
          heading: { en: "Your baby’s health cover" },
          items: [
            {
              id: "rama",
              title: { en: "If you’re a RAMA member" },
              body: { en: "Your children are covered as part of your family, and RSSB pays 85% of a covered bill." },
              stamp: { asAt: "2001", source: { en: "Law 24/2001" }, check: false },
              link: { label: { en: "About RAMA" }, path: "/schemes/medical" },
            },
            {
              id: "mutuelle",
              title: { en: "If not, Mutuelle de Santé" },
              body: { en: "Your household joins together, and cover starts when every member has paid. A visit to a public health centre costs Rwf 200." },
              stamp: { asAt: "2026", source: { en: "rssb.rw" }, check: false },
              link: { label: { en: "About Mutuelle de Santé" }, path: "/schemes/mutuelle" },
            },
          ],
          action: { label: { en: "Join and pay for Mutuelle" }, path: "/services/individuals/join-and-pay-mutuelle" },
        },
      },
      sources: [
        "services/individuals.md › Life moments",
        "schemes/maternity-leave.md › Summary; What you get; How employers claim (Ishema, since 10 Jan 2025)",
        "schemes/medical-rama.md › Who it’s for; Contribution and co-payment",
        "schemes/cbhi-mutuelle.md › Who it’s for; What you get",
        "digital/ussd.md › Codes and lines",
      ],
    },
  },
  {
    id: "hurt-at-work",
    slug: "hurt-at-work",
    icon: "health",
    title: { en: "Hurt at work" },
    schemes: [{ en: "Occupational hazards" }],
    nextStep: { label: { en: "Declare a work accident" }, path: "/services/individuals/declare-a-work-accident" },
    check: false,
    page: {
      meta: {
        title: { en: "Hurt at work" },
        description: { en: "If you are hurt at work, on the way there or back, or made ill by your job, RSSB pays for your treatment and replaces your income. How to declare it." },
      },
      hero: {
        title: { en: "Hurt at work: treatment, then your income" },
        lead: { en: "An injury at work, on the way there or back, or on a work trip, or an illness your job causes: RSSB pays for the care and replaces what you earn." },
        // RSSB's own photo from its occupational-hazards page (9 Dec 2026): care comes first. The brick
        // wall stays the hazards scheme's hero.
        image: photo("/images/people/rssb-nurse-thumbs-up.webp", 1920, 1280, "A nurse in scrubs giving a thumbs up in a clinic room"),
      },
      // plan-A.md › Hurt at work (9 Dec 2026).
      story: {
        kind: "hurt-at-work",
        // schemes/occupational-hazards.md › How to claim (who can declare; no branch visit, Q-55);
        // services/individuals.md › Tasks.
        fork: {
          heading: { en: "Someone can declare it for you" },
          question: { en: "Can you declare it yourself?" },
          yes: {
            label: { en: "Yes" },
            title: { en: "Declare it in Imisanzu" },
            link: { label: { en: "Declare a work accident" }, path: "/services/individuals/declare-a-work-accident" },
          },
          no: { label: { en: "Not right now" }, title: { en: "Your employer declares it in Ishema, or your next of kin can." } },
          note: { text: { en: "No branch visit is needed." }, check: true, ref: "Q-55" },
          action: { label: { en: "What the claim needs" }, path: "/schemes/occupational-hazards#how-to" },
        },
        // schemes/occupational-hazards.md › What you get; How to claim.
        care: {
          heading: { en: "Care first, then your income" },
          treatment: {
            id: "treatment",
            title: { en: "Your treatment" },
            body: { en: "Medical care for the injury or the illness. Bills you have already paid can be added to your claim." },
          },
          income: {
            id: "income",
            value: { en: "75%" },
            label: { en: "of your average daily earnings over the last 3 months, while you recover, for up to 180 days" },
            stamp: { asAt: "2026", source: { en: "rssb.rw" }, check: false },
          },
          action: { label: { en: "What you get" }, path: "/schemes/occupational-hazards#benefits" },
        },
        // schemes/occupational-hazards.md › What’s covered; Contribution (Q-36).
        goodToKnow: {
          heading: { en: "Good to know" },
          items: [
            { id: "commute", title: { en: "The journey counts" }, body: { en: "An accident on your way to or from work is covered, like one at work." } },
            { id: "free", title: { en: "Nothing comes from your salary" }, body: { en: "Your employer pays the whole 2% for this cover." }, check: true, ref: "Q-36" },
          ],
        },
      },
      sources: [
        "services/individuals.md › Life moments; Tasks",
        "schemes/occupational-hazards.md › Summary; Contribution; What’s covered; What you get; How to claim",
      ],
    },
  },
  {
    id: "saving-on-your-own",
    slug: "saving-on-your-own",
    icon: "wallet-money",
    title: { en: "Saving on your own" },
    schemes: [{ en: "EjoHeza" }, { en: "Voluntary pension" }],
    nextStep: { label: { en: "Open an EjoHeza account" }, path: "/services/individuals/save-with-ejoheza" },
    check: false,
    page: {
      meta: {
        title: { en: "Saving on your own" },
        description: { en: "No employer saving for you? Save any amount with EjoHeza on *506#, or join RSSB’s voluntary pension at 12% of a salary you choose." },
      },
      hero: {
        title: { en: "No employer? Save for later anyway" },
        lead: { en: "Farmers, traders, moto drivers and anyone self-employed can save any amount by phone, or pay into a pension on a salary they choose." },
        // 9 Dec 2026: self-employed work; the moto taxi stays the EjoHeza page's "Moto drivers" card. The
        // photo is held at its foot (the hands and the basket): its top cuts the weaver's face.
        image: photo("/images/people/basket-weaving-window.webp", 1920, 1280, "A woman weaving a basket by a window", "Photo: Masako Kato, CC BY-SA 4.0"),
        position: "50% 100%",
      },
      // plan-A.md › Saving on your own (9 Dec 2026), the jars drawn as glass columns.
      story: {
        kind: "saving-on-your-own",
        // schemes/ejoheza.md › Summary; Who it’s for; How it works; What you get; schemes/pension.md ›
        // Summary; Voluntary pension (who; how much; skipping months).
        columns: {
          heading: { en: "Two ways to save on your own" },
          items: [
            {
              id: "ejoheza",
              name: { en: "EjoHeza" },
              lines: [
                { en: "Any amount, whenever you like, by phone" },
                { en: "For Rwandans and residents, roughly 18 to 55" },
                { en: "From 55: a pension or a lump sum" },
              ],
              link: { label: { en: "About EjoHeza" }, path: "/schemes/ejoheza" },
            },
            {
              id: "voluntary",
              name: { en: "Voluntary pension" },
              lines: [
                { en: "12% of a salary you choose, each month" },
                { en: "Former members up to 55; self-employed up to 50" },
                { en: "A pension for life from 60, after 15 years" },
              ],
              link: { label: { en: "About the voluntary pension" }, path: "/schemes/pension#voluntary" },
            },
          ],
          skipped: { en: "A month skipped is allowed; it lowers your pension." },
        },
        // schemes/ejoheza.md › Who it’s for; What you get (life insurance and funeral cover).
        more: {
          heading: { en: "More from EjoHeza" },
          items: [
            { id: "child", title: { en: "Save for a child" }, body: { en: "Parents can open an EjoHeza account for a child under 16." } },
            {
              id: "insurance",
              title: { en: "Life and funeral cover" },
              body: { en: "For Rwandans 16 and over whose household is in category 1 or 2, who save Rwf 15,000 a year and have been members for a year." },
            },
          ],
        },
        // schemes/ejoheza.md › How it works; schemes/pension.md › Voluntary pension (where);
        // digital/ussd.md › Codes and lines.
        steps: {
          heading: { en: "How to start" },
          items: [
            {
              id: "open",
              title: { en: "Open an EjoHeza account" },
              body: { en: "Dial *506# on MTN or Airtel, or go to ejoheza.rssb.rw." },
              link: { label: { en: "Open an account and save" }, path: "/services/individuals/save-with-ejoheza" },
            },
            { id: "habit", title: { en: "Make it a habit" }, body: { en: "A standing order, Save As You Spend, or a saving group keeps it going." } },
            {
              id: "pension",
              title: { en: "Want a pension too?" },
              body: { en: "Join the voluntary pension in Imisanzu, or at a branch if you need a new RSSB number." },
              link: { label: { en: "Join the voluntary pension", rw: "Gutanga pansiyo ku bushake" }, path: "/services/individuals/join-voluntary-pension" },
            },
          ],
        },
      },
      sources: ["services/individuals.md › Life moments", "schemes/ejoheza.md › Who it’s for; How it works; What you get (current rules)", "schemes/pension.md › Voluntary pension", "digital/ussd.md › Codes and lines"],
    },
  },
  {
    id: "retiring",
    slug: "retiring",
    icon: "calendar-tick",
    title: { en: "Retiring" },
    schemes: [{ en: "Pension" }, { en: "RAMA, kept after you retire" }],
    nextStep: { label: { en: "Apply for a pension", rw: "Saba pansiyo iyo ari yo yose" }, path: "/services/individuals/apply-old-age-pension" },
    check: false,
    page: {
      meta: {
        title: { en: "Retiring" },
        description: { en: "Retiring with RSSB: a monthly pension for life from 60 after 15 years of contributions, RAMA kept for 7.5% of it, and a life certificate each January." },
      },
      hero: {
        title: { en: "Retiring with a pension every month" },
        lead: { en: "At 60, 15 years of contributions become a monthly pension for life, paid on the first of each month. You can keep RAMA for yourself and your dependants." },
        image: photo("/images/people/elders-playing-igisoro.webp", 1920, 1282, "Older men playing igisoro on a bench while younger men watch", "Photo: Davyimage, CC BY-SA 4.0"),
      },
      // plan-A.md › Retiring (9 Dec 2026), the card turning as the coordinator asked.
      story: {
        kind: "retiring",
        // stories.md › S-10 (an RSSB video).
        storyId: "S-10",
        storyHeading: { en: "Kankindi, a retired teacher" },
        // schemes/pension.md › Summary; What you get; Keep medical cover; Going back to work;
        // schemes/medical-rama.md › Who it’s for.
        card: {
          heading: { en: "From your salary to your pension" },
          front: {
            title: { en: "While you work" },
            rows: [
              { id: "income", label: { en: "Income" }, text: { en: "Your salary, each month" } },
              { id: "medical", label: { en: "Medical cover" }, text: { en: "RAMA through your employer, if you’re a member" } },
              { id: "work", label: { en: "Work" }, text: { en: "You and your employer contribute every month" } },
            ],
          },
          back: {
            title: { en: "When you retire" },
            rows: [
              { id: "income", label: { en: "Income" }, text: { en: "A pension on the first day of each month, for life" } },
              { id: "medical", label: { en: "Medical cover" }, text: { en: "Keep RAMA for 7.5% of your pension; your dependants stay covered" } },
              { id: "work", label: { en: "Work" }, text: { en: "Going back to work stops the pension; it’s worked out again when you retire again" } },
            ],
            stamp: { asAt: "2026", source: { en: "Imisanzu" }, check: false },
          },
        },
        // schemes/pension.md › How to apply; services/individuals.md › Tasks.
        steps: {
          heading: { en: "What to do, and when" },
          items: [
            {
              id: "estimate",
              title: { en: "Estimate your pension" },
              body: { en: "The calculator in Imisanzu is public: no sign-in needed." },
              link: { label: { en: "Estimate my pension" }, path: "/services/individuals/estimate-pension" },
            },
            {
              id: "apply",
              title: { en: "Apply within 6 months of becoming eligible" },
              body: { en: "Then you are paid from the month you became eligible. Later, you are paid only from the month after you apply." },
              link: { label: { en: "Apply for an old-age pension" }, path: "/services/individuals/apply-old-age-pension" },
            },
            {
              id: "rama",
              title: { en: "Choose to keep RAMA" },
              body: { en: "You do it in the same application." },
              link: { label: { en: "Keep RAMA after retiring" }, path: "/services/individuals/keep-medical-cover-after-retiring" },
            },
            {
              id: "life",
              title: { en: "Each January, send your life certificate" },
              body: { en: "Through Irembo; Imisanzu checks it for you." },
              link: { label: { en: "Send your life certificate" }, path: "/services/individuals/life-certificate" },
            },
          ],
        },
        // schemes/pension.md › What you get (minimum pension; F-21, check kept; lump sum under 15 years).
        goodToKnow: {
          heading: { en: "Good to know" },
          items: [
            {
              id: "minimum",
              title: { en: "There is a minimum pension" },
              body: { en: "About Rwf 33,000 a month in 2026, up from Rwf 13,000 in 2018." },
              stamp: { asAt: "2026", source: { en: "BNR, in the press" }, check: true },
              check: true,
            },
            { id: "lump-sum", title: { en: "Under 15 years of contributions, a lump sum instead" }, body: { en: "Your contributions are paid back to you in one payment." } },
          ],
        },
      },
      sources: [
        "services/individuals.md › Life moments; Tasks",
        "schemes/pension.md › Summary; What you get; How to apply; Documents",
        "schemes/medical-rama.md › Who it’s for",
        "fact-sheet.md › F-21",
        "stories.md › S-10",
      ],
    },
  },
  {
    id: "losing-a-loved-one",
    slug: "losing-a-loved-one",
    icon: "people",
    title: { en: "Losing a loved one" },
    schemes: [{ en: "Survivors’ pension" }, { en: "EjoHeza life insurance" }, { en: "Occupational hazards for survivors" }],
    nextStep: { label: { en: "Apply for a survivors’ pension" }, path: "/services/individuals/apply-survivors-pension" },
    check: false,
    page: {
      meta: {
        title: { en: "Losing a loved one" },
        description: { en: "When an RSSB member dies, their family may receive a survivors’ pension, EjoHeza benefits and life insurance, or work-injury benefits. Where to start." },
      },
      hero: {
        title: { en: "Support for the family left behind" },
        lead: { en: "If the person who died was an RSSB member, their husband or wife, children or parents may receive a pension and other benefits. You can start without an account." },
        image: photo("/images/places/kinigi-misty-hills.webp", 1920, 1285, "Misty green hills near Kinigi, in northern Rwanda", "Photo: Nina R, CC BY 2.0"),
      },
      cover: {
        heading: { en: "What RSSB does for your family" },
        items: [
          {
            id: "survivors",
            schemeId: "pension",
            title: { en: "Survivors’ pension" },
            body: { en: "Children are paid until adulthood, or to 25 while in school. The claim can be started in Imisanzu without signing in." },
            value: { en: "For life" },
            valueLabel: { en: "for a husband or wife, unless they remarry" },
            stamp: { asAt: "2026", source: { en: "Imisanzu" }, check: false },
            link: { label: { en: "Apply for a survivors’ pension" }, path: "/services/individuals/apply-survivors-pension" },
          },
          {
            id: "ejoheza",
            schemeId: "ejoheza",
            title: { en: "EjoHeza savings and insurance" },
            body: { en: "Heirs receive a saver’s benefits. Some savers also had life insurance and funeral cover." },
            value: { en: "Any age" },
            valueLabel: { en: "whether the saver dies before or after 55, the heirs receive the benefits" },
            stamp: { asAt: "2026", source: { en: "ejoheza.rssb.rw" }, check: false },
            link: { label: { en: "About EjoHeza" }, path: "/schemes/ejoheza" },
          },
          {
            id: "oh",
            schemeId: "occupational-hazards",
            title: { en: "When work caused the death" },
            body: { en: "The work-injury scheme pays the widow or widower, each child and each dependent parent." },
            value: { en: "30%" },
            valueLabel: { en: "to the widow or widower, and 15% or 20% for each child" },
            stamp: { asAt: "2026", source: { en: "rssb.rw" }, check: false },
            link: { label: { en: "About work-injury cover" }, path: "/schemes/occupational-hazards" },
          },
        ],
      },
      steps: {
        heading: { en: "Where to start" },
        lead: { en: "When you are ready. RSSB’s free line, 4044, can help." },
        items: [
          {
            id: "certificates",
            title: { en: "Get the certificates from Irembo" },
            body: { en: "Death, birth, marriage and succession certificates, and certificates of being alive." },
          },
          {
            id: "pension",
            title: { en: "Start a survivors’ pension claim" },
            body: { en: "In Imisanzu, without signing in, or at a branch." },
            link: { label: { en: "Apply for a survivors’ pension" }, path: "/services/individuals/apply-survivors-pension" },
          },
          {
            id: "ejoheza",
            title: { en: "Claim EjoHeza benefits" },
            body: { en: "Heirs claim on the EjoHeza portal, which also takes life insurance claims." },
            link: { label: { en: "Claim EjoHeza benefits" }, path: "/services/individuals/claim-ejoheza-benefits" },
          },
        ],
      },
      goodToKnow: {
        heading: { en: "Good to know" },
        items: [
          { id: "parents", title: { en: "Parents come after spouse and children" }, body: { en: "Dependent parents receive a pension only when there is no spouse or child." } },
          { id: "school", title: { en: "Children in school, up to 25" }, body: { en: "Bring proof of school for children aged 18 to 25." } },
          { id: "maternity", title: { en: "If a mother dies on maternity leave" }, body: { en: "RSSB pays the rest of her leave to the father or the child’s guardian." } },
        ],
      },
      sources: [
        "services/individuals.md › Life moments; Tasks",
        "schemes/pension.md › What you get; Documents",
        "schemes/ejoheza.md › What you get (current rules)",
        "digital/ejoheza.md › Facts",
        "schemes/occupational-hazards.md › What you get",
        "schemes/maternity-leave.md › What you get",
        "digital/ussd.md › Codes and lines",
      ],
    },
  },
];
