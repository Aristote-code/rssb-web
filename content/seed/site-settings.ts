import type { Homepage, SiteSettings } from "@/content/types";

/**
 * Site settings. Nav and footer from rssb-web-research/sitemap/sitemap.json (the "Platforms" menu
 * is "Portals", at /portals/...). Contacts from content/topics/contact.md; social from
 * content/topics/social-media.md. Kinyarwanda only where rssb.rw/rw has the same text
 * (content/raw/rssb-rw/rw.md, about-rssb); everything else falls back to English (TRANSLATION.md).
 */
export const siteSettings: SiteSettings = {
  name: { en: "Rwanda Social Security Board", rw: "Urwego rw’Ubwiteganyirize mu Rwanda" },
  shortName: "RSSB",
  tagline: { en: "With you at every stage of life", rw: "Buri cyiciro cy’ubuzima tukigendanamo" },
  topBar: {
    organisation: { en: "Rwanda Social Security Board", rw: "Urwego rw’Ubwiteganyirize mu Rwanda" },
    helpLabel: { en: "Help" },
    helpNumber: "4044",
  },
  nav: [
    {
      id: "schemes",
      label: { en: "Schemes" },
      path: "/schemes",
      featured: { title: { en: "Pension contribution rises to 14% in January 2027" }, check: true },
      groups: [
        {
          name: { en: "Retirement and savings" },
          items: [
            { title: { en: "Pension", rw: "Pansiyo" }, path: "/schemes/pension", description: { en: "A monthly income from 60, and cover for your family", rw: "Ikiruhuko cy’izabukuru n’ibigenerwa abazungura" } },
            { title: { en: "EjoHeza", rw: "EjoHeza" }, path: "/schemes/ejoheza", description: { en: "Long-term savings for anyone, any amount", rw: "Ubwizigame bw’igihe kirekire bukorwa ku bushake" } },
          ],
        },
        {
          name: { en: "Health" },
          items: [
            { title: { en: "Medical scheme (RAMA)", rw: "RAMA" }, path: "/schemes/medical", description: { en: "Health insurance for employees and their families", rw: "Ubwishingizi bw’indwara ku banyamuryango" } },
            { title: { en: "Mutuelle de Santé", rw: "Ubwisungane mu kwivuza (Mituweli)" }, path: "/schemes/mutuelle", description: { en: "Affordable health cover for every household", rw: "Ubwishingizi bw’indwara bushingiye ku baturage" } },
          ],
        },
        {
          name: { en: "Family and work" },
          items: [
            { title: { en: "Maternity leave", rw: "Ikiruhuko cyo kubyara" }, path: "/schemes/maternity-leave", description: { en: "14 weeks of paid leave" } },
            { title: { en: "Occupational hazards", rw: "Ibyago bikomoka ku kazi" }, path: "/schemes/occupational-hazards", description: { en: "Care and income if you're hurt at work" } },
          ],
        },
      ],
    },
    {
      id: "services",
      label: { en: "Services" },
      path: "/services",
      featured: { title: { en: "Pensioners: submit your life certificate each January" }, check: true },
      groups: [
        {
          name: { en: "For individuals", rw: "Abantu ku giti cyabo" },
          items: [
            { title: { en: "Check my contributions", rw: "Reba imisanzu yawe" }, path: "/services/individuals/check-contributions" },
            { title: { en: "Apply for a pension", rw: "Saba pansiyo iyo ari yo yose" }, path: "/services/individuals/apply-old-age-pension" },
            { title: { en: "Pay for Mutuelle" }, path: "/services/individuals/join-and-pay-mutuelle" },
            { title: { en: "Save with EjoHeza" }, path: "/services/individuals/save-with-ejoheza" },
            { title: { en: "All services for individuals" }, path: "/individuals" },
          ],
        },
        {
          name: { en: "For employers", rw: "Abakoresha" },
          items: [
            { title: { en: "Register your business", rw: "Andikisha Ikigo cyawe" }, path: "/services/employers/register-your-business" },
            { title: { en: "Declare contributions" }, path: "/services/employers/declare-contributions" },
            { title: { en: "Claim maternity leave", rw: "Saba kwishyurwa ikiruhuko cyo kubyara" }, path: "/services/employers/claim-maternity-leave" },
            { title: { en: "Clearance certificate", rw: "Habwa icyemezo cy’ubudakemwa" }, path: "/services/employers/clearance-certificate" },
            { title: { en: "All services for employers" }, path: "/employers" },
          ],
        },
        {
          name: { en: "For health facilities", rw: "Ibigo by’ubuvuzi" },
          items: [
            { title: { en: "Become a partner", rw: "Uko waba umufatanyabikorwa" }, path: "/services/health-facilities/become-a-partner" },
            { title: { en: "Check patient eligibility", rw: "Genzura ko umurwayi afite ubwishingizi" }, path: "/services/health-facilities/check-eligibility" },
            { title: { en: "Invoice RSSB", rw: "Saba kwishyurwa serivise z’ubuvuzi" }, path: "/services/health-facilities/invoice-rssb" },
            { title: { en: "All services for facilities" }, path: "/health-facilities" },
          ],
        },
        {
          name: { en: "Life moments" },
          items: [
            { title: { en: "Starting work" }, path: "/life/starting-work" },
            { title: { en: "Having a baby" }, path: "/life/having-a-baby" },
            { title: { en: "Hurt at work" }, path: "/life/hurt-at-work" },
            { title: { en: "Saving on your own" }, path: "/life/saving-on-your-own" },
            { title: { en: "Retiring" }, path: "/life/retiring" },
            { title: { en: "Losing a loved one" }, path: "/life/losing-a-loved-one" },
          ],
        },
      ],
    },
    {
      id: "portals",
      label: { en: "Portals" },
      path: "/portals",
      featured: { title: { en: "Ishema: zero paper, zero trip" }, check: true },
      groups: [
        {
          name: { en: "Online" },
          items: [
            { title: { en: "Imisanzu" }, path: "/portals/imisanzu", description: { en: "For members: contributions, records, pensions" } },
            { title: { en: "Ishema" }, path: "/portals/ishema", description: { en: "For employers: declare, pay, claim" } },
            { title: { en: "Kwivuza" }, path: "/portals/kwivuza", description: { en: "For health facilities: eligibility, claims, ePrescription" } },
            { title: { en: "EjoHeza" }, path: "/portals/ejoheza", description: { en: "For savers: open an account, save, claim" } },
          ],
        },
        {
          name: { en: "Other ways" },
          items: [
            { title: { en: "Phone and USSD" }, path: "/portals/phone-and-ussd", description: { en: "Codes and toll-free lines" } },
            { title: { en: "Digital transformation" }, path: "/portals/digital-transformation", description: { en: "How RSSB went paperless" } },
          ],
        },
      ],
    },
    {
      id: "impact",
      label: { en: "Impact" },
      path: "/impact",
      featured: { title: { en: "RSSB acquires BK General Insurance" }, check: true },
      groups: [
        {
          name: { en: "Investment" },
          items: [
            { title: { en: "Overview", rw: "Ishoramari" }, path: "/impact/investment", description: { en: "How members' money grows Rwanda" } },
            { title: { en: "Portfolio" }, path: "/impact/investment/portfolio", description: { en: "Companies and landmark projects" } },
            { title: { en: "How we invest" }, path: "/impact/investment/how-we-invest", description: { en: "Principles and governance" } },
          ],
        },
        {
          name: { en: "Results" },
          items: [
            { title: { en: "Key figures" }, path: "/impact/key-figures", description: { en: "Dated figures with sources" } },
            { title: { en: "Stories" }, path: "/impact/stories", description: { en: "Members, employers, companies" } },
            { title: { en: "Reforms and projects" }, path: "/impact/projects/pension-reform", description: { en: "What's changing and why" } },
            { title: { en: "Community" }, path: "/impact/community", description: { en: "Beyond social security" } },
          ],
        },
      ],
    },
    {
      id: "resources",
      label: { en: "Resources" },
      path: "/publications",
      featured: { title: { en: "Latest financial statements" }, check: true },
      groups: [
        {
          name: { en: "Learn" },
          items: [
            { title: { en: "News and updates" }, path: "/news" },
            { title: { en: "Publications", rw: "Inyandiko zatangajwe" }, path: "/publications", description: { en: "Reports and financial statements" } },
            { title: { en: "Laws and regulations" }, path: "/publications/laws" },
            { title: { en: "Videos" }, path: "/videos" },
          ],
        },
        {
          name: { en: "Get help" },
          items: [
            { title: { en: "Help centre" }, path: "/help", description: { en: "Answers by scheme" } },
            { title: { en: "Contact us", rw: "Twandikire" }, path: "/contact", description: { en: "4044 · 5006 · branches" } },
          ],
        },
      ],
    },
    {
      id: "about",
      label: { en: "About", rw: "Ibyerekeye RSSB" },
      path: "/about",
      groups: [
        {
          name: { en: "RSSB" },
          items: [
            { title: { en: "Who we are", rw: "Ibyerekeye RSSB" }, path: "/about" },
            { title: { en: "Our history" }, path: "/about/history" },
            { title: { en: "Leadership and board", rw: "Ubuyobozi" }, path: "/about/leadership" },
            { title: { en: "Governance and trust" }, path: "/about/governance-and-trust" },
            { title: { en: "Partners" }, path: "/about/partnerships" },
          ],
        },
        {
          name: { en: "Work with us" },
          items: [
            { title: { en: "Careers", rw: "Akazi" }, path: "/careers" },
            { title: { en: "Tenders", rw: "Amasoko" }, path: "/tenders" },
          ],
        },
      ],
    },
  ],
  footer: [
    {
      id: "schemes",
      title: { en: "Schemes", rw: "Gahunda z’ubwiteganyirize" },
      links: [
        { title: { en: "Pension", rw: "Pansiyo" }, path: "/schemes/pension" },
        { title: { en: "Medical scheme (RAMA)", rw: "RAMA" }, path: "/schemes/medical" },
        { title: { en: "Mutuelle de Santé (CBHI)", rw: "Ubwisungane mu kwivuza (Mituweli)" }, path: "/schemes/mutuelle" },
        { title: { en: "Maternity leave", rw: "Ikiruhuko cyo kubyara" }, path: "/schemes/maternity-leave" },
        { title: { en: "Occupational hazards", rw: "Ibyago bikomoka ku kazi" }, path: "/schemes/occupational-hazards" },
        { title: { en: "EjoHeza long-term savings", rw: "EjoHeza" }, path: "/schemes/ejoheza" },
      ],
    },
    {
      id: "for-individuals",
      title: { en: "For individuals", rw: "Abantu ku giti cyabo" },
      links: [
        { title: { en: "For individuals and members" }, path: "/individuals" },
        { title: { en: "For pensioners" }, path: "/pensioners" },
        { title: { en: "For the self-employed and informal sector" }, path: "/self-employed" },
        { title: { en: "For Rwandans abroad" }, path: "/diaspora" },
        { title: { en: "Starting work" }, path: "/life/starting-work" },
        { title: { en: "Having a baby" }, path: "/life/having-a-baby" },
        { title: { en: "Hurt at work" }, path: "/life/hurt-at-work" },
        { title: { en: "Saving on your own" }, path: "/life/saving-on-your-own" },
        { title: { en: "Retiring" }, path: "/life/retiring" },
        { title: { en: "Losing a loved one" }, path: "/life/losing-a-loved-one" },
      ],
    },
    {
      id: "for-employers",
      title: { en: "For employers", rw: "Abakoresha" },
      links: [
        { title: { en: "For employers" }, path: "/employers" },
        { title: { en: "Register your business", rw: "Andikisha Ikigo cyawe" }, path: "/services/employers/register-your-business" },
        { title: { en: "Create RSSB numbers for new employees" }, path: "/services/employers/create-rssb-numbers" },
        { title: { en: "Declare contributions" }, path: "/services/employers/declare-contributions" },
        { title: { en: "Pay contributions" }, path: "/services/employers/pay-contributions" },
        { title: { en: "Employer contribution rates" }, path: "/services/employers/contribution-rates" },
        { title: { en: "Check your contribution history and compliance" }, path: "/services/employers/compliance-status" },
        { title: { en: "Get a clearance certificate", rw: "Habwa icyemezo cy’ubudakemwa" }, path: "/services/employers/clearance-certificate" },
        { title: { en: "Claim maternity leave reimbursement", rw: "Saba kwishyurwa ikiruhuko cyo kubyara" }, path: "/services/employers/claim-maternity-leave" },
      ],
    },
    {
      id: "for-health-facilities",
      title: { en: "For health facilities", rw: "Ibigo by’ubuvuzi" },
      links: [
        { title: { en: "For health facilities" }, path: "/health-facilities" },
        { title: { en: "Become an RSSB partner facility", rw: "Uko waba umufatanyabikorwa" }, path: "/services/health-facilities/become-a-partner" },
        { title: { en: "Check patient eligibility", rw: "Genzura ko umurwayi afite ubwishingizi" }, path: "/services/health-facilities/check-eligibility" },
        { title: { en: "Record visits and vouchers" }, path: "/services/health-facilities/visits-and-vouchers" },
        { title: { en: "Write ePrescriptions" }, path: "/services/health-facilities/eprescription" },
        { title: { en: "Dispense medicines" }, path: "/services/health-facilities/dispense-medicines" },
        { title: { en: "Invoice RSSB", rw: "Saba kwishyurwa serivise z’ubuvuzi" }, path: "/services/health-facilities/invoice-rssb" },
        { title: { en: "Add practitioners" }, path: "/services/health-facilities/add-practitioners" },
        { title: { en: "Get support" }, path: "/services/health-facilities/get-support" },
      ],
    },
    {
      id: "portals",
      title: { en: "Portals" },
      links: [
        { title: { en: "Imisanzu — member portal" }, path: "/portals/imisanzu" },
        { title: { en: "Ishema — employer portal" }, path: "/portals/ishema" },
        { title: { en: "Kwivuza — health facility portal" }, path: "/portals/kwivuza" },
        { title: { en: "EjoHeza — savings platform" }, path: "/portals/ejoheza" },
        { title: { en: "Phone and USSD" }, path: "/portals/phone-and-ussd" },
        { title: { en: "Digital transformation" }, path: "/portals/digital-transformation" },
      ],
    },
    {
      id: "impact",
      title: { en: "Impact" },
      links: [
        { title: { en: "Investment", rw: "Ishoramari" }, path: "/impact/investment" },
        { title: { en: "Portfolio" }, path: "/impact/investment/portfolio" },
        { title: { en: "Key figures" }, path: "/impact/key-figures" },
        { title: { en: "Stories" }, path: "/impact/stories" },
        { title: { en: "Community" }, path: "/impact/community" },
      ],
    },
    {
      id: "resources",
      title: { en: "Resources" },
      links: [
        { title: { en: "News and updates" }, path: "/news" },
        { title: { en: "Publications", rw: "Inyandiko zatangajwe" }, path: "/publications" },
        { title: { en: "Laws and regulations" }, path: "/publications/laws" },
        { title: { en: "Videos" }, path: "/videos" },
        { title: { en: "Help centre" }, path: "/help" },
        { title: { en: "Contact us", rw: "Twandikire" }, path: "/contact" },
      ],
    },
    {
      id: "about",
      title: { en: "About", rw: "RSSB" },
      links: [
        { title: { en: "About RSSB", rw: "Ibyerekeye RSSB" }, path: "/about" },
        { title: { en: "Our history" }, path: "/about/history" },
        { title: { en: "Leadership and board", rw: "Ubuyobozi" }, path: "/about/leadership" },
        { title: { en: "Governance and trust" }, path: "/about/governance-and-trust" },
        { title: { en: "Partners" }, path: "/about/partnerships" },
        { title: { en: "Careers", rw: "Akazi" }, path: "/careers" },
        { title: { en: "Tenders", rw: "Amasoko" }, path: "/tenders" },
      ],
    },
    {
      id: "legal",
      title: { en: "Legal" },
      links: [
        { title: { en: "Privacy and data protection", rw: "Politiki y’Ibanga" }, path: "/privacy" },
        { title: { en: "Terms of use" }, path: "/terms" },
        { title: { en: "Accessibility" }, path: "/accessibility" },
      ],
    },
  ],
  contacts: [
    { id: "toll-free", kind: "toll-free", label: { en: "Toll-free", rw: "Umurongo utishyuzwa" }, value: { en: "4044" }, href: "tel:4044", source: "rssb.rw", check: false },
    { id: "toll-free-ejoheza", kind: "toll-free", label: { en: "EjoHeza toll-free" }, value: { en: "5006" }, href: "tel:5006", source: "rssb.rw, ejoheza.rssb.rw", check: false },
    { id: "phone-1", kind: "phone", label: { en: "Phone" }, value: { en: "+250 788 151 000" }, href: "tel:+250788151000", source: "Financial statements 2023/24", check: false },
    { id: "phone-2", kind: "phone", label: { en: "Phone" }, value: { en: "+250 220 171 000" }, href: "tel:+250220171000", source: "Financial statements 2023/24", check: false },
    { id: "email-general", kind: "email", label: { en: "General enquiries" }, value: { en: "info@rssb.rw" }, href: "mailto:info@rssb.rw", source: "rssb.rw", check: false },
    { id: "email-dpo", kind: "email", label: { en: "Data Protection Officer" }, value: { en: "dpo@rssb.rw" }, href: "mailto:dpo@rssb.rw", source: "rssb.rw privacy policy", check: false },
    { id: "email-benefits", kind: "email", label: { en: "Benefits" }, value: { en: "cbo.office@rssb.rw" }, href: "mailto:cbo.office@rssb.rw", source: "Notion (confirm still current)", check: true },
    { id: "email-investments", kind: "email", label: { en: "Investments" }, value: { en: "cio.office@rssb.rw" }, href: "mailto:cio.office@rssb.rw", source: "Notion (confirm still current)", check: true },
    {
      id: "head-office",
      kind: "address",
      label: { en: "Head office" },
      value: {
        en: "RSSB Building, Plot 1003, Ubumwe Cell, KN 3 Rd (African Union Boulevard), Kiyovu, Nyarugenge, Kigali",
        rw: "KN 3 Rd African Union Boulevard Kiyovu, Nyarugenge",
      },
      source: "rssb.rw, Financial statements 2023/24",
      check: false,
    },
    { id: "po-box", kind: "postal", label: { en: "Postal address" }, value: { en: "P.O. Box 250/6655 Kigali", rw: "P.O Box 250/6655 Kigali-Rwanda" }, source: "rssb.rw", check: false },
    {
      id: "gasabo-service-centre",
      kind: "service-centre",
      label: { en: "Gasabo service centre" },
      value: { en: "1st floor, Kigali Allied Business Centre" },
      source: "press, 9 Oct 2025",
      check: false,
    },
  ],
  social: [
    { network: "linkedin", label: "LinkedIn", handle: "rwanda-social-security-board", url: "https://www.linkedin.com/company/rwanda-social-security-board" },
    { network: "x", label: "X", handle: "@RSSB_Rwanda", url: "https://x.com/RSSB_Rwanda" },
    { network: "youtube", label: "YouTube", handle: "RSSB Rwanda", url: "https://www.youtube.com/channel/UCCPh6IwkyPXCQM_ipHToSIw" },
    { network: "facebook", label: "Facebook", handle: "RSSBRwandaOfficial", url: "https://www.facebook.com/RSSBRwandaOfficial" },
    { network: "instagram", label: "Instagram", handle: "@rssb_rwanda", url: "https://www.instagram.com/rssb_rwanda" },
  ],
  portalSignIn: [
    { id: "imisanzu", name: "Imisanzu", audience: { en: "For members: contributions, records, pensions" }, url: "https://imisanzu.rssb.rw" },
    { id: "ishema", name: "Ishema", audience: { en: "For employers: declare, pay, claim" }, url: "https://ishema.rssb.rw" },
    { id: "kwivuza", name: "Kwivuza", audience: { en: "For health facilities: eligibility, claims, ePrescription" }, url: "https://kwivuza.rssb.rw" },
    { id: "ejoheza", name: "EjoHeza", audience: { en: "For savers: open an account, save, claim" }, url: "https://ejoheza.rssb.rw" },
  ],
};

/**
 * The temporary homepage (T1). The headline is the brief's organising idea; the Kinyarwanda is
 * rssb.rw/rw's own line "Buri cyiciro cy’ubuzima tukigendanamo!" without the exclamation mark
 * (BRIEF §4). The proof strip: assets, members, Mutuelle coverage, years (BRIEF T2 §2).
 */
export const homepage: Homepage = {
  headline: { en: "With you at every stage of life", rw: "Buri cyiciro cy’ubuzima tukigendanamo" },
  proofFigureIds: ["F-01", "F-13", "F-10", "F-24"],
};
