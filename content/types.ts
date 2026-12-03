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
  /** The dated "latest" item shown in the menu: a row of topics/news-timeline.md. */
  title: Localized;
  path?: string;
  /** As printed: "1 Sep 2026", "Nov 2026". */
  date: string;
  /** Short kind shown above the title: "News", "Coming up". */
  kind: Localized;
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
  /** "An official website of the Government of Rwanda". */
  official: Localized;
  /** The shorter line for phones: "Government of Rwanda". */
  officialShort: Localized;
  helpLabel: Localized;
  helpNumber: string;
};

/** The closing help band, at the top of the footer on every page. */
export type HelpBand = {
  heading: Localized;
  cells: { id: string; icon: string; title: Localized; body: Localized; link: { label: Localized; path: string } }[];
};

export type LegalLine = {
  copyright: Localized;
  links: { title: Localized; path: string }[];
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
  helpBand: HelpBand;
  legal: LegalLine;
};

/** An image in public/ with its real size and what it shows. */
export type ImageRef = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  /** Shown in a small caption where the licence asks for it (public/images/CREDITS.md). */
  credit?: Localized;
};

export type LinkRef = { label: Localized; path: string };

/** A design-system icon name (specs/icon.spec.json). */
export type IconRef = string;

export type HomeTask = { title: Localized; path: string; icon: IconRef };

export type Homepage = {
  headline: Localized;
  /** Figure ids for the proof strip, in order. */
  proofFigureIds: string[];
  hero: {
    /** The dated notice link above the headline. */
    notice: LinkRef & { date: string };
    lead: Localized;
    searchLabel: Localized;
    searchPlaceholder: Localized;
    searchSubmit: Localized;
    tasksLabel: Localized;
    tasks: HomeTask[];
  };
  proof: { heading: Localized };
  audiences: { heading: Localized; tabsLabel: Localized; hubLabel: Localized; signInLabel: Localized };
  schemes: { heading: Localized; lead: Localized; link: LinkRef };
  lifeline: { heading: Localized; lead: Localized; regionLabel: Localized; schemesLabel: Localized };
  portals: { heading: Localized; lead: Localized; aboutLabel: Localized; signInLabel: Localized; forLabel: Localized };
  stories: { heading: Localized; link: LinkRef; featuredId: string; otherIds: string[]; playLabel: Localized };
  investment: {
    heading: Localized;
    lead: Localized;
    mainFigureId: string;
    figureIds: string[];
    image: ImageRef;
    portfolioHeading: Localized;
    companyIds: string[];
    link: LinkRef;
  };
  trust: { heading: Localized; auditFigureId: string; auditHeading: Localized; auditLine: Localized; auditBody: Localized; link: LinkRef };
  news: { heading: Localized; link: LinkRef; count: number };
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
  /** Short, for the stamp, so it stays on one line: "RSSB", "RSSB results", "audited". */
  source: Localized;
  /** The full source, shown as the stamp's title (tooltip) when it differs from the short one. */
  sourceLong?: Localized;
  /** True when the figure is not audited or official, or the fact sheet asks for a check. */
  check: boolean;
  /** Why it needs checking, from the fact sheet (not shown on the site). */
  note?: string;
  /** The open question or conflict behind `check` (OPEN-QUESTIONS.md, conflicts.md): "Q-35", "K-33". */
  ref?: string;
};

/* ---------- Collections filled by later tasks (typed now, empty) ---------- */

export type SchemeGroup = "retirement-and-savings" | "health" | "family-and-work";

export type PictogramName =
  | "pension"
  | "medical"
  | "mutuelle"
  | "maternity-leave"
  | "occupational-hazards"
  | "ejoheza"
  | "individuals"
  | "employers"
  | "health-facilities";

export type Scheme = {
  id: string;
  slug: string;
  name: Localized;
  group: SchemeGroup;
  summary: Localized;
  /** One line, 8–12 words: what you get. */
  outcome: Localized;
  /** One line: who it covers (the schemes overview cards). */
  covers: Localized;
  /** The contribution in one line, with its stamp (the schemes overview cards). */
  contribution: { text: Localized } & Stamp;
  pictogram: PictogramName;
  /** Figure ids shown on the scheme page. */
  figureIds: string[];
  check: boolean;
  /** The scheme page (SITEMAP T2). */
  page: SchemePage;
};

/* ---------- Page sections (T3): the data each reusable section in components/site/sections takes ---------- */

/** The date and source of a fact: the signature stamp. `ref` keeps the open question (Q-xx, K-xx). */
export type Stamp = {
  asAt: string;
  source: Localized;
  sourceLong?: Localized;
  check: boolean;
  ref?: string;
};

/** Marks a piece of copy that rests on an open question. */
export type Checked = { check?: boolean; ref?: string };

