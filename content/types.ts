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

/** Who runs the site and the free line. The top bar is gone (7 Dec 2026): the government line is in the
 * footer's bottom bar, the free line in the footer and the phone sheet. The name is kept for the CMS. */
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
  /** The licence credit (public/images/CREDITS.md). Listed on /image-credits, never under the image. */
  credit?: Localized;
};

export type LinkRef = { label: Localized; path: string };

/** A photograph chosen to sit behind a figure (a big-number card); `position` is its CSS object-position. */
export type FigurePhoto = { figureId: string; image?: ImageRef; position?: string };

/** A design-system icon name (specs/icon.spec.json). */
export type IconRef = string;

export type HomeTask = { title: Localized; path: string; icon: IconRef };

/** What a hero tile shows: a person, a portal screen, a figure, a place or a scheme's pictogram. */
export type HeroTileKind = "person" | "product" | "number" | "place" | "pictogram";
/** The tile's width at a fixed height: wide (720), medium (600) or phone (248) at 448 tall. */
export type HeroTileShape = "wide" | "medium" | "phone";

/**
 * One tile of the homepage hero's carousel (docs/HERO.md › The tiles). Files live in public/hero/
 * (public/hero/manifest.json). A tile is a looping clip (`video`), a still with a slow zoom
 * (`image`) or, for `number`, a figure from figures.ts counted up in code (`figureId`).
 */
export type HeroTile = {
  /** The row in docs/HERO.md (1–13). */
  id: number;
  row: 1 | 2;
  kind: HeroTileKind;
  shape: HeroTileShape;
  /** A still: person and place tiles (2× the tile size). */
  image?: { src: string; width: number; height: number };
  /** A muted loop with its poster: product and pictogram tiles. */
  video?: { webm: string; mp4: string; poster: string; width: number; height: number };
  /** The one short line on the tile (for a number tile, the label under the figure). */
  caption: Localized;
  /**
   * What the tile shows, for its accessible name (from the manifest's alt text). Number tiles have
   * none: their name is the figure and its label.
   */
  alt?: Localized;
  /** Where the tile goes. */
  path: string;
  /** Number tiles: the figure shown large (figures.ts id). */
  figureId?: string;
  /** The figure the caption quotes (figures.ts id), so a check can hold the two together. */
  captionFigureId?: string;
  /** Required by the photo's licence (public/images/CREDITS.md); listed on /image-credits. */
  credit?: Localized;
};

export type Homepage = {
  /** The full headline sentence: the h1's accessible name, and what shows where no rotation does. */
  headline: Localized;
  /**
   * The hero's rotating last word (docs/HERO.md): `lead` + " " + `words[0]` must equal `headline`
   * in a language for the rotation to show there; otherwise the static headline shows.
   */
  headlineRotation?: { lead: Localized; words: Localized[] };
  /** One short line under the hero headline (after Ishema's "Five Minutes, One Payroll And You're Done"). */
  heroSubheading?: Localized;
  /** The hero carousel (docs/HERO.md): two rows from 768, one row of `phoneTileIds` below. */
  heroTiles: {
    /** Names of the two rows, for screen readers. */
    rowLabels: [Localized, Localized];
    /** The phone row's label. */
    phoneLabel: Localized;
    /** "Photo credits". Not shown since 7 Dec 2026: the credits are on /image-credits. Kept for the CMS. */
    creditsLabel: Localized;
    /** The seven tiles of the single phone row, in order. */
    phoneTileIds: number[];
    tiles: HeroTile[];
  };
  hero: {
    /** The dated notice: a quiet text link under the Popular line. */
    notice: LinkRef & { date: string };
    lead: Localized;
    searchLabel: Localized;
    searchPlaceholder: Localized;
    searchSubmit: Localized;
    tasksLabel: Localized;
    tasks: HomeTask[];
  };
  /** Under the hero (9 Dec 2026): the newest news item as a notice bar; its kind word and the bar's name. */
  latest: { kind: Localized; label: Localized; read: Localized };
  /**
   * What RSSB is (Framer S75, 9 Dec 2026): a statement lit word by word as you scroll, then RSSB's
   * member-first line, in Kinyarwanda in every language with its English, and a quiet stamp naming it.
   */
  statement: {
    /** Visually hidden: the section's name. */
    heading: Localized;
    body: Localized;
    line: { text: string; lang: "rw" };
    lineTranslation: Localized;
    stamp: { label: Localized; source: Localized };
  };
  /** The six moments of life as photo covers (Framer S41). */
  moments: { heading: Localized; link: LinkRef };
  /** Straight to a scheme or an audience hub (Framer S26): a list of names, each with its line icon. */
  straight: { heading: Localized; schemeIds: string[]; audienceIds: string[] };
  /** What RSSB pays and who checks it (Framer S05's lower half): a member's film, then figures in sentences. */
  trust: {
    heading: Localized;
    storyId: string;
    playLabel: Localized;
    cells: { figureId: string; rest: Localized }[];
    link: LinkRef;
  };
  portals: {
    heading: Localized;
    lead: Localized;
    aboutLabel: Localized;
    signInLabel: Localized;
    forLabel: Localized;
    /** The short codes shown under the portals as two soft cells (portalsOverview.offline.lines ids). */
    phoneLineIds: string[];
  };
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
  | "health-facilities"
  /* Story objects (8 Dec 2026): rendered in the same Blender scene, used at story moments. */
  | "salary"
  | "calendar"
  | "family"
  | "shield"
  | "briefcase"
  /* EjoHeza's goals (9 Dec 2026): a plain house (the Mutuelle object has a heart) and a stack of books. */
  | "house"
  | "book";

/** A scheme's one headline number (the schemes overview bento): the value large, what it means under it, its stamp. */
export type SchemeHeadline = { value: Localized; label: Localized; stamp: Stamp };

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
  /** The one number that says what the scheme gives you (the schemes overview bento). */
  headline: SchemeHeadline;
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
  /** CSS object-position for the photo. */
  imagePosition?: string;
  diagram?: Diagram;
  /** The page where you act on it (a feature stack card's one "… →" link). */
  link?: LinkRef;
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
  /** `photos`: the photograph behind a figure's big-number card (S57); a figure without one is on ink. */
  numbers: SectionCopy & { figureIds: string[]; photos?: FigurePhoto[] };
  audience: SectionCopy & { items: FeatureItem[] };
  benefits: SectionCopy & { rows: FeatureRow[]; table?: RateTable & SectionCopy };
  contributions: SectionCopy & { tables: RateTable[]; points?: FeatureItem[]; diagram?: Diagram };
  /**
   * `visual`: the one large visual over the steps (S18): the product screen where they happen (a
   * portal's screen, by its file) or a photograph.
   */
  howTo: SectionCopy & { steps: Step[]; visual?: { portalId: string; screenSrc: string } | { image: ImageRef; position?: string } };
  /** A Story id from the stories collection, or a card of its own. Left out when the library has none. */
  proof?: SectionCopy & { storyId?: string; card?: ProofCard };
  /** A trend drawn as bars (Mutuelle's coverage since 2003). */
  trend?: SectionCopy & { bars: Bar[]; stamp: Stamp; note?: Localized };
  documents: SectionCopy & { items: DocumentRef[]; link?: LinkRef };
  faq: SectionCopy & { items: FaqItem[] };
  related: SectionCopy;
  /**
   * The scheme told as a story (8 Dec 2026, the schemes showcase): when present, the page renders the
   * composition of its `kind` instead of the shared template.
   */
  story?: SchemeStory;
};

