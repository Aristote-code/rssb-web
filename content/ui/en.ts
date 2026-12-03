/**
 * Interface strings: the words of the site's own controls, not content. English is complete and
 * defines the keys; content/ui/rw.ts fills the keys that have real Kinyarwanda text.
 */
export const en = {
  skipToContent: "Skip to main content",
  languages: "Languages",
  languageSwitch: "Change language",
  /** The landmark name of the language links (top bar and footer). */
  languageLabel: "Language",
  languageLabelFooter: "Language, footer",
  menu: "Menu",
  openMenu: "Open the menu",
  closeMenu: "Close menu",
  mainNav: "Main",
  home: "Rwanda Social Security Board, home",
  search: "Search",
  searchSite: "Search rssb.rw",
  searchPlaceholder: "Scheme, task or question",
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
  scrollHint: "Scroll sideways to see every stage",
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
