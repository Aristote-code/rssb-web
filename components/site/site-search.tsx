"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type SiteSearchProps = {
  lang: Lang;
  id: string;
  label: string;
  hideLabel?: boolean;
  placeholder: string;
  submit: string;
  className?: string;
  /** The submit as the stage's white filled button (a page hero's one white button). */
  solidSubmit?: boolean;
};

/**
 * The site search on the indigo surfaces (hero, search panel, phone sheet): a GET form to
 * /[lang]/search?q= with role="search", a visible label, a hairline field with no fill, and the
 * on-brand Button at the field's height. Enter submits; it works without scripts.
 */
export const SiteSearch = React.forwardRef<HTMLInputElement, SiteSearchProps>(function SiteSearch(
  { lang, id, label, hideLabel = false, placeholder, submit, className, solidSubmit = false },
  ref,
) {
  return (
    <form role="search" aria-labelledby={`${id}-label`} action={`/${lang}/search`} method="get" className={cn("flex w-full flex-col gap-8", className)}>
      <label id={`${id}-label`} htmlFor={id} className={hideLabel ? "sr-only" : "text-caption-medium text-secondary"}>
        {label}
      </label>
      <div className="flex gap-8">
        <div className="relative min-w-0 flex-1">
          <span className="pointer-events-none absolute inset-y-0 left-16 flex items-center text-icon-default">
            <Icon name="search-normal" size={20} />
          </span>
          {/* RSSB-GAP: variant · SearchField / Input on the solid indigo (no fill, hairline edge, white focus ring) · components/site/site-search.tsx · a native input styled with tokens beside the on-brand Button · SearchField and Input only draw the bg-surface field and the primary submit, which read as a second, grey dark on the indigo */}
          <input
            ref={ref}
            id={id}
            name="q"
            type="search"
            autoComplete="off"
            placeholder={placeholder}
            className="h-control-lg-height w-full rounded-md border border-default bg-transparent pl-48 pr-16 font-sans text-content-regular text-primary placeholder:text-muted transition-colors duration-site-quick ease-site hover:border-strong focus-visible:focus-ring focus-visible:focus-ring-inverse"
          />
        </div>
        {solidSubmit ? (
          <button type="submit" className="site-solid-button h-control-lg-height shrink-0 text-content-regular focus-visible:focus-ring focus-visible:focus-ring-inverse">
            {submit}
          </button>
        ) : (
          <Button type="submit" variant="on-brand" size="lg" className="shrink-0">
            {submit}
          </Button>
        )}
      </div>
    </form>
  );
});