/** A dated change, shown in a NoticeBar: "1 Jan 2027 · The pension contribution rises to 14%". */
export type Notice = Checked & {
  date: string;
  /** Short kind: "Coming up", "New", "Proposed". */
  kind: Localized;
  text: Localized;
  link?: LinkRef;
};

/** A cell of a FeatureGrid: a title and a few words. */
export type FeatureItem = Checked & { id: string; title: Localized; body: Localized; link?: LinkRef };

/** A ruled sub-point under a feature row. */
export type FeaturePoint = Checked & { title: Localized; body: Localized; /** A point that states a number carries its stamp. */ stamp?: Stamp };

/** A diagram drawn from tokens beside a feature row. */
export type Diagram =
  | {
      kind: "weeks";
      /** "Week". */
      unit: Localized;
      total: number;
      /** Consecutive runs of weeks, in order; `to` is the last week of the run. */
      segments: { to: number; label: Localized; accent: boolean }[];
      stamp: Stamp;
    }
  | {
      kind: "split";
      /** Shares of one whole, in order; `share` is a number out of 100. */
      parts: { label: Localized; share: number; display: string; accent: boolean }[];
      stamp: Stamp;
    };

/** One Harvey feature row: a rule, an H3, its paragraph, then a visual and ruled sub-points. */
export type FeatureRow = Checked & {
  id: string;
  title: Localized;
  /** 20–30 words. */
  body: Localized;
  points: FeaturePoint[];
  image?: ImageRef;
  diagram?: Diagram;
};

export type TableColumn = { id: string; label: Localized; align?: "start" | "end" };

export type TableRowData = Checked & {
  id: string;
  /** One value per column id. */
  cells: Record<string, Localized>;
  /** A status word for the row ("In force", "Next"), shown as a Badge after the first cell. */
  status?: { label: Localized; tone: "primary" | "neutral" };
};

/** A bar of a small token-built chart (a rate timeline, a coverage history). */
export type Bar = { id: string; label: string; value: number; display: Localized; current?: boolean };

export type RateTable = {
  id: string;
  /** Names the table for screen readers (the section heading names it on screen). */
  caption: Localized;
  columns: TableColumn[];
  rows: TableRowData[];
  stamp: Stamp;
  /** One line under the table: who pays, what the base is. */
  note?: Localized;
  /** "numeric" (default): short values that fit any width. "text": sentences in the cells, so the
   *  table keeps a readable minimum width and scrolls sideways inside its own region on phones. */
  layout?: "numeric" | "text";
  /** The rate over time, as bars above the table. */
  timeline?: { label: Localized; bars: Bar[] };
};

export type Step = Checked & { id: string; title: Localized; body: Localized; link?: LinkRef };

export type DocumentRef = Checked & {
  id: string;
  title: Localized;
  /** "Law", "Presidential order", "Guide". */
  kind: Localized;
  issuer?: Localized;
  /** As printed: "12 Dec 2024". */
  date: string;
  /** "In force", "Amended", "To confirm". */
  status?: Localized;
  path?: string;
};

export type FaqItem = Checked & { id: string; question: Localized; answer: Localized };

/** A proof card that is not a member story: an RSSB video or a recognition. */
export type ProofCard = {
  topic: Localized;
  title: Localized;
  body?: Localized;
  who?: Localized;
  role?: Localized;
  date: string;
  source: Localized;
  check: boolean;
  ref?: string;
  videoId?: string;
  videoTitle?: string;
  poster?: ImageRef;
};

export type SectionCopy = { heading: Localized; lead?: Localized };

export type SchemePage = {
  meta: { title: Localized; description: Localized };
  hero: { title: Localized; lead: Localized; image: ImageRef; actions: LinkRef[] };
  notice?: Notice;
  numbers: SectionCopy & { figureIds: string[] };
  audience: SectionCopy & { items: FeatureItem[] };
  benefits: SectionCopy & { rows: FeatureRow[]; table?: RateTable & SectionCopy };
  contributions: SectionCopy & { tables: RateTable[]; points?: FeatureItem[]; diagram?: Diagram };
  howTo: SectionCopy & { steps: Step[] };
  /** A Story id from the stories collection, or a card of its own. Left out when the library has none. */
  proof?: SectionCopy & { storyId?: string; card?: ProofCard };
  /** A trend drawn as bars (Mutuelle's coverage since 2003). */
  trend?: SectionCopy & { bars: Bar[]; stamp: Stamp; note?: Localized };
  documents: SectionCopy & { items: DocumentRef[]; link?: LinkRef };
  faq: SectionCopy & { items: FaqItem[] };
  related: SectionCopy;
};

/** The schemes overview (SITEMAP T16). */
export type SchemesOverview = {
  meta: { title: Localized; description: Localized };
  hero: { title: Localized; lead: Localized };
  latest: Notice;
  cards: { coversLabel: Localized; getLabel: Localized; payLabel: Localized; linkLabel: Localized };
  compare: SectionCopy & { table: RateTable };
  guide: SectionCopy & { audiences: FeatureItem[]; momentsLabel: Localized; moments: LinkRef[] };
};

