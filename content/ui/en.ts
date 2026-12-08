/**
 * Interface strings: the words of the site's own controls, not content. English is complete and
 * defines the keys; content/ui/rw.ts fills the keys that have real Kinyarwanda text.
 */
export const en = {
  skipToContent: "Skip to main content",
  languages: "Languages",
  languageSwitch: "Change language",
  /** The language menu's name and heading (header, phone sheet). */
  languageLabel: "Language",
  languageLabelFooter: "Language, footer",
  languageLabelSheet: "Language, menu",
  menu: "Menu",
  openMenu: "Open the menu",
  closeMenu: "Close menu",
  mainNav: "Main",
  home: "Rwanda Social Security Board, home",
  search: "Search",
  searchSite: "Search rssb.rw",
  searchPlaceholder: "Search",
  openSearch: "Search the site",
  closeSearch: "Close search",
  signIn: "Sign in",
  signInMenu: "Sign in to a portal",
  newTab: "(opens in a new tab)",
  latest: "Latest",
  help: "Help",
  tollFree: "Toll-free",
  callFree: "Call free",
  contactUs: "Contact us",
  learnMore: "Learn more",
  sourceLabel: "Source",
  footerNav: "Site map",
  social: "RSSB on social media",
  legalNav: "Legal",
  play: "Play video",
  photo: "Photo",
  /** The licence credits page (/image-credits). */
  imageCredits: {
    title: "Image credits",
    lead: "Who took the photographs on this site, and the licence each is shared under.",
    author: "Author",
    licence: "Licence",
    source: "Source",
    noLicence: "Public domain",
    rssbNote: "Every other picture on this site is RSSB’s own or was made for RSSB.",
  },
  scrollHint: "Scroll sideways to see every stage",
  /** The previous and next controls of a sideways row of cards (the homepage's life stages). */
  rowPrevious: "Previous",
  /** The chip that clears a chip filter (stories, sectors, news). */
  filterAll: "All",
  /** The help centre's category cells, and the count at each cell's foot. */
  helpTopics: "Choose a topic",
  questionsCount: { one: "1 question", other: "{count} questions" },
  /** Names the chips that narrow search results to one kind. */
  searchFilter: "Show results from",
  /** A legal page's contents list. */
  onThisPage: "On this page",
  rowNext: "Next",
  review: {
    marker: "Check",
    markerLabel: "This figure needs checking before it is published",
    badgeOne: "1 item to check",
    /** {count} is replaced by the number. */
    badgeOther: "{count} items to check",
    badgeLabel: "Review mode is on",
    /** Links from the badge to the styleguide's note on what the markers mean. */
    notes: "Review notes",
  },
};

export type UiDictionary = typeof en;