/** A chapter of a scheme's story (Framer S20): its 3D object and numeral on the sticky stage, then its words. */
export type StoryChapter = Checked & {
  id: string;
  pictogram: PictogramName;
  /** The chapter's number, large ("12%"), and what it counts ("of your gross salary"). */
  numeral: { value: Localized; label: Localized };
  title: Localized;
  body: Localized;
  stamp: Stamp;
  /** A small flat picture of the chapter's point under its words. Its words restate the body; no new facts. */
  evidence?: ChapterEvidence;
};

/**
 * The kinds of chapter evidence (components/site/story/chapter-evidence.tsx). Percent and count fields
 * place the drawing; every word is in the Localized fields.
 */
export type ChapterEvidence =
  /** A whole with a share at its end, the share opened out into its parts, and the share it rises to next. */
  | {
      kind: "share";
      whole: Localized;
      share: { label: Localized; percent: number };
      parts: Localized[];
      next: { label: Localized; percent: number };
    }
  /** Rows of bars along one time axis, each dropping into one row. */
  | { kind: "merge"; rows: Localized[]; into: Localized }
  /** One cell per unit up to a threshold: what holds before it, and what it brings. */
  | { kind: "count"; cells: number; before: Localized; at: Localized }
  /** A month of days with one day lit, then months with a window over the first ones. */
  | { kind: "calendar"; days: number; day: { number: number; label: Localized }; months: number; window: { months: number; label: Localized } }
  /** Rows on white, each with its line icon (lib/story-art.ts, group "evidence"). */
  | { kind: "rows"; items: { id: string; title: Localized; body?: Localized }[] };

/** One step of a scale that grows (Framer stack-score tiers): "15 years" → "30%". */
export type StoryTier = { id: string; label: Localized; value: Localized };

/** One giant line of a statement: a label and its figure ("Not reviewed since" · "1962"). */
export type StoryStatement = {
  id: string;
  label: Localized;
  /** The figure as it reads ("43 → almost 70"): also its accessible text. */
  value: Localized;
  /** Drawn as a change, from → to, with a short word before `to` ("almost"). */
  change?: { from: string; to: string; toLead?: Localized };
};

/** The kinds of scheme story, one per scheme page (spec-scheme-stories.md, 8 Dec 2026). */
export type SchemeStoryKind = "pension" | "medical" | "mutuelle" | "maternity" | "hazards" | "ejoheza";

/**
 * A scheme told as a story, keyed by `kind`: each kind has its own type here and its own composition in
 * components/site/schemes/<slug>-story.tsx, which the scheme page picks by `kind`. Figures, rates,
 * steps, proof, answers and documents come from the page; only the story's own copy is in `story`.
 */
export type SchemeStory =
  | PensionStoryContent
  | MedicalStoryContent
  | MutuelleStoryContent
  | MaternityStoryContent
  | HazardsStoryContent
  | EjohezaStoryContent;

/** A short row of a story: its title, then what follows it ("Delivery complications: one extra fully paid month."). */
export type StoryCase = Checked & { id: string; title: Localized; body: Localized };

/** A part of an equation drawn in the page: a term in a chip (with an optional caption under it), or an operator or number set as a numeral. */
export type EquationPart = { id: string; kind: "term"; text: Localized; caption?: Localized } | { id: string; kind: "op"; text: string };

/** Maternity leave told as a story: 14 weeks, week by week. */
export type MaternityStoryContent = {
  kind: "maternity";
  /**
   * 14 weeks on full salary: one cell a week, in runs (`to` is a run's last week; `rssb` marks the run
   * RSSB pays back), the line over all of them, the gold marker at the start of RSSB's run, and the
   * special cases branching off under the track.
   */
  weeks: SectionCopy & {
    stamp: Stamp;
    total: number;
    runs: { to: number; label: Localized; rssb: boolean }[];
    line: Localized;
    marker: Localized;
    /** The track read in words, for screen readers. */
    trackLabel: Localized;
    branches: { heading: Localized; items: StoryCase[]; stamp: Stamp };
  };
  /** How the amount is worked out: the equation, read in words (`said`), and the cap under it. */
  amount: SectionCopy & { parts: EquationPart[]; said: Localized; note: StoryLine };
  /**
   * Paid within 30 days, the one dark band: the time to pay then and now (the bars are drawn to scale
   * in days), two lines each stamped by its figure (figures.ts ids), and the members covered.
   */
  paid: SectionCopy & {
    from: { value: string; days: number };
    to: { value: string; days: number };
    lines: (Checked & { text: Localized; figureId: string })[];
    members: { figureId: string; label: Localized };
  };
  /** How your employer claims: the page's steps, then the documents to upload as one checklist card. */
  uploads: { heading: Localized; items: { id: string; label: Localized }[]; stamp: Stamp };
  /** What it costs: the page's contribution table under this heading. */
  costs: SectionCopy;
};