/** Words the scheme pages print around the content. */
export type SchemePageUi = {
  breadcrumbHome: Localized;
  breadcrumbSchemes: Localized;
  /** Read before each step's number: "Step". */
  stepLabel: Localized;
  /** Names a NoticeBar for screen readers: "Latest change". */
  noticeLabel: Localized;
};

export type SchemeGroupInfo = { id: SchemeGroup; name: Localized };

/** A product screen shown in a frame built from tokens. */
export type ProductScreen = {
  frame: "browser" | "phone";
  image: ImageRef;
  /** The address shown in a browser frame. */
  address?: string;
  /**
   * The point to keep in view when the frame shows only part of the screen, as shares (0–1) of the
   * image's width and height. Browser screens are never drawn smaller than three quarters of their
   * size, so their text stays legible; a narrow frame crops around this point instead (T4).
   */
  focus?: { x: number; y: number };
  /** The focus below 768, where only about a third of a browser screen's width fits. */
  focusSmall?: { x: number; y: number };
  /** Draws a screen larger than that floor (RSSB's promotional mock-ups, whose UI sits small in the image). */
  zoom?: number;
};

export type Portal = {
  id: PortalSignIn["id"];
  slug: string;
  name: string;
  promise: Localized;
  audience: Localized;
  /** 20–30 words for the homepage row. */
  summary?: Localized;
  url?: string;
  /** First the main screen, then an optional second (a phone beside a browser). */
  screens?: ProductScreen[];
  figureIds: string[];
  check: boolean;
  /** Three things you can do there, for the portals overview chooser. */
  tasks?: Localized[];
  /** The portal page (SITEMAP T5). */
  page?: PortalPage;
};

/* ---------- Portal pages (T4): the data the new sections take ---------- */

/** One row of a before-and-after comparison: what it took before, what it takes now. */
export type BeforeAfterItem = Checked & {
  id: string;
  /** What is measured, when the row compares two values ("Manual steps to file"). */
  label?: Localized;
  before: Localized;
  after: Localized;
  /** Big values for a figure comparison ("23" → "2"). */
  beforeValue?: Localized;
  afterValue?: Localized;
  stamp?: Stamp;
};

/** A feature of a portal, shown with its own product screen (ScreenShowcase). */
export type PortalFeature = Checked & {
  id: string;
  title: Localized;
  /** 20–30 words. */
  body: Localized;
  screen: ProductScreen;
};

/** A role that uses a portal, and what it does there (RoleGrid). */
export type Role = Checked & {
  id: string;
  title: Localized;
  /** A design-system icon name, drawn in the brand role. */
  icon: IconRef;
  tasks: Localized[];
};

/** An RSSB YouTube video (docs/VIDEOS.md, public/posters/videos.json). */
export type VideoRef = {
  /** The YouTube id. */
  id: string;
  /** The title as published, in its own language. */
  title: string;
  titleLang: "en" | "rw";
  /** What it explains, in the reader's language. */
  about: Localized;
  /** As printed: "25 Mar 2025". */
  date: string;
  /** "Kinyarwanda", "English". */
  language: Localized;
  poster: ImageRef;
  /** Shown as the poster instead, cropped to its legible part, when the video's own thumbnail repeats
   *  another video's (docs/VIDEOS.md: the Ishema tutorials share one 640×480 thumbnail). */
  screen?: ProductScreen;
};

/** A labelled group of plain text chips: the systems, banks and partners a portal works with. */
export type ChipGroup = { id: string; label: Localized; chips: (Checked & { label: Localized })[] };

/** A dated step on a milestone line (topics/news-timeline.md rows marked ✓). */
export type Milestone = Checked & {
  id: string;
  /** As printed: "31 Jan 2023". */
  date: string;
  title: Localized;
  body: Localized;
  source: Localized;
  icon: IconRef;
};

/** A way to get help: a number, an address or a guide. */
export type SupportLine = Checked & {
  id: string;
  label: Localized;
  /** As shown: "4044", "info@rssb.rw". */
  value: Localized;
  /** tel:, mailto: or a page. */
  href?: string;
  note?: Localized;
};

