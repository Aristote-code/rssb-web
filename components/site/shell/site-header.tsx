"use client";

import Image from "next/image";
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
import type { ImageRef, NavGroup, NavMenu, PortalSignIn, Resolved } from "@/content/types";
import type { UiDictionary } from "@/content/ui/en";
import { languages, type Lang } from "@/lib/i18n";
import { hasDarkHero } from "@/lib/routes";

/** The picture of the page a menu's "Latest" item links to, where that page has one. */
export type FeaturedImages = Partial<Record<NavMenu["id"], Resolved<ImageRef>>>;

export type SiteHeaderProps = {
  lang: Lang;
  nav: Resolved<NavMenu>[];
  portals: Resolved<PortalSignIn>[];
  helpNumber: string;
  helpLabel: string;
  ui: UiDictionary;
  featuredImages: FeaturedImages;
};

type Open = NavMenu["id"] | "signin" | "lang" | "search" | null;
type OpenId = Exclude<Open, null>;

const INTENT_OPEN = 100;
const INTENT_CLOSE = 150;

/**
 * The fixed header, after harvey.ai (owner's request, 7 Dec 2026): one full-bleed bar, 72 tall from
 * 1024 (64 below), the logo 32 from the left edge, the six menus centred in the viewport (from 1280;
 * after the logo between 1024 and 1280), and on the right the search, the language (a clear
 * button with a globe, as on ishema.rssb.rw) and Sign in (the one white button). Over a dark hero the bar is clear until the page has
 * scrolled 80; elsewhere, and while a menu is open, it is the navy shell surface with a hairline.
 * The mega-menu panels under the six menus follow framer.com instead (owner, 8 Dec 2026): see MegaMenu.
 *
 * Menus are disclosures (a button with aria-expanded controlling a panel of links): they open on
 * click and on hover after 100ms, close on Escape (focus goes back to the button), on a click
 * outside and when focus leaves; one is open at a time, and moving from one to the next swaps the
 * panels with no close-and-open flash. Arrow keys move between the triggers and inside a panel.
 * Below 1024 the bar holds the logo and the Menu button, which opens the full-screen sheet.
 */
