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
]);

/**
 * Pages that open on a dark hero band (the home hero, PageHero tone="dark"): the nav sits over it,
 * transparent, until the page scrolls. Language-free paths; "/schemes/*" covers every scheme page and
 * "/portals/*" every portal page.
 */
const darkHeroPaths = ["/", "/schemes", "/schemes/*", "/portals", "/portals/*"];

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