/** Occupational hazards told as a story: the day an accident happens, and after. */
export type HazardsStoryContent = {
  kind: "hazards";
  /** Covered on the job, on the way and on the road: a ruled bento, the 3D object in the first, larger cell. */
  covered: SectionCopy & { pictogram: PictogramName; items: { id: string; title: Localized }[] };
  /**
   * If it happens: the steps after an accident on a line that fills as you scroll, the page's
   * photograph beside it from 1024 (`image`, when it is kept), the one quiet action over it.
   */
  incident: SectionCopy & {
    steps: (Checked & { id: string; title: Localized; note?: Localized })[];
    stamp: Stamp;
    action?: LinkRef;
    image?: ImageRef;
    imagePosition?: string;
  };
  /** What you get, the one dark band: the incapacity scale from one end to the other, a stop per benefit. */
  scale: SectionCopy & {
    from: Localized;
    to: Localized;
    stops: { id: string; value: Localized; qualifier?: Localized; text: Localized }[];
    /** The line under the scale: care throughout. */
    care: Localized;
    stamp: Stamp;
  };
  /**
   * If the worst happens, your family: the 3D object at the centre, a branch to each share. The values
   * and the stamp are the survivors' table's (`tableId`, its `share` column); the words are the library's.
   */
  family: SectionCopy & {
    pictogram: PictogramName;
    tableId: string;
    shares: { rowId: string; text: Localized }[];
    note: StoryLine;
  };
  /** Your employer pays for it: the rate as one numeral, what it means, one line, then the contribution table. */
  employer: SectionCopy & { value: Localized; label: StoryLine; line: StoryLine };
  /** The page's figures band keeps one figure (figures.ts id): the reserves set aside to pay the benefits. */
  reserves: { figureId: string };
};

/** EjoHeza told as a story: save from your phone, for life at 55. */
export type EjohezaStoryContent = {
  kind: "ejoheza";
  /** The hero's phone, in place of its photograph: the short code typed on its screen ("*506#"). */
  dial: { code: string };
  /** Made for people without a payslip: three tall photographs, a one-word title under each, then one line. */
  who: SectionCopy & { cards: { id: string; title: Localized; image: ImageRef; imagePosition?: string }[]; line: StoryLine };
  /** The ways to save, a ruled bento: the first cell the larger, the short code as a numeral in it. */
  ways: SectionCopy & { code: string; items: { id: string; text: Localized }[]; stamp: Stamp };
  /**
   * How it grows, the one dark band: the savings as an area curve through the series' points
   * (`seriesId`, `pointIds`, their values, displays and stamps), only its two ends labelled; `measure`
   * names what the curve counts. Beside it, figures (figures.ts ids) each with the label it is shown with.
   */
  growth: SectionCopy & {
    seriesId: string;
    pointIds: string[];
    measure: Localized;
    figures: { figureId: string; label: Localized }[];
  };
  /**
   * What your savings can do, the goal picker: a tab per goal, its panel with the goal's 3D object, its
   * share as a numeral (`value`) and the rules; or a heading, conditions to meet and a line after them.
   */
  goals: SectionCopy & {
    items: (Checked & {
      id: string;
      tab: Localized;
      pictogram: PictogramName;
      value?: string;
      heading?: Localized;
      text?: Localized;
      conditions?: { intro: Localized; items: { id: string; label: Localized }[] };
      after?: Localized;
    })[];
    stamp: Stamp;
  };
};

/** A line of a story with its own date and source (a quiet line under a visual). */
export type StoryLine = Checked & { text: Localized; stamp?: Stamp };

/** A labelled list: a group of a map (the care a scheme pays for), its items in rows. */
export type StoryGroup = { id: string; title: Localized; items: { id: string; label: Localized }[] };

/** The medical scheme (RAMA) told as a story: one bill, two payers. */
export type MedicalStoryContent = {
  kind: "medical";
  /** One bill, two payers: a bill drawn in the page whose total splits between the payers (S23 + UI04). */
  bill: SectionCopy & {
    /** The bill's header ("Bill"), its lines (no amounts) and its foot ("Total"). */
    title: Localized;
    items: { id: string; label: Localized }[];
    total: Localized;
    /** In the order the total splits; `percent` sizes each piece and must add up to 100. */
    payers: { id: string; percent: number; value: Localized; label: Localized; key: Localized }[];
    note: Localized;
    stamp: Stamp;
  };
  /** Who it covers: the page's audience cells under one 3D object. */
  who: SectionCopy & { pictogram: PictogramName };
  /** What it covers: the care map, one group per cell. */
  care: SectionCopy & { groups: StoryGroup[] };
  /**
   * Where you can use it: the partner network then and now. `to` is a figure (figures.ts id) that
   * gives the value and the stamp; the counts draw one dot per facility.
   */
  network: SectionCopy & {
    label: Localized;
    from: { value: Localized; count: number; year: string };
    to: { figureId: string; count: number; year: string };
    kinds: Localized[];
    /** The dot field's accessible text. */
    fieldLabel: Localized;
  };
  /** Medicines, now without paper: rows beside a photograph (S25). */
  medicines: SectionCopy & {
    items: (Checked & { id: string; text: Localized })[];
    stamp: Stamp;
    action?: LinkRef;
    image: ImageRef;
    imagePosition?: string;
  };
};