export type PortalPage = {
  meta: { title: Localized; description: Localized };
  hero: {
    /** Who it is for, after the name: "For members, pensioners and survivors". */
    eyebrow: Localized;
    /** The plain promise: the H1. */
    title: Localized;
    lead: Localized;
    /** "See what you can do": jumps to the features. */
    featuresLabel: Localized;
    screen: ProductScreen;
  };
  numbers: SectionCopy & { figureIds: string[] };
  beforeAfter: SectionCopy & { beforeLabel: Localized; afterLabel: Localized; items: BeforeAfterItem[] };
  features: SectionCopy & { listLabel: Localized; items: PortalFeature[] };
  roles: SectionCopy & { items: Role[] };
  start: SectionCopy & { steps: Step[] };
  videos?: SectionCopy & { items: VideoRef[] };
  worksWith: SectionCopy & { groups: ChipGroup[] };
  help: SectionCopy & { lines: SupportLine[]; faqHeading: Localized; faq: FaqItem[] };
  explore: SectionCopy & { portalsLabel: Localized; schemesLabel: Localized; schemeIds: string[] };
  /** schema.org WebApplication: its category. */
  applicationCategory: string;
  /** The languages the portal speaks, as BCP 47 codes. */
  languages: string[];
};

/** The portals overview (SITEMAP T16). */
export type PortalsOverview = {
  meta: { title: Localized; description: Localized };
  hero: { title: Localized; lead: Localized };
  chooser: SectionCopy & { tasksLabel: Localized; aboutLabel: Localized };
  offline: SectionCopy & { lines: SupportLine[]; link: LinkRef };
  milestones: SectionCopy & { items: Milestone[] };
  change: SectionCopy & { beforeLabel: Localized; afterLabel: Localized; items: BeforeAfterItem[] };
  faq: SectionCopy & { items: FaqItem[] };
  explore: SectionCopy & { links: (LinkRef & { line: Localized; pictogram?: PictogramName })[] };
};

/** The phone and USSD page. */
export type PhoneAndUssdPage = {
  meta: { title: Localized; description: Localized };
  hero: { eyebrow: Localized; title: Localized; lead: Localized; actions: LinkRef[] };
  codes: SectionCopy & { table: RateTable };
  howTo: SectionCopy & { steps: Step[] };
  irembo: SectionCopy & { groups: ChipGroup[]; link?: LinkRef };
  faq: SectionCopy & { items: FaqItem[] };
  explore: SectionCopy;
};

/** Words the portal pages print around the content. */
export type PortalPageUi = {
  breadcrumbHome: Localized;
  breadcrumbPortals: Localized;
  /** Read before each step's number: "Step". */
  stepLabel: Localized;
  /** "Sign in to" (+ the portal's name). */
  signInLabel: Localized;
  /** "About" (+ the portal's name). */
  aboutLabel: Localized;
  /** Read before a figure comparison's old and new values: "Before", "Now". */
  beforeLabel: Localized;
  afterLabel: Localized;
  /** Names the language of a video: "In". */
  videoLanguageLabel: Localized;
};

export type AudienceTask = { title: Localized; description: Localized; path: string };

/* ---------- Services, audiences and life moments (T5) ---------- */

/** Who a task is for: the three audiences with a hub and services. */
export type ServiceAudience = "individuals" | "employers" | "health-facilities";

/**
 * Where a fact on a service page comes from: the topic file and heading in
 * rssb-web-research/content/topics ("services/individuals.md › Tasks"). Not shown on the site; it keeps
 * every step traceable.
 */
export type SourceRef = string;

/** One row of a service page's "At a glance" panel. */
export type GlanceItem = Checked & {
  id: "where" | "cost" | "time" | "who" | "when" | "need";
  label: Localized;
  value: Localized;
  /** A line under the value, in the secondary role. */
  note?: Localized;
  source: SourceRef;
};

/**
 * The service page's one primary action: the place to do the task.
 * portal: another site (a portal, Irembo), opened in a new tab, its address shown under the button.
 * dial: a USSD code or a phone number shown large, as text to dial.
 * place: where it happens when there is nothing to open (an employer, a branch), with an optional link.
 */
export type PrimaryAction =
  | { kind: "portal"; label: Localized; url: string; host: string }
  | { kind: "dial"; label: Localized; code: string; note?: Localized }
  | { kind: "place"; label: Localized; text: Localized; link?: LinkRef };

/** A line of a "Before you start" list: a document, a number, a condition. */
export type ChecklistItem = Checked & { id: string; text: Localized; note?: Localized; source?: SourceRef };

/** One action in a service's steps. */
export type ServiceStep = Checked & {
  id: string;
  title: Localized;
  body?: Localized;
  link?: LinkRef;
  source: SourceRef;
};

/** A visual beside the steps: a product screen in its frame, or a photo or graphic. */
export type StepVisual = { kind: "screen"; screen: ProductScreen } | { kind: "image"; image: ImageRef };

/** One way to do a task (Online, By phone, At a branch), with its own steps. */
export type ServiceChannel = {
  id: string;
  /** The tab label: "Online", "By phone", "At a branch". */
  label: Localized;
  steps: ServiceStep[];
  visual?: StepVisual;
  /** One line after the steps. */
  note?: { text: Localized } & Checked;
};

