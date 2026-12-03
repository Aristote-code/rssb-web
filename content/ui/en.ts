/**
 * Interface strings: the words of the site's own controls, not content. English is complete and
 * defines the keys; content/ui/rw.ts fills the keys that have real Kinyarwanda text.
 */
export const en = {
  skipToContent: "Skip to content",
  languages: "Languages",
  languageSwitch: "Change language",
  menu: "Menu",
  closeMenu: "Close menu",
  search: "Search",
  signIn: "Sign in",
  help: "Help",
  tollFree: "Toll-free",
  contactUs: "Contact us",
  learnMore: "Learn more",
  sourceLabel: "Source",
  review: {
    marker: "Check",
    markerLabel: "This figure needs checking before it is published",
    badgeOne: "1 item to check",
    /** {count} is replaced by the number. */
    badgeOther: "{count} items to check",
    badgeLabel: "Review mode is on",
  },
};

export type UiDictionary = typeof en;