/** Mutuelle de Santé told as a story: a household, not a person. */
export type MutuelleStoryContent = {
  kind: "mutuelle";
  /** Cover starts when the whole household has paid: one token per member, each with its check, over a bracket labelled `bracket`. */
  household: SectionCopy & { body: Localized; stamp: Stamp; members: number; bracket: Localized; note: StoryLine };
  /**
   * What each person pays a year: the categories as a staircase of stacked bars. The words are the
   * contribution table's (`tableId`); `shares` splits each row's premium between the member and the
   * government (Rwf a person a year) and sizes the bars.
   */
  premiums: SectionCopy & {
    tableId: string;
    shares: { rowId: string; member: number; government: number }[];
    keys: { member: Localized; government: Localized };
    /** Quiet lines under the chart, each with its stamp. */
    notes: StoryLine[];
  };
  /** Then care from Rwf 200 a visit: two figures (figures.ts ids) in big-number cells, then a photograph. */
  copay: SectionCopy & { figureIds: string[]; image: ImageRef; imagePosition?: string; caption: Localized };
  /** Added in 2026: a cell per service, and one line under them. */
  added: SectionCopy & { items: { id: string; title: Localized }[]; stamp: Stamp; note: StoryLine };
  /**
   * 25 years: the coverage line through the page's trend points (its values, labels and stamp), and
   * the award's words under it. Each point names a trend bar, places it in time (`at`, a year) and may
   * step it down: "medium" a smaller numeral, "minor" a dot with a small label.
   */
  coverage: SectionCopy & {
    points: { barId: string; at: number; weight?: "medium" | "minor" }[];
    quote: { lead: Localized; text: Localized; attribution: Localized; stamp: Stamp };
  };
};

/** The pension told as a story (the schemes showcase). */
export type PensionStoryContent = {
  kind: "pension";
  /** How it builds up: the chapters beside a sticky stage. */
  chapters: SectionCopy & { items: StoryChapter[] };
  /** How much you get: tiers that grow, the minimum as one figure, then what happens once you retire. */
  tiers: SectionCopy & {
    pictogram: PictogramName;
    items: StoryTier[];
    /** The one quiet line under the tiers: how they are worked out, and from where. */
    note: { text: Localized; check: boolean };
    /** The figure shown on its own under the tiers (figures.ts id). */
    figureId: string;
    after: SectionCopy & { items: FeatureItem[] };
  };
  /** Why the rate is rising: the statement and the climb of the rate (the bars are the contribution table's timeline). */
  climb: SectionCopy & { statements: StoryStatement[]; body: Localized; stamp: Stamp };
  /** Saving on your own: the words beside a photograph. */
  voluntary: SectionCopy & { items: FeatureItem[]; action: LinkRef; image: ImageRef; imagePosition?: string };
};

/** The schemes overview (SITEMAP T16). */
export type SchemesOverview = {
  meta: { title: Localized; description: Localized };
  hero: { title: Localized; lead: Localized };
  latest: Notice;
  cards: { coversLabel: Localized; getLabel: Localized; payLabel: Localized; linkLabel: Localized };
  /** The six moments of life drawn as one journey (the moments are `guide.moments`). */
  journey: SectionCopy;
  /** The six schemes as a bento of headline numbers, in `schemeIds` order (scheme ids). */
  bento: SectionCopy & { schemeIds: string[] };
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
  /** The homepage portals stage's screen, when it is not the first of `screens` (9 Dec 2026: each sharp
   *  and consistent with the library; a phone screen keeps its own proportions there). */
  stage?: ProductScreen;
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
  /** The page told as its own story (batch B, 9 Dec 2026); without it the page keeps the shared template. */
  story?: PortalStory;
};

/* ---------- Portal pages told as stories (batch B, 9 Dec 2026, plan-B.md) ---------- */

/**
 * What every portal story sets around its middle: the hero's own screen (page.hero.screen stays for the
 * service pages and the styleguide, which read it), whether the screen sits beside the words (split) or
 * under them (wide), the hero's quiet action, and which of page.help.faq the page asks, in order.
 */
export type PortalStoryFrame = {
  hero: { screen: ProductScreen; layout: "split" | "wide"; second: LinkRef };
  faqIds: string[];
};

/** A muted looping clip: its two encodings and the still that stands in for it (reduced motion, no scripts). */
export type LoopVideo = { webm: string; mp4: string; poster: ImageRef };

/** A film as a row (S54): its YouTube id, title as published and date. */
export type PortalStoryWatch = SectionCopy & {
  /** "RSSB on YouTube": the film's source in its stamp. */
  source: Localized;
  /** "Film": the film panel's topic line. */
  topic: Localized;
  /** Read after a row's title: "(opens YouTube in a new tab)". */
  rowsLabel?: Localized;
  feature: VideoRef;
  rows?: VideoRef[];
};

/** Imisanzu: the contribution record (one person's months, by who paid them), what else, the pilot. */
export type ImisanzuPortalStory = PortalStoryFrame & {
  kind: "imisanzu";
  record: SectionCopy & {
    /** The twelve month initials, January first. */
    months: Localized[];
    /** The first and the last row's labels: "5 years ago", "This year". */
    firstRow: Localized;
    lastRow: Localized;
    /** The key: the three employers' tones, then the hollow month. */
    key: { first: Localized; next: Localized; now: Localized; gap: Localized };
    gapTag: Localized;
    window: Localized;
    nowLabel: Localized;
    action: LinkRef;
  };
  more: SectionCopy & {
    cell: { title: Localized; body: Localized; screen: ProductScreen; link?: LinkRef };
    listLabel: Localized;
    items: { id: string; title: Localized }[];
  };
  pilot: SectionCopy & {
    quote: { text: Localized; who: Localized; stamp: Stamp };
    figureIds: string[];
  };
};

