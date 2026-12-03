"use client";

import { usePathname } from "next/navigation";
import * as React from "react";
import { Container } from "@/components/site/container";
import { Logo } from "@/components/site/shell/logo";
import { moveInMenu } from "@/components/site/shell/menu-keys";
import { MobileSheet } from "@/components/site/shell/mobile-sheet";
import { SiteLink } from "@/components/site/site-link";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SiteSearch } from "@/components/site/site-search";
import type { NavMenu, PortalSignIn, Resolved } from "@/content/types";
import type { UiDictionary } from "@/content/ui/en";
import type { Lang } from "@/lib/i18n";
import { hasDarkHero } from "@/lib/routes";

export type SiteHeaderProps = {
  lang: Lang;
  nav: Resolved<NavMenu>[];
  portals: Resolved<PortalSignIn>[];
  helpNumber: string;
  helpLabel: string;
  ui: UiDictionary;
  /** The server-rendered government bar. */
  topBar: React.ReactNode;
};

type Open = NavMenu["id"] | "signin" | "search" | null;

const INTENT_OPEN = 100;
const INTENT_CLOSE = 150;

/**
 * The fixed header: the top bar and the 64 nav. Over the homepage's dark hero the nav is clear
 * until the page has scrolled 80; elsewhere, and while a menu is open, it is the dark surface.
 * Menus are disclosures (a button with aria-expanded controlling a panel of links): they open on
 * click and on hover after 100ms, close on Escape (focus goes back to the button), on a click
 * outside and when focus leaves; arrow keys move between items.
 */
