import type { Localized, Story } from "@/content/types";

/*
 * Stories (T6), from rssb-web-research/content/topics/stories.md. Only stories that can be shown
 * today: RSSB's own pensioner videos (S-10, S-11; first names only, as RSSB published them), a company
 * fact (S-13), and two story ideas from stories.md › Story ideas told only with public figures ("Mutuelle
 * at 25", "Zero paper, zero trip"). S-01 to S-09 need the people's consent (Q-03) and stay out; S-12
 * ("Faces of RSSB") names no one and has no detail to tell, so it is left out too. No quotes: none is
 * published for these people. Paragraphs say only what the library says.
 */

const en = (text: string): Localized => ({ en: text });

export const stories: Story[] = [
  {
    id: "S-11",
    slug: "pierre-celestin",
    title: en("Meet Pierre Celestin"),
    summary: en("Pierre Celestin, a retired NGO worker, receives his pension every month"),
    // stories.md › Story ideas (Pensioners) and S-09: pensions are now monthly, and RAMA continues after retirement.
    body: en("RSSB now pays pensions every month, and pensioners can keep their RAMA medical cover after they retire. Pierre Celestin tells his story in an RSSB video."),
    topic: en("Pension"),
    topicId: "pension",
    who: en("Pierre Celestin"),
    role: en("Retired NGO worker"),
    date: "11 Feb 2025",
    sortDate: "2025-02-11",
    source: en("RSSB video"),
    figureIds: ["F-21", "F-14", "PEN-02"],
    videoId: "wY-q77l9OB4",
    videoTitle: "Meet Pierre Celestin, a retired NGO worker receiving his monthly pension",
    poster: {
      // The YouTube poster without its letterbox bars (cropped from posters/wY-q77l9OB4.webp).
      src: "/posters/wY-q77l9OB4-card.webp",
      width: 1280,
      height: 608,
      alt: en("Pierre Celestin outdoors, looking into the distance"),
    },
    check: false,
    page: {
      meta: {
        title: en("Pierre Celestin, a retired NGO worker"),
        description: en("Pierre Celestin receives his pension every month. Watch RSSB’s video and see what the pension pays."),
      },
      paragraphs: [
        { id: "who", text: en("Pierre Celestin worked for an NGO and is now retired. RSSB’s video, published in February 2025, meets him as he receives his pension every month.") },
        {
          id: "monthly",
          text: en("RSSB now pays pensions every month, where it used to pay every quarter. Pensioners on a monthly pension can also keep their RAMA medical cover, and their dependants’, after they retire."),
        },
        {
          id: "life-certificate",
          text: en("To keep a pension paid, pensioners confirm each January that they are alive, with a certificate from Irembo that RSSB checks through Imisanzu."),
        },
      ],
      schemeId: "pension",
      task: { label: en("Send your yearly life certificate"), path: "/services/individuals/life-certificate" },
      links: [
        { label: en("Retiring"), path: "/life/retiring" },
        { label: en("Keep RAMA after retiring"), path: "/services/individuals/keep-medical-cover-after-retiring" },
      ],
      sources: ["stories.md › S-11", "impact.md › Money to members", "services/individuals.md › Life certificate", "schemes/medical-rama.md › Pensioners"],
    },
  },
  {
    id: "S-10",
    slug: "kankindi",
    title: en("Meet Kankindi"),
    summary: en("Kankindi, a retired teacher, is benefiting from her pension"),
    body: en("A pension built over a working life, paid by the member and the employer together. Kankindi’s story is told in an RSSB video."),
    topic: en("Pension"),
    topicId: "pension",
    who: en("Kankindi"),
    role: en("Retired teacher"),
    date: "11 Feb 2025",
    sortDate: "2025-02-10",
    source: en("RSSB video"),
    figureIds: ["F-14", "PEN-01", "F-21"],
    videoId: "ztOBk10428I",
    videoTitle: "Meet Kankindi, a retired teacher who is benefiting from her pension",
    poster: {
      // The YouTube poster without its branded frame (cropped from posters/ztOBk10428I.webp).
      src: "/posters/ztOBk10428I-card.webp",
      width: 1200,
      height: 650,
      alt: en("Kankindi, in glasses, listening during her interview"),
    },
    check: false,
    page: {
      meta: {
        title: en("Kankindi, a retired teacher"),
        description: en("Kankindi, a retired teacher, is benefiting from her pension. Watch RSSB’s video and see how a pension is built."),
      },
      paragraphs: [
        { id: "who", text: en("Kankindi was a teacher. RSSB’s video, published in February 2025, meets her in retirement, benefiting from the pension she built while she worked.") },
        {
          id: "built",
          text: en("Every salaried worker in Rwanda builds a pension. Each month a share of salary set by law goes to RSSB, paid half by the worker and half by the employer."),
        },
        {
          id: "check",
          text: en("Members can see every contribution their employers have declared in Imisanzu, and apply for their pension there or at a branch when the time comes, then follow the application as it moves."),
        },
      ],
      schemeId: "pension",
      task: { label: en("Check my contributions"), path: "/services/individuals/check-contributions" },
      links: [
        { label: en("Apply for an old-age pension"), path: "/services/individuals/apply-old-age-pension" },
        { label: en("Imisanzu"), path: "/portals/imisanzu" },
      ],
      sources: ["stories.md › S-10", "schemes/pension.md › Contribution rates", "digital/imisanzu.md", "services/individuals.md › Apply for an old-age pension"],
    },
  },
  {
    id: "S-13",
    slug: "inyange-industries",
    title: en("Inyange Industries"),
    summary: en("Inyange Industries, an RSSB portfolio company, more than doubled its revenue in four years"),
    body: en("RSSB has invested in Inyange since 2014 and has owned it in full since August 2026."),
    topic: en("Investment"),
    topicId: "investment",
    who: en("Inyange Industries"),
    role: en("Food and beverages"),
    date: "2025",
    sortDate: "2025-12-31",
    source: en("IGIHE"),
    figureIds: ["S-13", "INY-01", "INY-02"],
    logo: { src: "/images/portfolio/inyange.webp", width: 228, height: 200, alt: en("") },
    check: true,
    ref: "Q-21",
    page: {
      meta: {
        title: en("Inyange Industries"),
        description: en("Inyange Industries, an RSSB portfolio company, more than doubled its revenue between 2021 and 2025."),
      },
      paragraphs: [
        { id: "who", text: en("Inyange Industries is a Rwandan food and beverage company. RSSB first invested in it in 2014, as a co-investor alongside Crystal Ventures.") },
        { id: "growth", text: en("Between 2021 and 2025 Inyange’s revenue more than doubled, the figures RSSB’s chief executive gave when he explained the 2026 investments.") },
        {
          id: "full",
          text: en("In August 2026 RSSB bought the remaining 60% from Crystal Ventures and now owns Inyange in full. RSSB’s plan from 2026 is to get more value from the businesses it already owns."),
          check: true,
          ref: "Q-21",
        },
      ],
      links: [
        { label: en("Investment"), path: "/impact/investment" },
        { label: en("The portfolio"), path: "/impact/investment/portfolio" },
      ],
      sources: ["stories.md › S-13", "investment.md › Portfolio", "investment.md › Strategy from 2026", "news-timeline.md › 27 Aug 2026"],
    },
  },
  {
    id: "I-01",
    slug: "mutuelle-at-25",
    title: en("Mutuelle de Santé at 25"),
    summary: en("Mutuelle de Santé turns 25, covering most of Rwanda"),
    body: en("Twenty-five years of health cover for households across Rwanda, and new care added in its 25th year."),
    topic: en("Mutuelle de Santé"),
    topicId: "mutuelle",
    who: en("Mutuelle de Santé"),
    role: en("Community-based health insurance"),
    date: "24 Feb 2026",
    sortDate: "2026-02-24",
    source: en("The New Times"),
    figureIds: ["MUT-2003", "F-10", "F-11"],
    image: {
      src: "/images/people/rssb-father-and-child.webp",
      width: 1920,
      height: 1280,
      alt: en("A father carrying his small child along a path"),
    },
    check: false,
    page: {
      meta: {
        title: en("Mutuelle de Santé at 25"),
        description: en("Mutuelle de Santé turned 25 in February 2026. How it grew, and what it pays for now."),
      },
      paragraphs: [
        {
          id: "what",
          text: en("Mutuelle de Santé, Rwanda’s community-based health insurance, turned 25 in February 2026. Households pay a small yearly premium for each person, set by their income, and get care at every public health facility."),
        },
        {
          id: "added",
          text: en("In its 25th year it started paying for care it did not cover before, among them cancer diagnosis and treatment, haemodialysis, kidney transplants and neurosurgery. Households can now pay their premiums in instalments."),
        },
        {
          id: "recognised",
          text: en("It is studied abroad. Rwanda received ISSA’s Outstanding Achievement Award for Mutuelle in 2019, and delegations from Côte d’Ivoire, Guinea-Bissau and Kano State, Nigeria, have come to learn from it."),
        },
      ],
      schemeId: "mutuelle",
      task: { label: en("Join and pay for Mutuelle"), path: "/services/individuals/join-and-pay-mutuelle" },
      links: [{ label: en("The 2026 Mutuelle reform"), path: "/impact/projects/mutuelle-reform-2026" }],
      sources: ["stories.md › Story ideas (Mutuelle at 25)", "impact.md › Health coverage", "schemes/cbhi-mutuelle.md › What you get", "partnerships.md › Peers learning from Rwanda", "news-timeline.md › 24 Feb 2026"],
    },
  },
  {
    id: "I-02",
    slug: "zero-paper-zero-trip",
    title: en("Zero paper, zero trip"),
    summary: en("Contributions, claims and prescriptions have moved online, so payments that took months now take weeks"),
    body: en("Four portals built by RSSB’s own Digital Factory, for members, employers, health facilities and savers."),
    topic: en("Portals"),
    topicId: "portals",
    who: en("RSSB’s Digital Factory"),
    role: en("Imisanzu, Ishema, Kwivuza and EjoHeza"),
    date: "11 Mar 2026",
    sortDate: "2026-03-11",
    source: en("The New Times"),
    figureIds: ["IMP-ISH", "F-19", "MAT-01"],
    videoId: "zuE8h3gaIYo",
    videoTitle: "Introducing Ishema - a new online platform for filing payroll taxes",
    poster: {
      src: "/posters/zuE8h3gaIYo.webp",
      width: 1280,
      height: 720,
      alt: en("The opening frame of RSSB’s video introducing Ishema"),
    },
    check: false,
    page: {
      meta: {
        title: en("Zero paper, zero trip"),
        description: en("How RSSB moved contributions, claims and prescriptions online, and what it changed for members, employers and health facilities."),
      },
      paragraphs: [
        {
          id: "portals",
          text: en("Since 2023 RSSB has moved its services online, in portals built by its own Digital Factory: Imisanzu for members in January 2023, Kwivuza for health facilities in April 2023 and Ishema for employers in May 2025."),
        },
        {
          id: "ishema",
          text: en("Ishema, run with the Rwanda Revenue Authority, turned the many manual steps of filing payroll contributions into two. Maternity claims moved into it in January 2025, and health facilities are now paid in weeks rather than months."),
        },
        {
          id: "care",
          text: en("Care followed. Since October 2025 doctors send RAMA prescriptions digitally, and since March 2026 medicines can be delivered at home, with KASHA, in all 30 districts."),
        },
      ],
      task: { label: en("Declare contributions"), path: "/services/employers/declare-contributions" },
      links: [
        { label: en("All portals"), path: "/portals" },
        { label: en("ePrescription and medicines at home"), path: "/impact/projects/eprescription-and-home-delivery" },
      ],
      sources: ["stories.md › Story ideas (Zero paper, zero trip)", "impact.md › Faster, simpler service", "news-timeline.md › 31 Jan 2023, 1 Apr 2023, 10 Jan 2025, 22 May 2025, Oct 2025, 11 Mar 2026"],
    },
  },
];
