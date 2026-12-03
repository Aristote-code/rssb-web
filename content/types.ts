/**
 * The content model. One set of types for the seed (content/seed/), the Sanity schemas
 * (sanity/schemas/) and the pages. Text that differs by language is `Localized` ({ en, rw });
 * the getters in lib/content.ts resolve it to plain strings for one language (`Resolved<T>`).
 *
 * Paths are language-free ("/schemes/pension"); `href(lang, path)` adds the language.
 */
import type { Localized } from "@/lib/i18n";

export type { Localized };

/* ---------- Site settings (filled in T1) ---------- */

export type NavItem = {
  title: Localized;
  path: string;
  /** One line, under 10 words. */
  description?: Localized;
};

export type NavGroup = {
  name: Localized;
  items: NavItem[];
};

export type NavFeatured = {
  /** The dated "latest" item shown in the menu. */
  title: Localized;
  path?: string;
  date?: string;
  /** TODO(T2/T7): the source news item, once news is filled. */
  check?: boolean;
};

export type NavMenu = {
  id: "schemes" | "services" | "portals" | "impact" | "resources" | "about";
  label: Localized;
  path: string;
  groups: NavGroup[];
  featured?: NavFeatured;
};

export type FooterLink = { title: Localized; path: string };

export type FooterColumn = {
  id: string;
  title: Localized;
  links: FooterLink[];
};

export type ContactKind = "toll-free" | "phone" | "email" | "address" | "postal" | "service-centre";

export type Contact = {
  id: string;
  kind: ContactKind;
  label: Localized;
  value: Localized;
  /** tel:, mailto: or a map link. */
  href?: string;
  source: string;
  check: boolean;
};

export type SocialNetwork = "linkedin" | "x" | "youtube" | "facebook" | "instagram";

export type SocialLink = {
  network: SocialNetwork;
  label: string;
  handle: string;
  url: string;
};

export type PortalSignIn = {
  id: "imisanzu" | "ishema" | "kwivuza" | "ejoheza";
  name: string;
  /** Who signs in here, one line. */
  audience: Localized;
  url: string;
};

export type TopBar = {
  organisation: Localized;
  helpLabel: Localized;
  helpNumber: string;
};

export type SiteSettings = {
  name: Localized;
  shortName: string;
  /** The idea that ties the site together. */
  tagline: Localized;
  topBar: TopBar;
  nav: NavMenu[];
  footer: FooterColumn[];
  contacts: Contact[];
  social: SocialLink[];
  portalSignIn: PortalSignIn[];
};

export type Homepage = {
  headline: Localized;
  /** Figure ids for the proof strip, in order. */
  proofFigureIds: string[];
};

/* ---------- Figures (filled in T1) ---------- */

export type Figure = {
  /** The fact-sheet row: "F-01". */
  id: string;
  /** As printed: "Rwf 3.9 trillion", "12.8%". */
  value: Localized;
  label: Localized;
  /** The date or period the figure is true for: "30 Jun 2026", "FY2025/26". */
  asAt: string;
  /** Short, for the stamp: "press and rssb.rw", "audited". */
  source: Localized;
  /** True when the figure is not audited or official, or the fact sheet asks for a check. */
  check: boolean;
  /** Why it needs checking, from the fact sheet (not shown on the site). */
  note?: string;
};

/* ---------- Collections filled by later tasks (typed now, empty) ---------- */

export type SchemeGroup = "retirement-and-savings" | "health" | "family-and-work";

export type Scheme = {
  id: string;
  slug: string;
  name: Localized;
  group: SchemeGroup;
  summary: Localized;
  /** Figure ids shown on the scheme page. */
  figureIds: string[];
  check: boolean;
};

export type Portal = {
  id: PortalSignIn["id"] | "phone-and-ussd";
  slug: string;
  name: string;
  promise: Localized;
  audience: Localized;
  url?: string;
  figureIds: string[];
  check: boolean;
};

export type Audience = {
  id: "individuals" | "employers" | "health-facilities" | "pensioners" | "self-employed" | "diaspora";
  slug: string;
  name: Localized;
  summary: Localized;
  serviceIds: string[];
};

export type Service = {
  id: string;
  slug: string;
  audience: Audience["id"];
  title: Localized;
  summary: Localized;
  priority: "P1" | "P2" | "P3";
  portalId?: Portal["id"];
  check: boolean;
};

export type Story = {
  id: string;
  slug: string;
  title: Localized;
  summary: Localized;
  date: string;
  /** Up to three stamped figures. */
  figureIds: string[];
  videoUrl?: string;
  check: boolean;
};

export type NewsItem = {
  id: string;
  slug: string;
  title: Localized;
  summary: Localized;
  date: string;
  source: string;
  check: boolean;
};

export type AllocationRow = {
  id: string;
  label: Localized;
  share: string;
  amount: string;
  asAt: string;
  source: Localized;
  check: boolean;
};

export type PortfolioCompany = {
  id: string;
  slug: string;
  name: string;
  sector: Localized;
  summary: Localized;
  check: boolean;
};

export type Investment = {
  allocation: AllocationRow[];
  companies: PortfolioCompany[];
};

export type Leader = {
  id: string;
  name: string;
  role: Localized;
  group: "board" | "management";
  check: boolean;
};

export type Publication = {
  id: string;
  title: Localized;
  kind: "annual-report" | "financial-statements" | "law" | "regulation" | "guide" | "other";
  date: string;
  url?: string;
  check: boolean;
};

export type HelpTopic = {
  id: string;
  slug: string;
  title: Localized;
  schemeId?: string;
  questions: { question: Localized; answer: Localized }[];
  check: boolean;
};

/* ---------- Resolution ---------- */

/** `T` with every Localized resolved to a string for one language. */
export type Resolved<T> = T extends Localized
  ? string
  : T extends (infer U)[]
    ? Resolved<U>[]
    : T extends (...args: never[]) => unknown
      ? T
      : T extends object
        ? { [K in keyof T]: Resolved<T[K]> }
        : T;