/** A thing that happens after the task: a time, a message, a payment. */
export type NextItem = Checked & { id: string; title: Localized; body: Localized; source: SourceRef; link?: LinkRef };

export type ServicePage = {
  meta: { title: Localized; description: Localized };
  /** The result, in one line under the H1. */
  outcome: Localized;
  primary: PrimaryAction;
  /** A second way in, quieter (a portal's web address when the primary is a dial code). */
  secondary?: PrimaryAction;
  glance: GlanceItem[];
  /** A dated change that affects the task (NoticeBar). */
  notice?: Notice;
  before?: SectionCopy & { items: ChecklistItem[]; table?: RateTable };
  /** One channel, or several shown as Tabs. Empty when the page is a reference (contribution rates). */
  steps?: SectionCopy & { channels: ServiceChannel[] };
  /** A table that is the page's main content (contribution rates). */
  table?: SectionCopy & { table: RateTable };
  /** Banks and other places to pay (ChipList). */
  places?: SectionCopy & { groups: ChipGroup[] };
  video?: SectionCopy & { items: VideoRef[] };
  next?: SectionCopy & { items: NextItem[] };
  /** Questions about the task, answered from the scheme and topic files. */
  faq?: FaqItem[];
  /** The line to call or write to when something is wrong. */
  support: SupportLine[];
  related: { schemeIds: string[]; portalId?: Portal["id"]; serviceIds: string[]; lifeMomentIds?: string[] };
  /** The topic files and headings this page is written from. */
  sources: SourceRef[];
};

export type Service = {
  id: string;
  slug: string;
  audience: ServiceAudience;
  title: Localized;
  /** One line for lists (8–14 words). */
  summary: Localized;
  priority: "P1" | "P2" | "P3";
  portalId?: Portal["id"];
  /** The schemes the task belongs to, for the services filter. */
  schemeIds: string[];
  check: boolean;
  ref?: string;
  /** The topic file and heading the row comes from. */
  source: SourceRef;
  /** The service page (SITEMAP T3), for P1 tasks. */
  page?: ServicePage;
};

/** The services overview (SITEMAP T16). */
export type ServicesOverview = {
  meta: { title: Localized; description: Localized };
  hero: { title: Localized; lead: Localized; searchLabel: Localized; searchPlaceholder: Localized; searchSubmit: Localized };
  list: SectionCopy & {
    /** "Filter tasks". */
    filterLabel: Localized;
    audienceLabel: Localized;
    schemeLabel: Localized;
    /** "{count} tasks" (with {count} replaced). */
    countOne: Localized;
    countOther: Localized;
    clearLabel: Localized;
    emptyLabel: Localized;
    /** Marks a task whose page is coming: "Page coming". */
    comingLabel: Localized;
    hubLabel: Localized;
  };
  moments: SectionCopy;
};

/** Words the service pages print around the content. */
export type ServicePageUi = {
  breadcrumbHome: Localized;
  breadcrumbServices: Localized;
  glanceHeading: Localized;
  stepLabel: Localized;
  /** Names the channel tabs: "Ways to do it". */
  channelsLabel: Localized;
  stepsHeading: Localized;
  beforeHeading: Localized;
  nextHeading: Localized;
  problemsHeading: Localized;
  somethingWrong: Localized;
  relatedHeading: Localized;
  relatedSchemesLabel: Localized;
  relatedTasksLabel: Localized;
  /** Read before a dial code: "Dial". */
  dialLabel: Localized;
  noticeLabel: Localized;
  videoHeading: Localized;
  /** Marks a related task whose page is coming: "Page coming". */
  comingLabel: Localized;
};

/** A dated change for one audience (topics/news-timeline.md rows marked ✓). */
export type DatedChange = Milestone;

export type AudienceHub = {
  meta: { title: Localized; description: Localized };
  hero: {
    eyebrow: Localized;
    title: Localized;
    lead: Localized;
    /** "See your tasks": jumps to the task list. */
    tasksLabel: Localized;
    image?: ImageRef;
    screen?: ProductScreen;
  };
  tasks: SectionCopy & { items: AudienceTask[]; link: LinkRef };
  schemes: SectionCopy & { schemeIds: string[] };
  portal: SectionCopy & { body: Localized; figureId: string; screen: ProductScreen; aboutLabel: Localized };
  changes: SectionCopy & { items: DatedChange[] };
  /** One public story or video, or a band of stamped figures. */
  proof:
    | (SectionCopy & { kind: "story"; storyId: string })
    | (SectionCopy & { kind: "video"; videos: VideoRef[]; figureIds: string[] })
    | (SectionCopy & { kind: "figures"; figureIds: string[] });
  /** Duties and rights, in plain words. */
  duties: SectionCopy & {
    columns: (SectionCopy & { id: string; items: ChecklistItem[] })[];
    table?: RateTable & SectionCopy;
  };
  faq: SectionCopy & { items: FaqItem[] };
  support: SupportLine[];
  more: SectionCopy & { lifeMoments?: boolean; audiencesLabel: Localized };
};