/** Ishema: the untangle (23 manual steps to 2), the figures, what you do in it, the films. */
export type IshemaPortalStory = PortalStoryFrame & {
  kind: "ishema";
  untangle: SectionCopy & {
    before: { label: Localized; start: Localized; end: Localized; loops: Localized[] };
    after: { label: Localized; stations: Localized[] };
    result: { text: Localized; stamp: Stamp };
  };
  figures: SectionCopy & { figureIds: string[] };
  bento: SectionCopy & {
    cells: (Checked & {
      id: string;
      title: Localized;
      body: Localized;
      screen?: ProductScreen;
      link?: LinkRef;
      /** Instead of the body, the body's names set large, each with what it does (the systems Ishema works with). */
      names?: { name: string; role: Localized }[];
    })[];
  };
  watch: PortalStoryWatch;
};

/** Kwivuza: what it reaches, the layer stack (one visit, four roles, one record), what else, joining. */
export type KwivuzaPortalStory = PortalStoryFrame & {
  kind: "kwivuza";
  outcomes: SectionCopy & { items: OutcomeItem[] };
  stack: SectionCopy & {
    layers: (Checked & { id: string; role: Localized; body: Localized; link?: LinkRef })[];
    /** The figure under the labels (F-19) and its words. */
    result: { figureId: string; text: Localized };
  };
  also: SectionCopy & { items: { id: string; title: Localized }[] };
  partner: SectionCopy & { steps: Step[]; action: LinkRef };
};

/** EjoHeza: the annotated phone, your account, no smartphone, the film. */
export type EjohezaPortalStory = PortalStoryFrame & {
  kind: "ejoheza";
  phone: SectionCopy & { video: LoopVideo; notes: Localized[]; action: LinkRef };
  account: SectionCopy & { rows: (Checked & { id: string; label: Localized; text: Localized })[] };
  offline: { id: string; key: Localized; rest: Localized; action: LinkRef };
  watch: PortalStoryWatch;
};

export type PortalStory = ImisanzuPortalStory | IshemaPortalStory | KwivuzaPortalStory | EjohezaPortalStory;

/** The overview's task router: tasks at the left, each joined by a line to where you do it. */
export type TaskRouter = SectionCopy & {
  destinations: { id: string; name: Localized; line: Localized; path: string }[];
  /** Each task links to its service page; `to` names its destinations (two for a task done in two places). */
  tasks: (Checked & { id: string; label: Localized; path: string; to: string[]; also?: Localized })[];
  /** Read before a task's destination, for screen readers and on phones: "Done in", "Also in". */
  doneIn: Localized;
  alsoIn: Localized;
  /** "Open": closes each destination cell. */
  open: Localized;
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
  /** Batch B (9 Dec 2026): which portal does what, drawn. */
  router?: TaskRouter;
  /** Batch B: the milestones as dated rows, a measured change under three of them (before → now, stamped). */
  paper?: { to: Localized; lines: { milestoneId: string; label: Localized; before: Localized; after: Localized; stamp: Stamp }[] };
  /** Batch B: the questions the overview asks, in order (the router answers "which portal"). */
  faqIds?: string[];
};

/** A row on the phone page's pocket card: a code or line, what it does and who runs it. */
export type PocketCardRow = Checked & { id: string; code: Localized; href?: string; text: Localized; by?: Localized };