export function SiteHeader({ lang, nav, portals, helpNumber, helpLabel, ui, featuredImages }: SiteHeaderProps) {
  const pathname = usePathname() ?? `/${lang}`;
  const rest = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "") || "/";
  const darkHero = hasDarkHero(rest);

  const [open, setOpen] = React.useState<Open>(null);
  const openRef = React.useRef<Open>(null);
  React.useEffect(() => {
    openRef.current = open;
  }, [open]);
  const [swap, setSwap] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [sheetOpen, setSheetOpen] = React.useState(false);

  const headerRef = React.useRef<HTMLElement>(null);
  const triggerRefs = React.useRef(new Map<string, HTMLElement>());
  const panelRefs = React.useRef(new Map<string, HTMLElement>());
  const searchRef = React.useRef<HTMLInputElement>(null);
  const openedBy = React.useRef<"hover" | "click" | "key" | null>(null);
  const timer = React.useRef<number | undefined>(undefined);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  React.useEffect(() => {
    setOpen(null);
    setSwap(false);
    setSheetOpen(false);
  }, [pathname]);

  const clearTimer = () => window.clearTimeout(timer.current);

  const close = React.useCallback((returnFocus = false) => {
    clearTimer();
    setSwap(false);
    setOpen((current) => {
      if (returnFocus && current) window.requestAnimationFrame(() => triggerRefs.current.get(current)?.focus());
      return null;
    });
    openedBy.current = null;
  }, []);

  const show = (id: OpenId, by: "hover" | "click" | "key") => {
    clearTimer();
    openedBy.current = by;
    // From one open menu straight to another: swap the panels without the fade.
    setSwap(openRef.current !== null && openRef.current !== id);
    setOpen(id);
  };

  const focusFirst = (id: string) =>
    window.requestAnimationFrame(() => {
      if (id === "search") searchRef.current?.focus();
      else panelRefs.current.get(id)?.querySelector<HTMLElement>("[data-menu-item]")?.focus();
    });

  const onTriggerClick = (id: OpenId) => {
    if (open === id && openedBy.current === "hover") {
      openedBy.current = "click";
      return;
    }
    if (open === id) return close();
    show(id, "click");
    if (id === "search") focusFirst("search");
  };

  const onTriggerPointerEnter = (id: OpenId) => (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || id === "search") return;
    clearTimer();
    if (open === id) return;
    timer.current = window.setTimeout(() => show(id, "hover"), INTENT_OPEN);
  };

  const onTriggerPointerLeave = (event: React.PointerEvent) => {
    // Leaving a trigger before the intent delay is up cancels the pending open.
    if (event.pointerType === "mouse" && openedBy.current !== "hover") clearTimer();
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

  const triggerIds: OpenId[] = [...nav.map((m) => m.id), "search", "lang", "signin"];

  const onTriggerKeyDown = (id: OpenId) => (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      show(id, "key");
      focusFirst(id);
    } else if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      const list = triggerIds.filter((t) => triggerRefs.current.get(t)?.offsetParent);
      const at = list.indexOf(id);
      const next = list[(at + (event.key === "ArrowRight" ? 1 : -1) + list.length) % list.length];
      event.preventDefault();
      triggerRefs.current.get(next)?.focus();
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      close(true);
    } else if (event.key === "Tab" && !event.shiftKey && open === id && id !== "search") {
      // The panels sit after the bar's controls in the DOM: Tab from an open menu's button goes into its panel.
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

  const solid = !darkHero || scrolled || open !== null || sheetOpen;

  const setTrigger = (id: string) => (el: HTMLElement | null) => {
    if (el) triggerRefs.current.set(id, el);
    else triggerRefs.current.delete(id);
  };
  const setPanel = (id: string) => (el: HTMLElement | null) => {
    if (el) panelRefs.current.set(id, el);
    else panelRefs.current.delete(id);
  };

  const triggerProps = (id: OpenId) => ({
    ref: setTrigger(id),
    "aria-expanded": open === id,
    "aria-controls": `menu-${id}`,
    onClick: () => onTriggerClick(id),
    onPointerEnter: onTriggerPointerEnter(id),
    onPointerLeave: onTriggerPointerLeave,
    onKeyDown: onTriggerKeyDown(id),
  });

  const current = languages.find((l) => l.code === lang) ?? languages[0];

  return (
    <>
      <div aria-hidden="true" data-theme="dark" data-open={open !== null && open !== "search"} onClick={() => close()} className="site-dim fixed inset-0 z-sticky" />
      <header
        ref={headerRef}
        data-swap={swap}
        onPointerLeave={onHeaderPointerLeave}
        onPointerEnter={onHeaderPointerEnter}
        onBlur={onHeaderBlur}
        className="site-header fixed inset-x-0 top-0 z-sticky"
      >
        <div data-solid={solid} className="site-bar relative flex items-center">
          <div data-theme="dark" className="flex items-center">
            <Logo lang={lang} label={ui.home} priority />
          </div>

          <nav aria-label={ui.mainNav} data-theme="dark" className="site-menubar hidden lg:block">
            <ul className="flex h-full items-center">
              {nav.map((menu) => (
                <li key={menu.id} className="flex h-full items-center">
                  {/* RSSB-GAP: component · a menu-bar trigger (the word, a 16 chevron 4 after it, no box, a 1px rule under the open one) · components/site/shell/site-header.tsx · a plain button with RSSB classes and the RSSB Icon · Button's link variant underlines at rest and its boxed variants pad the label 16 from a 36 box (owner's request: the chevron right next to the word, after harvey.ai) */}
                  <button
                    type="button"
                    {...triggerProps(menu.id)}
                    className="site-menu-trigger site-flip flex items-center gap-4 rounded-sm text-caption-medium text-muted transition-colors duration-site-quick ease-site hover:text-primary focus-visible:focus-ring focus-visible:focus-ring-inverse aria-expanded:text-primary"
                  >
                    {menu.label}
                    <Icon name="chevron-down" size={16} />
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ms-auto flex items-center gap-12">
            <div data-theme="dark" className="hidden items-center gap-12 lg:flex">
              <Button {...triggerProps("search")} variant="on-brand-ghost" size="sm" iconOnly aria-label={ui.openSearch}>
                <Icon name="search-normal" />
              </Button>
              {/* The language, as on ishema.rssb.rw: a clear button, no border, the language then a globe. */}
              <Button {...triggerProps("lang")} variant="on-brand-ghost" size="sm" trailingIcon="global">
                <span className="sr-only">{`${ui.languageLabel}: `}</span>
                <span lang={current.code} className="site-xl-hide">
                  {current.code.toUpperCase()}
                </span>
                <span lang={current.code} className="site-xl-show">
                  {current.name}
                </span>
              </Button>
            </div>
            {/* The one white button on the bar (Harvey's "Request a Demo"): the light theme's outline Button, so this
                control sits outside the bar's dark-themed parts. RSSB-GAP: variant · a solid white Button for a dark
                surface · components/site/shell/site-header.tsx · Button outline in the light theme · on-brand is
                indigo and the dark theme's outline fills with a grey surface. */}
            <Button {...triggerProps("signin")} variant="outline" size="sm" trailingIcon="chevron-down" className="site-flip hidden lg:inline-flex">
              {ui.signIn}
            </Button>
            <div data-theme="dark" className="lg:hidden">
              <Button
                variant="on-brand-ghost"
                size="md"
                leadingIcon="menu"
                aria-expanded={sheetOpen}
                aria-controls="site-sheet"
                aria-label={ui.openMenu}
                onClick={() => setSheetOpen(true)}
                id="site-menu-button"
              >
                {ui.menu}
              </Button>
            </div>
          </div>

          {nav.map((menu) => (
            <MegaMenu
              key={menu.id}
              lang={lang}
              menu={menu}
              image={featuredImages[menu.id]}
              open={open === menu.id}
              latestLabel={ui.latest}
              panelRef={setPanel(menu.id)}
              onKeyDown={onPanelKeyDown}
            />
          ))}

          <div
            id="menu-search"
            ref={setPanel("search")}
            data-theme="dark"
            data-open={open === "search"}
            onKeyDown={onPanelKeyDown}
            className="site-pop site-shell site-under-bar absolute inset-x-0 hidden border-b border-default lg:block"
          >
            <Container className="py-32">
              <SiteSearch ref={searchRef} lang={lang} id="panel-search" label={ui.searchSite} placeholder={ui.searchPlaceholder} submit={ui.search} className="site-hero-search" />
            </Container>
          </div>

          <div
            id="menu-lang"
            ref={setPanel("lang")}
            data-theme="dark"
            data-open={open === "lang"}
            onKeyDown={onPanelKeyDown}
            className="site-pop site-shell site-lang-menu site-menu-end absolute top-full mt-8 hidden rounded-xl border border-default p-8 shadow-float lg:block"
          >
            <p className="px-12 pb-8 pt-12 text-caption-regular text-muted">{ui.languageLabel}</p>
            <ul data-menu-col="">
              {languages.map((l) => (
                <li key={l.code}>
                  <SiteLink
                    lang={l.code}
                    path={rest}
                    hrefLang={l.code}
                    data-menu-item=""
                    aria-current={l.code === lang ? "true" : undefined}
                    className="flex items-center justify-between gap-16 rounded-lg p-12 text-content-regular text-primary transition-colors duration-site-quick ease-site hover:bg-on-brand-hover focus-visible:focus-ring focus-visible:focus-ring-inverse"
                  >
                    <span lang={l.code}>{l.name}</span>
                    {l.code === lang ? <Icon name="tick-circle" size={16} className="text-icon-default" /> : null}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>

          <div
            id="menu-signin"
            ref={setPanel("signin")}
            data-theme="dark"
            data-open={open === "signin"}
            onKeyDown={onPanelKeyDown}
            className="site-pop site-shell site-signin site-menu-end absolute top-full mt-8 hidden rounded-xl border border-default p-8 shadow-float lg:block"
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
  image?: Resolved<ImageRef>;
  open: boolean;
  latestLabel: string;
  panelRef: (el: HTMLElement | null) => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => void;
};

/**
 * The mega-menu, after framer.com (owner, 8 Dec 2026): a navy strip the colour of the bar under it,
 * a hairline at its foot, no dividers. The groups sit side by side from the left in 220 wide
 * columns, the first lined up with the logo: a muted label, then the items as short names only (18,
 * white, muted on hover). A group's hub link ("All services for …", the item with no description)
 * is its last row, muted, with an arrow. On the right, lined up with Sign in, the dated "Latest" card
 * (the linked page's picture where it has one, the title and date at its foot).
 */
function MegaMenu({ lang, menu, image, open, latestLabel, panelRef, onKeyDown }: MegaMenuProps) {
  return (
    <div
      id={`menu-${menu.id}`}
      ref={panelRef}
      data-theme="dark"
      data-open={open}
      onKeyDown={onKeyDown}
      className="site-pop site-shell site-under-bar absolute inset-x-0 hidden border-b border-default lg:block"
    >
      <div className="site-mega flex items-start">
        {menu.groups.map((group) => (
          <MegaGroup key={group.name} lang={lang} group={group} />
        ))}
        {menu.featured ? (
          <div data-menu-col="" className="site-mega-latest ms-auto flex flex-col">
            <p className="site-mega-label text-caption-regular text-muted">{latestLabel}</p>
            <SiteLink
              lang={lang}
              path={menu.featured.path ?? "/news"}
              data-menu-item=""
              className="site-mega-card group relative flex flex-col justify-end overflow-hidden rounded-lg border border-default bg-surface p-12 focus-visible:focus-ring focus-visible:focus-ring-inverse"
            >
              {image ? (
                <>
                  <Image src={image.src} alt="" fill sizes="(min-width: 1024px) 240px, 0px" className="object-cover" />
                  <span aria-hidden="true" className="site-mega-scrim absolute inset-0" />
                </>
              ) : null}
              <span className="relative flex flex-col">
                <span className="text-caption-regular text-primary group-hover:underline group-hover:underline-offset-4">{menu.featured.title}</span>
                <span className="text-caption-regular text-secondary">
                  {menu.featured.kind} · {menu.featured.date}
                </span>
              </span>
            </SiteLink>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** A hub link's title up to its last word (with the space), and the last word on its own. */
const hubLead = (title: string) => title.slice(0, title.lastIndexOf(" ") + 1);
const hubLast = (title: string) => title.slice(title.lastIndexOf(" ") + 1);

/** One group of a mega-menu: the muted label, the items, then the hub link (if any) as the last row. */
function MegaGroup({ lang, group }: { lang: Lang; group: Resolved<NavGroup> }) {
  const items = group.items.filter((item) => item.description);
  const hubs = group.items.filter((item) => !item.description);
  return (
    <div data-menu-col="" className="site-mega-col flex flex-col">
      <p className="site-mega-label text-caption-regular text-muted">{group.name}</p>
      <ul className="site-mega-list flex flex-col">
        {items.map((item) => (
          <li key={item.path}>
            {/* RSSB-GAP: token · an 18/24 regular menu item, tracking about -0.2px (Framer) · components/site/shell/site-header.tsx · text-highlight-medium (18/24) with its weight set to regular and the tracking in .site-mega-item · the 18/24 style is 500 (Semibold in Selawik) and site-lead is 18/28 */}
            <SiteLink
              lang={lang}
              path={item.path}
              data-menu-item=""
              className="site-mega-item flex w-fit rounded-sm text-highlight-medium text-primary transition-colors duration-site-quick ease-site hover:text-muted focus-visible:focus-ring focus-visible:focus-ring-inverse"
            >
              {item.title}
            </SiteLink>
          </li>
        ))}
        {hubs.map((item) => (
          <li key={item.path}>
            <SiteLink
              lang={lang}
              path={item.path}
              data-menu-item=""
              className="site-mega-item block w-fit rounded-sm text-highlight-medium text-muted transition-colors duration-site-quick ease-site hover:text-primary focus-visible:focus-ring focus-visible:focus-ring-inverse"
            >
              {/* The arrow stays with the last word, so a hub link that wraps never leaves it alone on a line. */}
              {hubLead(item.title)}
              <span className="whitespace-nowrap">
                {hubLast(item.title)}
                <Icon name="arrow-right" size={16} className="ms-4 inline-block align-middle" />
              </span>
            </SiteLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