export type Audience = {
  id: "individuals" | "employers" | "health-facilities" | "pensioners" | "self-employed" | "diaspora";
  slug: string;
  name: Localized;
  summary: Localized;
  serviceIds: string[];
  /** The tab label on the homepage. */
  tabLabel?: Localized;
  /** Six top tasks, for the homepage audience switch. */
  tasks?: AudienceTask[];
  image?: ImageRef;
  portalId?: PortalSignIn["id"];
  hubLabel?: Localized;
  pictogram?: PictogramName;
  /** The hub page (SITEMAP T4). */
  hub?: AudienceHub;
};

/** One thing RSSB does at a stage of life: a scheme, what you get, the one rule that matters. */
export type MomentCover = Checked & {
  id: string;
  schemeId: string;
  /** The scheme as people name it here: "Survivors’ pension". */
  title: Localized;
  body: Localized;
  /** The one figure or rule that matters, large: "75%", "8 of 14". */
  value: Localized;
  valueLabel: Localized;
  stamp: Stamp;
  link: LinkRef;
};

export type LifeMomentPage = {
  meta: { title: Localized; description: Localized };
  hero: { title: Localized; lead: Localized; image: ImageRef };
  cover: SectionCopy & { items: MomentCover[] };
  steps: SectionCopy & { items: Step[] };
  goodToKnow: SectionCopy & { items: FeatureItem[] };
  /** A public story for this moment, when the library has one. */
  storyId?: string;
  storyHeading?: Localized;
  sources: SourceRef[];
};

/** A stage of life (services/individuals.md › Life moments). */
export type LifeMoment = {
  id: string;
  slug: string;
  title: Localized;
  /** The design-system icon drawn in the stage's node on the lifeline. */
  icon: IconRef;
  /** The schemes that apply, as people name them. */
  schemes: Localized[];
  nextStep: LinkRef;
  check: boolean;
  /** The life-moment page (SITEMAP T6). */
  page?: LifeMomentPage;
};

/** Words the hubs and life-moment pages print around the content. */
export type AudiencePageUi = {
  breadcrumbHome: Localized;
  signInLabel: Localized;
  /** Names the life-moment line: "Stages of life". */
  momentsLabel: Localized;
  previousLabel: Localized;
  nextLabel: Localized;
  /** "You are here", read on the current stage. */
  currentLabel: Localized;
  stepLabel: Localized;
  storyHeading: Localized;
  otherAudiencesLabel: Localized;
  lifeMomentsLabel: Localized;
};

/** Which scheme or area a story shows: its tag and the stories filter. */
export type StoryTopic = "pension" | "mutuelle" | "investment" | "portals";

export type Story = {
  /** The row in topics/stories.md ("S-11"), or a story idea built from public figures ("I-01"). */
  id: string;
  slug: string;
  title: Localized;
  /** The outcome, in one sentence, in RSSB's words (never an invented quote): the story page's H1. */
  summary: Localized;
  /** Two or three lines of context from stories.md, under the outcome. */
  body?: Localized;
  /** The scheme or area the story shows. */
  topic: Localized;
  topicId: StoryTopic;
  /** Who, as given in stories.md: first names only. */
  who: Localized;
  role?: Localized;
  date: string;
  /** For ordering: "2025-02-11". */
  sortDate: string;
  source: Localized;
  /** Up to three stamped figures. */
  figureIds: string[];
  /** RSSB's own YouTube video id, shown as a poster that loads the player on click. */
  videoId?: string;
  videoTitle?: string;
  poster?: ImageRef;
  /** A photo for the story page when there is no video. */
  image?: ImageRef;
  logo?: ImageRef;
  check: boolean;
  ref?: string;
  /** The story page (SITEMAP T7): three short paragraphs from the library only, and where to go next. */
  page?: StoryPage;
};

export type StoryPage = {
  meta: { title: Localized; description: Localized };
  /** Each paragraph 30–70 words, every fact from topics/**. */
  paragraphs: (Checked & { id: string; text: Localized })[];
  /** The scheme the story belongs to (its page is linked). */
  schemeId?: string;
  /** The one task a reader of this story most likely wants. */
  task?: LinkRef;
  /** Other places to go: a portal, the portfolio. */
  links?: LinkRef[];
  /** Where the facts come from (not shown; keeps each paragraph traceable). */
  sources: SourceRef[];
};

export type NewsItem = {
  id: string;
  slug: string;
  /** In our words (news-timeline.md). */
  title: Localized;
  /** One line. */
  summary: Localized;
  /** As printed: "1 Sep 2026", "Nov 2026". */
  date: string;
  /** For ordering: "2026-09-01", "2026-11". */
  sortDate: string;
  source: string;
  check: boolean;
};