/** The phone and USSD page. */
export type PhoneAndUssdPage = {
  meta: { title: Localized; description: Localized };
  hero: { eyebrow: Localized; title: Localized; lead: Localized; actions: LinkRef[] };
  /** dial: the ids of the table rows shown as large dial tiles above the table (the confirmed main codes). */
  codes: SectionCopy & { table: RateTable; dial?: string[] };
  howTo: SectionCopy & { steps: Step[] };
  irembo: SectionCopy & { groups: ChipGroup[]; link?: LinkRef };
  faq: SectionCopy & { items: FaqItem[] };
  explore: SectionCopy;
  /** Batch B (9 Dec 2026): the codes as one card to keep, the free lines on its stub. */
  card?: SectionCopy & {
    rows: PocketCardRow[];
    stub: { label: Localized; lines: PocketCardRow[] };
    foot: Checked & { text: Localized };
    stamp: Stamp;
  };
  /** Batch B: where to go in person. */
  inPerson?: SectionCopy & { cells: (Checked & { id: string; title: Localized; body: Localized })[]; link: LinkRef };
  /** Batch B: certificates and apps, as plain rows. */
  apps?: SectionCopy & { rows: (Checked & { id: string; label: Localized; text: Localized })[] };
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
    /** Over the tasks with no page yet, listed after the live ones: "Not yet online here". */
    pendingLabel: Localized;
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
  /** One line above a hub's tasks that have no guide yet, listed quietly after the built ones. */
  pendingLabel: Localized;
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

/**
 * A cell on a life-moment page (9 Dec 2026): a title and a sentence; when the sentence states a figure,
 * its stamp; when it has a page, the whole cell is the link.
 */
export type LifeCell = Checked & { id: string; title: Localized; body: Localized; stamp?: Stamp; link?: LinkRef };

/** An outcome cell (Framer S14): the key phrase in full strength, then the rest of the sentence. */
export type OutcomeItem = Checked & { id: string; key: Localized; rest: Localized; stamp?: Stamp };

/** Starting work: what a job gives you, then you and your employer side by side, lane by lane. */
export type StartingWorkStory = {
  kind: "starting-work";
  gives: SectionCopy & { items: LifeCell[] };
  lanes: SectionCopy & {
    employer: Localized;
    you: Localized;
    /** In the order things happen; `first` says who acts first in the row. */
    rows: { id: string; label: Localized; first: "employer" | "you"; employer: Localized; you: Localized; youLink?: LinkRef }[];
    action: LinkRef;
  };
  goodToKnow: SectionCopy & { items: LifeCell[] };
};

/** Having a baby: what you get, who pays you, what to do, and your baby's cover. */
export type HavingABabyStory = {
  kind: "having-a-baby";
  outcomes: SectionCopy & { items: OutcomeItem[] };
  loop: SectionCopy & {
    you: Localized;
    employer: Localized;
    rssb: Localized;
    /** The three flows, each a whole sentence: employer to you, employer to RSSB, RSSB to employer. */
    salary: Localized;
    claim: Localized;
    repay: Localized;
    repayStamp: Stamp;
    action: LinkRef;
  };
  steps: SectionCopy & { items: Step[] };
  cover: SectionCopy & { items: LifeCell[]; action: LinkRef };
};

/** Hurt at work: who declares it, then your care and your income. */
export type HurtAtWorkStory = {
  kind: "hurt-at-work";
  fork: SectionCopy & {
    question: Localized;
    yes: { label: Localized; title: Localized; link: LinkRef };
    no: { label: Localized; title: Localized };
    note: Checked & { text: Localized };
    action: LinkRef;
  };
  care: SectionCopy & { treatment: LifeCell; income: { id: string; value: Localized; label: Localized; stamp: Stamp }; action: LinkRef };
  goodToKnow: SectionCopy & { items: LifeCell[] };
};

/** Saving on your own: two ways to save, drawn as two glass columns filling. */
export type SavingStory = {
  kind: "saving-on-your-own";
  columns: SectionCopy & {
    items: { id: "ejoheza" | "voluntary"; name: Localized; lines: Localized[]; link: LinkRef }[];
    /** The label at the voluntary pension's empty beat. */
    skipped: Localized;
  };
  more: SectionCopy & { items: LifeCell[] };
  steps: SectionCopy & { items: Step[] };
};

/** Retiring: Kankindi's film, then the card that turns from work to pension. */
export type RetiringStory = {
  kind: "retiring";
  storyId: string;
  storyHeading: Localized;
  card: SectionCopy & {
    front: { title: Localized; rows: { id: string; label: Localized; text: Localized }[] };
    back: { title: Localized; rows: { id: string; label: Localized; text: Localized }[]; stamp: Stamp };
  };
  steps: SectionCopy & { items: Step[] };
  goodToKnow: SectionCopy & { items: LifeCell[] };
};

/** Losing a loved one: who can claim and what, then where to start. Calm: no device. */
export type LosingStory = {
  kind: "losing-a-loved-one";
  who: SectionCopy & { rows: (Checked & { id: string; label: Localized; text: Localized })[] };
  steps: SectionCopy & { items: Step[] };
};

export type LifeStory = StartingWorkStory | HavingABabyStory | HurtAtWorkStory | SavingStory | RetiringStory | LosingStory;

export type LifeMomentPage = {
  meta: { title: Localized; description: Localized };
  /** `position`: the photo's CSS object-position, where its subject is off-centre. */
  hero: { title: Localized; lead: Localized; image: ImageRef; position?: string };
  /** The page told as its own story (9 Dec 2026), keyed by the moment. */
  story: LifeStory;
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
  /**
   * The line under the moment's name on the homepage cover, where the page's H1 would repeat the
   * name ("Hurt at work →" over "Hurt at work: …"). Without it the cover shows the H1.
   */
  coverLine?: Localized;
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

/** The four topics the news feed filters by. */
export type NewsTopic = "scheme" | "portal" | "investment" | "institution";

export type NewsItem = Checked & {
  id: string;
  /** The article's address under /news, when the entry has an article. */
  slug?: string;
  /** In our words (news-timeline.md). */
  title: Localized;
  /** One or two lines. */
  summary: Localized;
  /** As printed: "1 Sep 2026", "Nov 2026". */
  date: string;
  /** For ordering: "2026-09-01", "2026-11". */
  sortDate: string;
  /** Where the facts come from, short: "The New Times", "Ishema". */
  source: string;
  topicId: NewsTopic;
  /** "Coming up" for a dated change still ahead. */
  upcoming?: boolean;
  /** Where an entry without its own article leads: the page that tells the whole story (a reform, a portal). */
  path?: string;
  /** The article (SITEMAP T10), only where the library has enough for one. */
  article?: NewsArticle;
};

/** A figure set apart in an article, with its stamp. */
export type ArticleFigure = Checked & { id: string; value: Localized; label: Localized; stamp: Stamp };

/** A news article: what happened, when, the numbers, what it means, and the sources. */
export type NewsArticle = {
  meta: PageMeta;
  /** The first paragraph, in full strength. */
  lead: Localized;
  paragraphs: (Checked & { id: string; text: Localized; heading?: Localized })[];
  /** Figures set apart beside the text, each stamped: Figure ids, then the article's own. */
  figureIds?: string[];
  figures?: ArticleFigure[];
  /** What it means for members, employers or facilities: short ruled points. */
  meaning: { heading: Localized; items: FeatureItem[] };
  /** Where the facts come from: outlet or document, and its date. */
  sources: { id: string; label: Localized; date: string }[];
  /** Where to go next, each with one line saying what is there. */
  links: (LinkRef & { line?: Localized })[];
  /** A credited photo under the headline, only where one truly fits the story (docs/ASSETS.md). */
  image?: ImageRef;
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

export type Leader = Checked & {
  id: string;
  /** As the library spells it (about.md, corrections.md C-17 and C-34). */
  name: string;
  role: Localized;
  group: "board" | "management";
  /** Since when, as printed: "2020", "June 2026". */
  since?: string;
  /** Two or three sentences from RSSB's own biography (rssb.rw/senior-management), in our words. */
  bio?: Localized;
  /** Only where the file-to-name match is certain (public/images/CREDITS.md); else the initial is shown. */
  portrait?: ImageRef;
};

/** What kind of document a publication is (the library's type filter). */
export type PublicationKind = "financial-statements" | "annual-report" | "strategy" | "policy" | "guide" | "form" | "notice" | "external";

/** A report, statement, plan, guide or notice (laws-and-publications.md). No public file exists yet for most (C-20, C-31). */
export type Publication = Checked & {
  id: string;
  title: Localized;
  kind: PublicationKind;
  /** Who issued it: "RSSB", "World Bank". */
  issuer: Localized;
  /** As printed: "Sep 2026", "FY2023/24". */
  date: string;
  /** For the year filter and ordering: "2026". */
  year: string;
  /** For ordering inside a year: "2026-09". */
  sortDate: string;
  /** The schemes it belongs to (scheme ids); empty for RSSB as a whole. */
  schemeIds: string[];
  /** One line: what is in it. */
  summary?: Localized;
  /** Languages it exists in: "EN", "EN · RW · FR". */
  languages?: string;
  /** A public address for the file, only where one works without signing in. */
  url?: string;
  /** "Archive copy exists": the old rssb.rw file survives in the Internet Archive and RSSB can re-host it. */
  archived?: boolean;
};

/** Where a law stands (laws-and-publications.md › Legal library). */
export type LawStatus = "in-force" | "amended" | "repealed" | "historic" | "check";

/** A law, order or policy RSSB runs under. */
export type Law = Checked & {
  id: string;
  /** As cited: "Law n° 009/2021 establishing RSSB". */
  title: Localized;
  kind: "constitution" | "law" | "decree-law" | "presidential-order" | "pm-order" | "ministerial-order" | "policy";
  /** As printed: "16 Feb 2021". */
  date: string;
  year: string;
  sortDate: string;
  /** Official Gazette reference, as printed. */
  gazette?: string;
  /** What it governs, in one line. */
  governs: Localized;
  status: LawStatus;
  /** A note on the status: "Repealed by Law 009/2021, Art. 38". */
  statusNote?: Localized;
  /** The schemes whose pages use it (scheme ids). */
  schemeIds: string[];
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
  outcomes: SectionCopy & { cells: StripCell[]; /** Photos behind some cells, by cell id (S57). */ photos?: { cellId: string; image: ImageRef; position?: string }[] };
  latest: SectionCopy & { newsIds: string[]; link: LinkRef };
  projects: SectionCopy;
  explore: SectionCopy & { links: (LinkRef & { line: Localized; pictogram?: PictogramName })[] };
};

/** The investment hub (SITEMAP T9). */
export type InvestmentHub = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized; image: ImageRef; actions: LinkRef[] };
  numbers: SectionCopy & { figureIds: string[]; /** Photos behind some figures (S23). */ photos?: FigurePhoto[] };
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
export type FigureGroup = {
  id: string;
  heading: Localized;
  figureIds: string[];
  /** The group's headline figures, set large on a photo or ink (S57); the rest go in its table. */
  leads?: FigurePhoto[];
};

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
  /** Key figures' remaining-figures table: the value and what it counts. */
  valueColumn: Localized;
  labelColumn: Localized;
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

/* ---------- About, resources and help (T7) ---------- */

/** A dated entry of RSSB's history (about.md › History, news-timeline.md rows marked ✓). */
export type TimelineEntry = Checked & {
  id: string;
  /** As printed: "14 Dec 2010", "2016". */
  date: string;
  title: Localized;
  body: Localized;
  source: Localized;
  /** A stamped figure that belongs to the moment (Figure id). */
  figureId?: string;
  image?: ImageRef;
  link?: LinkRef;
  /** The node's icon where the entry is shown on a milestone line (the About page's six dates). */
  icon?: IconRef;
};

/** An era of the timeline: its span, set large, and its entries, oldest first. */
export type TimelineEra = { id: string; years: string; title: Localized; lead?: Localized; entries: TimelineEntry[] };

/** A small fact in the About hero's corner: value over label (Framer About). */
export type HeroFact = Checked & { id: string; value?: Localized; label?: Localized; stamp?: Stamp; /** Or a Figure, with its own stamp. */ figureId?: string };

/** A proof tile on the trust page: what, when, from whom. */
export type ProofTile = Checked & { id: string; title: Localized; body: Localized; stamp: Stamp; icon: IconRef; link?: LinkRef };

export type AboutPage = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized; facts: HeroFact[]; image: ImageRef };
  mission: {
    heading: Localized;
    missionLabel: Localized;
    mission: Localized;
    missionNote: Localized;
    missionCheck: boolean;
    missionRef: string;
    visionLabel: Localized;
    vision: Localized;
    valuesLabel: Localized;
    values: { id: string; title: Localized }[];
    valuesStamp: Stamp;
    /** Two photographs beside the statements (S32). */
    photos?: ImageRef[];
  };
  inLaw: SectionCopy & { items: FeatureItem[]; stamp: Stamp; link: LinkRef };
  history: SectionCopy & { entryIds: string[]; link: LinkRef };
  runs: SectionCopy & { items: DoorCard[] };
  leadership: SectionCopy & { link: LinkRef; boardLine: Localized };
  governance: SectionCopy & { auditFigureId: string; body: Localized; link: LinkRef };
  work: SectionCopy & { links: (LinkRef & { line: Localized; icon: IconRef })[] };
};

