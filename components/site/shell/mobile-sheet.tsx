"use client";

import * as React from "react";
import { LanguageLinks } from "@/components/site/shell/language-links";
import { Logo } from "@/components/site/shell/logo";
import { SiteLink } from "@/components/site/site-link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SiteSearch } from "@/components/site/site-search";
import type { NavMenu, PortalSignIn, Resolved } from "@/content/types";
import type { UiDictionary } from "@/content/ui/en";
import type { Lang } from "@/lib/i18n";

type MobileSheetProps = {
  lang: Lang;
  open: boolean;
  onClose: () => void;
  nav: Resolved<NavMenu>[];
  portals: Resolved<PortalSignIn>[];
  helpNumber: string;
  helpLabel: string;
  ui: UiDictionary;
};

const FOCUSABLE = 'a[href], a[tabindex="0"], button:not([disabled]), input:not([disabled]), [tabindex="0"]';

/**
 * The menu below 1024: a full-screen sheet with the search, the six menus as accordion rows, Sign in
 * (the four portals), the language and the free line. Focus is trapped inside while it is open, Escape closes it and puts
 * focus back on the menu button, and the page behind does not scroll.
 */
export function MobileSheet({ lang, open, onClose, nav, portals, helpNumber, helpLabel, ui }: MobileSheetProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const wasOpen = React.useRef(false);

  React.useEffect(() => {
    const root = document.documentElement;
    if (open) {
      wasOpen.current = true;
      root.style.overflow = "hidden";
      window.requestAnimationFrame(() => closeRef.current?.focus());
    } else {
      root.style.overflow = "";
      if (wasOpen.current) document.getElementById("site-menu-button")?.focus();
      wasOpen.current = false;
    }
    return () => {
      root.style.overflow = "";
    };
  }, [open]);

  // The sheet is for phones and tablets: close it when the window grows past 1024.
  React.useEffect(() => {
    if (!open) return;
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = () => query.matches && onClose();
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [open, onClose]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== "Tab" || !ref.current) return;
    const items = Array.from(ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      ref={ref}
      id="site-sheet"
      role="dialog"
      aria-modal="true"
      aria-label={ui.menu}
      data-theme="dark"
      data-open={open}
      onKeyDown={onKeyDown}
      className="site-pop site-sheet site-shell fixed inset-0 z-overlay overflow-y-auto text-primary lg:hidden"
    >
      <div className="site-shell sticky top-0 z-sticky border-b border-default">
        <div className="flex h-64 items-center justify-between px-16 sm:px-24">
          <Logo lang={lang} label={ui.home} />
          <Button ref={closeRef} variant="on-brand-ghost" size="md" leadingIcon="close" onClick={onClose}>
            {ui.closeMenu}
          </Button>
        </div>
      </div>
      <div className="flex flex-col gap-32 px-16 pb-64 pt-24 sm:px-24">
        <SiteSearch lang={lang} id="sheet-search" label={ui.searchSite} hideLabel placeholder={ui.searchPlaceholder} submit={ui.search} />

        <Accordion variant="flush" type="single" collapsible toggleAll={false}>
          {nav.map((menu) => (
            <AccordionItem key={menu.id} value={menu.id} headingLevel={2}>
              <AccordionTrigger>{menu.label}</AccordionTrigger>
              <AccordionContent>
                <div className="flex flex-col gap-24 pb-8">
                  {menu.groups.map((group) => (
                    <div key={group.name} className="flex flex-col gap-4">
                      <p className="text-caption-regular text-muted">{group.name}</p>
                      <ul className="flex flex-col">
                        {group.items.map((item) => (
                          <li key={item.path}>
                            <SiteLink
                              lang={lang}
                              path={item.path}
                              className="site-sheet-row flex items-center rounded-md text-content-regular text-primary transition-colors duration-site-quick ease-site hover:text-secondary focus-visible:focus-ring focus-visible:focus-ring-inverse"
                            >
                              {item.title}
                            </SiteLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  {menu.featured ? (
                    <SiteLink
                      lang={lang}
                      path={menu.featured.path ?? "/news"}
                      className="flex flex-col gap-8 rounded-xl border border-default p-16 transition-colors duration-site-quick ease-site hover:bg-on-brand-hover focus-visible:focus-ring focus-visible:focus-ring-inverse"
                    >
                      <span className="text-caption-regular text-muted">
                        {menu.featured.kind} · {menu.featured.date}
                      </span>
                      <span className="text-content-accent text-primary">{menu.featured.title}</span>
                    </SiteLink>
                  ) : null}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <section aria-labelledby="sheet-signin" className="flex flex-col gap-12">
          <h2 id="sheet-signin" className="text-caption-regular text-muted">
            {ui.signInMenu}
          </h2>
          <ul className="flex flex-col gap-8">
            {portals.map((p) => (
              <li key={p.id}>
                <SiteLink
                  lang={lang}
                  path={p.url}
                  className="flex items-center justify-between gap-16 rounded-lg border border-default p-16 transition-colors duration-site-quick ease-site hover:bg-on-brand-hover focus-visible:focus-ring focus-visible:focus-ring-inverse"
                >
                  <span className="flex flex-col">
                    <span className="text-content-accent text-primary">{p.name}</span>
                    <span className="text-caption-regular text-secondary">{p.audience}</span>
                  </span>
                  <Icon name="arrow-right" size={16} className="text-icon-default" />
                </SiteLink>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="sheet-language" className="flex flex-col gap-12">
          <h2 id="sheet-language" className="text-caption-regular text-muted">
            {ui.languageLabel}
          </h2>
          <LanguageLinks lang={lang} label={ui.languageLabelSheet} />
        </section>

        <a href={`tel:${helpNumber}`} className="flex items-center gap-8 rounded-md text-content-regular text-secondary focus-visible:focus-ring focus-visible:focus-ring-inverse">
          <span>
            {helpLabel} <span className="tabular-nums text-primary">{helpNumber}</span>
          </span>
        </a>
      </div>
    </div>
  );
}