/** A point of a dated series (Money by year, Return by year): its own stamp, because sources differ by year. */
export type SeriesPoint = Checked & {
  id: string;
  /** The period: "FY2023/24", "2003". */
  label: string;
  value: number;
  /** As printed: "Rwf 2,482.5 billion", "12.8%". */
  display: Localized;
  /** The date or period it is true for: "30 Jun 2024". */
  asAt: string;
  /** Short: "audited", "RSSB CEO in IGIHE". */
  source: Localized;
  sourceLong?: Localized;
  /** audited: financial statements; official: rssb.rw or a portal; press: RSSB in the press; plan: a strategic plan. */
  confidence: "audited" | "official" | "press" | "plan";
};

/** A series of values over time, drawn once as a chart or a list and always given as a table. */
export type Series = {
  id: string;
  title: Localized;
  /** One sentence with the point, with numbers (read with the chart). */
  summary: Localized;
  /** The table's first column: "Financial year". */
  categoryLabel: Localized;
  /** The table's value column: "Total assets". */
  valueLabel: Localized;
  /** Written before each value in the chart: "Rwf bn". */
  unit?: string;
  valueFormat?: "number" | "percent";
  points: SeriesPoint[];
  /** One line under the table: what the series counts, what is missing. */
  note?: Localized;
};

/** One part of the assets, by class. `share` is a number out of 100. */
export type AllocationPart = Checked & {
  id: string;
  label: Localized;
  share: number;
  /** As printed: "63%". */
  display: string;
  /** As printed: "Rwf 2.4 trillion". */
  amount: Localized;
  /** What is in it, one line. */
  body: Localized;
};

export type Allocation = { parts: AllocationPart[]; stamp: Stamp; note?: Localized };

export type PortfolioSector = { id: string; name: Localized };

export type PortfolioCompany = {
  id: string;
  slug: string;
  name: string;
  /** company, a fund RSSB invests through, or a project RSSB owns or develops. */
  kind: "company" | "fund" | "project";
  sectorId: string;
  sector: Localized;
  /** What it is, or RSSB's part in it, in one line. */
  summary: Localized;
  /** RSSB's stake or role, only where public and sourced: "100%". */
  position?: Localized;
  /** Since when, as printed: "Aug 2026". */
  since?: string;
  logo?: ImageRef;
  /** The source of the card's facts. */
  stamp?: Stamp;
  check: boolean;
  ref?: string;
};

export type Investment = {
  allocation: Allocation;
  /** Assets by year (the hub's one chart) and return by year (a ranked list). */
  series: Series[];
  sectors: PortfolioSector[];
  companies: PortfolioCompany[];
  /** Landmark projects, as photo-led feature rows. */
  landmarks: FeatureRow[];
  /** 2026 acquisitions and deals, dated. */
  deals: Milestone[];
};

export type CeoMessage = {
  /** The quote in the words it was said, and its language. */
  quote: { text: string; lang: string };
  /** The English (or other) rendering shown large. */
  translation: Localized;
  name: string;
  role: Localized;
  portrait: ImageRef;
  source: Localized;
  check: boolean;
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

/* ---------- Impact, investment, key figures, stories and projects (T6) ---------- */

/** Meta every T6 page carries. */
export type PageMeta = { title: Localized; description: Localized };

/** A large door into a part of a section: one stamped figure or one photo, a title and a line. */
export type DoorCard = {
  id: string;
  title: Localized;
  line: Localized;
  path: string;
  /** The figure shown large on the card (a Figure id). */
  figureId?: string;
  /** Or a photo. */
  image?: ImageRef;
};

/** A cell of a four-cell proof strip: a sentence with its number set apart, and a stamp. */
export type StripCell = Checked & {
  id: string;
  /** The number, in full strength: "Rwf 68.9 billion". */
  value: Localized;
  /** The rest of the sentence: "Inyange’s revenue in 2025". */
  text: Localized;
  stamp: Stamp;
  path?: string;
};

/** The Impact section overview (SITEMAP T16). */
export type ImpactOverview = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized; bigNumber: { figureId: string; line: Localized; link: LinkRef } };
  doors: SectionCopy & { items: DoorCard[] };
  outcomes: SectionCopy & { cells: StripCell[] };
  latest: SectionCopy & { newsIds: string[]; link: LinkRef };
  projects: SectionCopy;
  explore: SectionCopy & { links: (LinkRef & { line: Localized; pictogram?: PictogramName })[] };
};