export function SiteHeader({ lang, nav, portals, helpNumber, helpLabel, ui, topBar }: SiteHeaderProps) {
  const pathname = usePathname();
  const darkHero = hasDarkHero(pathname.slice(`/${lang}`.length) || "/");

  const [open, setOpen] = React.useState<Open>(null);
  const [scrolled, setScrolled] = React.useState(false);
  const [collapsed, setCollapsed] = React.useState(false);
  const [sheetOpen, setSheetOpen] = React.useState(false);

  const headerRef = React.useRef<HTMLElement>(null);
  const triggerRefs = React.useRef(new Map<string, HTMLElement>());
  const panelRefs = React.useRef(new Map<string, HTMLElement>());
  const searchRef = React.useRef<HTMLInputElement>(null);
  const openedBy = React.useRef<"hover" | "click" | "key" | null>(null);
  const timer = React.useRef<number | undefined>(undefined);

  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      setCollapsed(y > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  React.useEffect(() => {
    setOpen(null);
    setSheetOpen(false);
  }, [pathname]);

  const clearTimer = () => window.clearTimeout(timer.current);

  const close = React.useCallback((returnFocus = false) => {
    clearTimer();
    setOpen((current) => {
      if (returnFocus && current) window.requestAnimationFrame(() => triggerRefs.current.get(current)?.focus());
      return null;
    });
    openedBy.current = null;
  }, []);

  const show = (id: Exclude<Open, null>, by: "hover" | "click" | "key") => {
    clearTimer();
    openedBy.current = by;
    setOpen(id);
  };

  const focusFirst = (id: string) =>
    window.requestAnimationFrame(() => {
      if (id === "search") searchRef.current?.focus();
      else panelRefs.current.get(id)?.querySelector<HTMLElement>("[data-menu-item]")?.focus();
    });

  const onTriggerClick = (id: Exclude<Open, null>) => {
    if (open === id && openedBy.current === "hover") {
      openedBy.current = "click";
      return;
    }
    if (open === id) return close();
    show(id, "click");
    if (id === "search") focusFirst("search");
  };

  const onTriggerPointerEnter = (id: Exclude<Open, null>) => (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || id === "search") return;
    clearTimer();
    if (open === id) return;
    timer.current = window.setTimeout(() => show(id, "hover"), INTENT_OPEN);
  };

  const onHeaderPointerLeave = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    clearTimer();
    if (openedBy.current !== "hover") return;
    timer.current = window.setTimeout(() => close(), INTENT_CLOSE);
  };

  const onHeaderPointerEnter = () => {
    if (openedBy.current === "hover") clearTimer();
  };

  const triggerIds = [...nav.map((m) => m.id), "search", "signin"] as const;

  const onTriggerKeyDown = (id: Exclude<Open, null>) => (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      show(id, "key");
      focusFirst(id);
    } else if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      const list = triggerIds.filter((t) => triggerRefs.current.get(t)?.offsetParent);
      const at = list.indexOf(id as (typeof triggerIds)[number]);
      const next = list[(at + (event.key === "ArrowRight" ? 1 : -1) + list.length) % list.length];
      event.preventDefault();
      triggerRefs.current.get(next)?.focus();
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      close(true);
    } else if (event.key === "Tab" && !event.shiftKey && open === id && id !== "search") {
      // The panel sits after the nav in the DOM: Tab from an open menu's button goes into its panel.
      event.preventDefault();
      focusFirst(id);
    }
  };

  const onPanelKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close(true);
      return;
    }
    if (open === "search") return;
    if (["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
      if (moveInMenu(event.currentTarget, event.key)) event.preventDefault();
    }
  };

  // Focus leaving the header closes the open menu.
  const onHeaderBlur = (event: React.FocusEvent) => {
    const next = event.relatedTarget as Node | null;
    if (next && headerRef.current?.contains(next)) return;
    if (next === null) return;
    close();
  };

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const solid = !darkHero || scrolled || open !== null;

  const setTrigger = (id: string) => (el: HTMLElement | null) => {
    if (el) triggerRefs.current.set(id, el);
    else triggerRefs.current.delete(id);
  };
  const setPanel = (id: string) => (el: HTMLElement | null) => {
    if (el) panelRefs.current.set(id, el);
    else panelRefs.current.delete(id);
  };

  return (
    <>
      <div aria-hidden="true" data-open={open !== null} onClick={() => close()} className="site-dim fixed inset-0 z-sticky bg-scrim" />
      <header
        ref={headerRef}
        data-collapsed={collapsed && !sheetOpen}
        onPointerLeave={onHeaderPointerLeave}
        onPointerEnter={onHeaderPointerEnter}
        onBlur={onHeaderBlur}
        className="site-header fixed inset-x-0 top-0 z-sticky"
      >
        {topBar}
        <div data-theme="dark" data-solid={solid} className="site-nav site-shell-surface relative h-64 border-b border-default bg-page bg-gradient-guide">
          <Container className="flex h-full items-center gap-24">
            <Logo lang={lang} label={ui.home} priority />
            <nav aria-label={ui.mainNav} className="hidden lg:block">
              <ul className="flex items-center">
                {nav.map((menu) => (
                  <li key={menu.id}>
                    <Button
                      ref={setTrigger(menu.id)}
                      variant="on-brand-ghost"
                      size="sm"
                      trailingIcon="chevron-down"
                      aria-expanded={open === menu.id}
                      aria-controls={`menu-${menu.id}`}
                      onClick={() => onTriggerClick(menu.id)}
                      onPointerEnter={onTriggerPointerEnter(menu.id)}
                      onKeyDown={onTriggerKeyDown(menu.id)}
                    >
                      {menu.label}
                    </Button>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="ml-auto flex items-center gap-8">
              <Button
                ref={setTrigger("search")}
                variant="on-brand-ghost"
                size="sm"
                iconOnly
                aria-label={ui.openSearch}
                aria-expanded={open === "search"}
                aria-controls="menu-search"
                onClick={() => onTriggerClick("search")}
                onKeyDown={onTriggerKeyDown("search")}
                className="hidden lg:inline-flex"
              >
                <Icon name="search-normal" />
              </Button>
              <span className="hidden rounded-md border border-default lg:inline-flex">
                <Button
                  ref={setTrigger("signin")}
                  variant="on-brand-ghost"
                  size="sm"
                  trailingIcon="chevron-down"
                  aria-expanded={open === "signin"}
                  aria-controls="menu-signin"
                  onClick={() => onTriggerClick("signin")}
                  onPointerEnter={onTriggerPointerEnter("signin")}
                  onKeyDown={onTriggerKeyDown("signin")}
                >
                  {ui.signIn}
                </Button>
              </span>
              <Button
                variant="on-brand-ghost"
                size="md"
                leadingIcon="menu"
                aria-expanded={sheetOpen}
                aria-controls="site-sheet"
                aria-label={ui.openMenu}
                onClick={() => setSheetOpen(true)}
                className="lg:hidden"
                id="site-menu-button"
              >
                {ui.menu}
              </Button>
            </div>
          </Container>

          {nav.map((menu) => (
            <MegaMenu
              key={menu.id}
              lang={lang}
              menu={menu}
              open={open === menu.id}
              latestLabel={ui.latest}
              panelRef={setPanel(menu.id)}
              onKeyDown={onPanelKeyDown}
            />
          ))}

          <div
            id="menu-search"
            ref={setPanel("search")}
            data-open={open === "search"}
            onKeyDown={onPanelKeyDown}
            className="site-pop site-shell-surface absolute inset-x-0 top-full hidden border-b border-default bg-page bg-gradient-guide lg:block"
          >
            <Container className="site-menu-panel">
              <SiteSearch ref={searchRef} lang={lang} id="panel-search" label={ui.searchSite} placeholder={ui.searchPlaceholder} submit={ui.search} className="site-hero-search" />
            </Container>
          </div>

          <Container className="relative">
            <div
              id="menu-signin"
              ref={setPanel("signin")}
              data-open={open === "signin"}
              onKeyDown={onPanelKeyDown}
              className="site-pop site-signin site-shell-surface absolute end-16 top-full hidden rounded-xl border border-default bg-page bg-gradient-guide p-8 shadow-float sm:end-24 lg:block"
            >
              <p className="px-12 pb-8 pt-12 text-caption-regular text-muted">{ui.signInMenu}</p>
              <ul data-menu-col="">
                {portals.map((p) => (
                  <li key={p.id}>
                    <SiteLink
                      lang={lang}
                      path={p.url}
                      data-menu-item=""
                      className="flex items-center justify-between gap-16 rounded-lg p-12 transition-colors duration-site-quick ease-site hover:bg-on-brand-hover focus-visible:focus-ring focus-visible:focus-ring-inverse"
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
            </div>
          </Container>
        </div>
      </header>
      <MobileSheet
        lang={lang}
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        nav={nav}
        portals={portals}
        helpNumber={helpNumber}
        helpLabel={helpLabel}
        ui={ui}
              />
    </>
  );
}

type MegaMenuProps = {
  lang: Lang;
  menu: Resolved<NavMenu>;
  open: boolean;
  latestLabel: string;
  panelRef: (el: HTMLElement | null) => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => void;
};

/** PATTERNS §3.2, the RSSB recipe: three groups 264 apart, a dated card on the right, any further group as a strip under them. */
function MegaMenu({ lang, menu, open, latestLabel, panelRef, onKeyDown }: MegaMenuProps) {
  const columns = menu.groups.slice(0, 3);
  const strips = menu.groups.slice(3);
  return (
    <div
      id={`menu-${menu.id}`}
      ref={panelRef}
      data-open={open}
      onKeyDown={onKeyDown}
      className="site-pop site-shell-surface absolute inset-x-0 top-full hidden border-b border-default bg-page bg-gradient-guide lg:block"
    >
      <Container className="site-menu-panel flex items-start justify-between gap-24">
        <div className="site-menu-grid min-w-0 flex-1">
          {columns.map((group) => (
            <div key={group.name} data-menu-col="" className="flex flex-col">
              <p className="pb-12 text-caption-regular text-muted">{group.name}</p>
              <ul className="flex flex-col">
                {group.items
                  .filter((item) => item.description)
                  .map((item) => (
                    <li key={item.path}>
                      <SiteLink
                        lang={lang}
                        path={item.path}
                        data-menu-item=""
                        className="site-menu-item -mx-12 flex flex-col justify-center rounded-md px-12 transition-colors duration-site-quick ease-site hover:bg-on-brand-hover focus-visible:focus-ring focus-visible:focus-ring-inverse"
                      >
                        <span className="text-content-regular text-primary">{item.title}</span>
                        <span className="text-caption-regular text-secondary">{item.description}</span>
                      </SiteLink>
                    </li>
                  ))}
              </ul>
              {group.items
                .filter((item) => !item.description)
                .map((item) => (
                  <SiteLink
                    key={item.path}
                    lang={lang}
                    path={item.path}
                    data-menu-item=""
                    className="mt-12 inline-flex w-fit items-center gap-4 rounded-sm text-caption-medium text-primary underline underline-offset-4 transition-colors duration-site-quick ease-site hover:text-secondary focus-visible:focus-ring focus-visible:focus-ring-inverse"
                  >
                    {item.title}
                    <Icon name="arrow-right" size={16} />
                  </SiteLink>
                ))}
            </div>
          ))}
        </div>
        {menu.featured ? (
          <div data-menu-col="" className="flex shrink-0 flex-col">
            <p className="pb-12 text-caption-regular text-muted">{latestLabel}</p>
            <SiteLink
              lang={lang}
              path={menu.featured.path ?? "/news"}
              data-menu-item=""
              className="site-menu-featured flex flex-col justify-between gap-16 rounded-xl border border-default p-24 transition-colors duration-site-quick ease-site hover:bg-on-brand-hover focus-visible:focus-ring focus-visible:focus-ring-inverse"
            >
              <span className="flex flex-col gap-8">
                <span className="font-mono text-site-stamp text-secondary">
                  {menu.featured.kind} · {menu.featured.date}
                </span>
                <span className="text-content-accent text-primary">{menu.featured.title}</span>
              </span>
              <Icon name="arrow-right" size={20} className="text-icon-default" />
            </SiteLink>
          </div>
        ) : null}
      </Container>
      {strips.map((group) => (
        <div key={group.name} className="border-t border-default">
          <Container data-menu-col="" className="flex flex-wrap items-center gap-x-24 gap-y-8 py-16">
            <p className="text-caption-regular text-muted">{group.name}</p>
            <ul className="flex flex-wrap items-center gap-x-24 gap-y-8">
              {group.items.map((item) => (
                <li key={item.path}>
                  <SiteLink
                    lang={lang}
                    path={item.path}
                    data-menu-item=""
                    className="rounded-sm text-caption-medium text-secondary transition-colors duration-site-quick ease-site hover:text-primary focus-visible:focus-ring focus-visible:focus-ring-inverse"
                  >
                    {item.title}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      ))}
    </div>
  );
}
