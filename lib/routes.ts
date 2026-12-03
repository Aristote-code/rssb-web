/**
 * Which site paths have a page yet. A link to any other internal path renders, but is marked
 * aria-disabled and does not navigate (components/site/site-link.tsx); every such path is listed in
 * docs/UNBUILT.md. Add a path here when its page ships, and remove its row there.
 */
export const builtPaths: ReadonlySet<string> = new Set(["/", "/styleguide"]);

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