export type HistoryPage = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized };
  eras: TimelineEra[];
  /** How the timeline is sourced, one line under it. */
  note: Localized;
  explore: SectionCopy & { links: (LinkRef & { line: Localized })[] };
};

export type LeadershipPage = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized };
  ceo: { heading: Localized; leaderId: string; quoteLabel: Localized };
  management: SectionCopy;
  board: SectionCopy & { roleColumn: Localized; nameColumn: Localized; note: Localized; noteCheck: boolean; noteRef: string };
  source: Stamp;
  bioLabel: Localized;
  sinceLabel: Localized;
  explore: SectionCopy & { links: (LinkRef & { line: Localized })[] };
};

export type GovernancePage = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized };
  proof: SectionCopy & { tiles: ProofTile[] };
  oversight: SectionCopy & { items: FeatureItem[] };
  topics: SectionCopy & { items: FeatureItem[] };
  laws: SectionCopy & { lawIds: string[]; link: LinkRef };
  policies: SectionCopy & { publicationIds: string[] };
  explore: SectionCopy & { links: (LinkRef & { line: Localized })[] };
};

export type PrivacyPage = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized };
  /** Says what this page is: RSSB's published notice, in short, until Legal supplies the final text. */
  status: { text: Localized; stamp: Stamp };
  sections: (Checked & { id: string; heading: Localized; body?: Localized; items?: Localized[] })[];
  contact: SectionCopy & { contactIds: string[] };
  explore: SectionCopy & { links: (LinkRef & { line: Localized })[] };
};