/** The investment hub (SITEMAP T9). */
export type InvestmentHub = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized; image: ImageRef; actions: LinkRef[] };
  numbers: SectionCopy & { figureIds: string[] };
  growth: SectionCopy & { seriesId: string; points: Localized[]; pointsStamp: Stamp };
  returns: SectionCopy & { seriesId: string };
  allocation: SectionCopy & { sectorsLabel: Localized; sectors: Localized[]; sectorsStamp: Stamp };
  landmarks: SectionCopy & { link: LinkRef };
  deals: SectionCopy & { strategy: Localized; strategyStamp: Stamp };
  portfolio: SectionCopy & { companyIds: string[]; link: LinkRef };
  governance: SectionCopy & { items: FeatureItem[] };
};

/** The portfolio page: every company and project the public record names. */
export type PortfolioPage = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized };
  count: SectionCopy & { figureId: string; note: Localized; noteRef: string };
  list: SectionCopy & {
    filterLabel: Localized;
    sectorLabel: Localized;
    /** "{count} companies and projects". */
    countOne: Localized;
    countOther: Localized;
    clearLabel: Localized;
    emptyLabel: Localized;
    positionLabel: Localized;
    sinceLabel: Localized;
  };
  explore: SectionCopy & { links: (LinkRef & { line: Localized })[] };
};

/** How RSSB invests. */
export type HowWeInvestPage = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized };
  process: SectionCopy & { steps: Step[]; stamp: Stamp };
  turnaround: SectionCopy & { items: FeatureItem[]; stamp: Stamp };
  classes: SectionCopy & { table: RateTable };
  policy: SectionCopy & { table: RateTable; points: FeatureItem[] };
  oversight: SectionCopy & { items: FeatureItem[] };
  strategy: SectionCopy & { body: Localized; stamp: Stamp };
  documents: SectionCopy & { items: DocumentRef[] };
  explore: SectionCopy & { links: (LinkRef & { line: Localized })[] };
};

/** A group of headline figures on the key figures page. */
export type FigureGroup = { id: string; heading: Localized; figureIds: string[] };

/** The key figures page (SITEMAP T17). */
export type KeyFiguresPage = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized };
  groups: FigureGroup[];
  chart: SectionCopy & { seriesId: string };
  /** Series shown as tables, in order. */
  tables: SectionCopy & { seriesIds: string[] };
  /** Money by year, every column, as one plain table. */
  ledger: SectionCopy & { table: RateTable };
  reading: SectionCopy & { items: FeatureItem[] };
};

/** The stories hub (SITEMAP T7). */
export type StoriesHub = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized };
  featuredId: string;
  strip: StripCell[];
  list: SectionCopy & {
    filterLabel: Localized;
    topicLabel: Localized;
    countOne: Localized;
    countOther: Localized;
    clearLabel: Localized;
    emptyLabel: Localized;
    readLabel: Localized;
  };
  topics: { id: StoryTopic; name: Localized }[];
};

/** What a project page reuses from a scheme page, by id, so no text is written twice. */
export type SchemeReuse = {
  schemeId: string;
  /** "benefits" rows (FeatureRows) by id. */
  rowIds?: string[];
  /** Contribution tables by id. */
  tableIds?: string[];
  /** The scheme's trend bars. */
  trend?: boolean;
  documentIds?: string[];
  faqIds?: string[];
};

/** A reform or project page (SITEMAP T8). */
export type Project = {
  id: string;
  slug: string;
  /** Short, for cards and menus. */
  name: Localized;
  meta: PageMeta;
  hero: { eyebrow: Localized; title: Localized; lead: Localized; date: string; status: Localized; pictogram?: PictogramName; actions: LinkRef[] };
  why: SectionCopy & { body: Localized; check?: boolean; ref?: string };
  changes: SectionCopy & { items: FeatureItem[] };
  timeline: SectionCopy & { items: Milestone[] };
  figures?: SectionCopy & { figureIds: string[] };
  reuse: SectionCopy & SchemeReuse;
  documents: SectionCopy;
  faq: SectionCopy;
  sources: SourceRef[];
};

/** Words the T6 pages print around the content. */
export type ImpactPageUi = {
  breadcrumbHome: Localized;
  breadcrumbImpact: Localized;
  breadcrumbInvestment: Localized;
  breadcrumbStories: Localized;
  breadcrumbProjects: Localized;
  playLabel: Localized;
  readStory: Localized;
  /** Read before a figure's value in a strip: "", or a label. */
  sourceLabel: Localized;
  stepLabel: Localized;
  /** The stamped-table column headers. */
  sourceColumn: Localized;
  asAtColumn: Localized;
  confidence: { audited: Localized; official: Localized; press: Localized; plan: Localized };
  /** A story page's sections. */
  storyNumbers: Localized;
  storyScheme: Localized;
  storyMore: Localized;
  storyTask: Localized;
  storyRelated: Localized;
  /** A project page's sections. */
  projectSources: Localized;
  otherProjects: Localized;
  noticeLabel: Localized;
  /** The allocation bar's name for screen readers. */
  allocationLabel: Localized;
  latestSource: Localized;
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
