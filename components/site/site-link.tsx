import NextLink from "next/link";
import * as React from "react";
import { href as withLang, type Lang } from "@/lib/i18n";
import { isBuilt, isExternal } from "@/lib/routes";

export type SiteLinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  lang: Lang;
  /** A language-free site path ("/schemes/pension"), or an external, tel: or mailto: address. */
  path: string;
};

/**
 * Every link on the site. Built pages get a next/link; a page that does not exist yet keeps its
 * link (so the site map is complete) but is aria-disabled, focusable and goes nowhere
 * (docs/UNBUILT.md). External addresses and same-page anchors ("#features") are plain anchors.
 */
export const SiteLink = React.forwardRef<HTMLAnchorElement, SiteLinkProps>(function SiteLink({ lang, path, children, ...props }, ref) {
  // External addresses, and anchors on the same page ("#features"), are plain links.
  if (isExternal(path) || path.startsWith("#")) {
    return (
      <a ref={ref} href={path} {...props}>
        {children}
      </a>
    );
  }
  if (!isBuilt(path)) {
    return (
      <a ref={ref} role="link" aria-disabled="true" tabIndex={0} data-unbuilt={path} {...props}>
        {children}
      </a>
    );
  }
  return (
    <NextLink ref={ref} href={withLang(lang, path)} {...props}>
      {children}
    </NextLink>
  );
});