export type CareersPage = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized; image: ImageRef; stamp: Stamp };
  why: SectionCopy & { items: FeatureItem[] };
  benefits: SectionCopy & { items: { id: string; title: Localized }[]; stamp: Stamp; /** RSSB staff, beside the list (S31: cells and a picture in one object). */ image?: ImageRef };
  roles: SectionCopy & { emptyTitle: Localized; emptyBody: Localized; emptyRef: string; link: LinkRef };
  process: SectionCopy & { steps: Step[]; stamp: Stamp };
  video?: SectionCopy & { video: VideoRef };
  explore: SectionCopy & { links: (LinkRef & { line: Localized })[] };
};

export type NewsPage = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized };
  topics: { id: NewsTopic; name: Localized }[];
  /** Entries older than this sortDate live on the history page. */
  since: string;
  labels: {
    filter: Localized;
    topic: Localized;
    countOne: Localized;
    countOther: Localized;
    clearAll: Localized;
    empty: Localized;
    more: Localized;
    /** "Showing {shown} of {total}", "Showing all {total}". */
    shownOf: Localized;
    shownAll: Localized;
    read: Localized;
    upcoming: Localized;
    source: Localized;
  };
  older: { text: Localized; link: LinkRef };
  explore: SectionCopy & { links: (LinkRef & { line: Localized })[] };
};

export type ArticleUi = {
  breadcrumbNews: Localized;
  numbers: Localized;
  sources: Localized;
  next: Localized;
  more: Localized;
  published: Localized;
};

export type LibraryLabels = {
  filter: Localized;
  type: Localized;
  year: Localized;
  scheme: Localized;
  status: Localized;
  countOne: Localized;
  countOther: Localized;
  clearAll: Localized;
  empty: Localized;
  noFile: Localized;
  noFiles?: Localized;
  archived: Localized;
  allSchemes: Localized;
  undated: Localized;
  /** "Open the PDF": a file that is public. */
  open: Localized;
};

export type PublicationsPage = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized };
  count: { text: Localized; stamp: Stamp };
  featured: SectionCopy & { publicationId: string; body: Localized; link: LinkRef };
  library: SectionCopy;
  kinds: { id: PublicationKind; name: Localized }[];
  labels: LibraryLabels;
  hosting: { text: Localized; ref: string };
  explore: SectionCopy & { links: (LinkRef & { line: Localized })[] };
};

export type LawsPage = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized };
  count: { text: Localized; stamp: Stamp };
  library: SectionCopy;
  kinds: { id: Law["kind"]; name: Localized }[];
  statuses: { id: LawStatus; name: Localized }[];
  labels: LibraryLabels & { governs: Localized; usedOn: Localized };
  bySchemes: SectionCopy;
  explore: SectionCopy & { links: (LinkRef & { line: Localized })[] };
};

/** A group of questions on the help centre: questions reused from a scheme or portal page by id. */
export type HelpGroup = {
  id: string;
  name: Localized;
  /** Where the full answers live, and the link's words: "All pension questions". */
  path: string;
  linkLabel: Localized;
  pictogram?: PictogramName;
  from: { kind: "scheme" | "portal"; id: string; faqIds: string[] };
};

export type HelpPage = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized; searchLabel: Localized; placeholder: Localized; submit: Localized; popularLabel: Localized; popular: LinkRef[] };
  asked: SectionCopy & { groups: HelpGroup[] };
  lines: SectionCopy & { items: SupportLine[] };
  topics: SectionCopy & { links: (LinkRef & { line: Localized; pictogram?: PictogramName })[] };
};

export type ContactPage = {
  meta: PageMeta;
  hero: { title: Localized; lead: Localized };
  call: SectionCopy & { contactIds: string[]; note: Localized };
  write: SectionCopy & { contactIds: string[] };
  visit: SectionCopy & { contactIds: string[]; branches: Localized; branchesRef: string };
  complaints: SectionCopy & { body: Localized; ref: string };
  social: SectionCopy;
  explore: SectionCopy & { links: (LinkRef & { line: Localized })[] };
};

export type SearchGroup = "tasks" | "schemes" | "portals" | "pages";

/** One built page in the search index (built at build time from the content). */
export type SearchEntry = { path: string; title: string; description: string; section: string; group: SearchGroup; keywords?: string };

export type SearchPage = {
  meta: PageMeta;
  hero: { title: Localized; searchLabel: Localized; placeholder: Localized; submit: Localized };
  groups: { id: SearchGroup; name: Localized }[];
  labels: {
    countOne: Localized;
    countOther: Localized;
    emptyTitle: Localized;
    emptyBody: Localized;
    startTitle: Localized;
    startBody: Localized;
    popularLabel: Localized;
  };
  popular: LinkRef[];
  help: LinkRef;
};

export type NotFoundPage = {
  title: Localized;
  lead: Localized;
  searchLabel: Localized;
  placeholder: Localized;
  submit: Localized;
  popularLabel: Localized;
  popular: LinkRef[];
  home: LinkRef;
};

/** Words the T7 pages print around the content. */
export type ResourcesPageUi = {
  breadcrumbHome: Localized;
  breadcrumbAbout: Localized;
  breadcrumbNews: Localized;
  breadcrumbPublications: Localized;
  breadcrumbHelp: Localized;
  article: ArticleUi;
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
