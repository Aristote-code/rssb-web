/**
 * Which site paths have a page yet. A link to any other internal path renders, but is marked
 * aria-disabled and does not navigate (components/site/site-link.tsx); every such path is listed in
 * docs/UNBUILT.md. Add a path here when its page ships, and remove its row there.
 */
export const builtPaths: ReadonlySet<string> = new Set([
  "/",
  "/styleguide",
  "/schemes",
  "/schemes/pension",
  "/schemes/ejoheza",
  "/schemes/medical",
  "/schemes/mutuelle",
  "/schemes/maternity-leave",
  "/schemes/occupational-hazards",
  "/portals",
  "/portals/imisanzu",
  "/portals/ishema",
  "/portals/kwivuza",
  "/portals/ejoheza",
  "/portals/phone-and-ussd",
  "/services",
  "/services/individuals/get-rssb-number",
  "/services/individuals/check-contributions",
  "/services/individuals/download-contribution-record",
  "/services/individuals/apply-old-age-pension",
  "/services/individuals/apply-survivors-pension",
  "/services/individuals/life-certificate",
  "/services/individuals/join-and-pay-mutuelle",
  "/services/individuals/save-with-ejoheza",
  "/services/employers/register-your-business",
  "/services/employers/create-rssb-numbers",
  "/services/employers/declare-contributions",
  "/services/employers/pay-contributions",
  "/services/employers/contribution-rates",
  "/services/employers/clearance-certificate",
  "/services/employers/claim-maternity-leave",
  "/services/health-facilities/become-a-partner",
  "/services/health-facilities/check-eligibility",
  "/individuals",
  "/employers",
  "/health-facilities",
  "/life/starting-work",
  "/life/having-a-baby",
  "/life/hurt-at-work",
  "/life/saving-on-your-own",
  "/life/retiring",
  "/life/losing-a-loved-one",
  "/impact",
  "/impact/investment",
  "/impact/investment/portfolio",
  "/impact/investment/how-we-invest",
  "/impact/key-figures",
  "/impact/stories",
  "/impact/stories/pierre-celestin",
  "/impact/stories/kankindi",
  "/impact/stories/inyange-industries",
  "/impact/stories/mutuelle-at-25",
  "/impact/stories/zero-paper-zero-trip",
  "/impact/projects/pension-reform",
  "/impact/projects/mutuelle-reform-2026",
  "/impact/projects/maternity-law-2024",
  "/impact/projects/eprescription-and-home-delivery",
  "/about",
  "/about/history",
  "/about/leadership",
  "/about/governance-and-trust",
  "/news",
  "/news/pension-and-work-injury-declared-separately",
  "/news/financial-statements-2024-25",
  "/news/rssb-buys-bk-general-insurance",
  "/news/assets-reach-rwf-3-9-trillion",
  "/news/heza-estate-unveiled",
  "/publications",
  "/publications/laws",
  "/help",
  "/contact",
  "/search",
  "/careers",
  "/privacy",
  "/image-credits",
]);

/**
 * Pages that open on a dark hero band (the home hero, PageHero tone="dark"): the nav sits over it,
 * transparent, until the page scrolls. Language-free paths; "/schemes/*" covers every scheme page,
 * "/portals/*" every portal page and "/life/*" every life-moment page. Service pages open on a light hero, as do the
 * Impact section's reading pages (portfolio, how we invest, key figures, a story, a project). In About and
 * Resources (T7) the About page, careers, the help centre and search open dark; the reading and library
 * pages (history, leadership, governance, news, publications, laws, contact, privacy) open light.
 */
const darkHeroPaths = [
  "/",
  "/schemes",
  "/schemes/*",
  "/portals",
  "/portals/*",
  "/services",
  "/individuals",
  "/employers",
  "/health-facilities",
  "/life/*",
  "/impact",
  "/impact/investment",
  "/impact/stories",
  "/about",
  "/help",
  "/search",
  "/careers",
];

/** True when the language-free `path` opens on a dark hero. */
export function hasDarkHero(path: string): boolean {
  const clean = path.split(/[?#]/)[0].replace(/\/$/, "") || "/";
  return darkHeroPaths.some((p) => (p.endsWith("/*") ? clean.startsWith(p.slice(0, -1)) : clean === p));
}

/** tel:, mailto: and http(s) links leave the site. */
export function isExternal(path: string): boolean {
  return /^(https?:|tel:|mailto:)/.test(path);
}

/** True when the internal path (without language, query or hash) has a page. */
export function isBuilt(path: string): boolean {
  if (isExternal(path)) return true;
  const clean = path.split(/[?#]/)[0].replace(/\/$/, "") || "/";
  return builtPaths.has(clean);
}
