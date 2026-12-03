"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

/** Elements that carry a line of text of their own. */
const TEXT_SELECTOR = "h1,h2,h3,h4,h5,h6,p,li,a,dt,dd,td,th,caption,figcaption,blockquote,label,button,summary,legend,span";

const norm = (s: string) => s.replace(/\s+/g, " ").trim();

/** The element's own text: its direct text nodes, not its children's. */
function ownText(el: Element) {
  let text = "";
  el.childNodes.forEach((n) => {
    if (n.nodeType === Node.TEXT_NODE) text += n.textContent ?? "";
  });
  return norm(text);
}

/**
 * Kinyarwanda pages show English where no Kinyarwanda text exists yet (TRANSLATION.md). This marks
 * each such English line lang="en", so a screen reader switches voice, and leaves the Kinyarwanda
 * lines (the page's own language) alone. Runs after load and after each navigation; it only sets
 * an attribute, so the server HTML and hydration are untouched.
 */
export function LangMarks({ rwStrings }: { rwStrings: string[] }) {
  const pathname = usePathname();
  React.useEffect(() => {
    const known = rwStrings.map(norm).filter(Boolean);
    const exact = new Set(known);
    // A line is Kinyarwanda when it is one of the site's Kinyarwanda strings, or holds a long one
    // (a label plus a count, a sentence split across elements). Short names never decide it.
    const isRw = (text: string) => exact.has(text) || known.some((k) => (k.length >= 16 && text.includes(k)) || (text.length >= 16 && k.includes(text)));
    const mark = () => {
      document.querySelectorAll(TEXT_SELECTOR).forEach((el) => {
        if (el.closest("[lang]") !== document.documentElement) return;
        const text = ownText(el);
        if (!/[a-z]{2}/i.test(text)) return;
        if (isRw(text)) return;
        el.setAttribute("lang", "en");
      });
    };
    mark();
    const id = window.setTimeout(mark, 500);
    return () => window.clearTimeout(id);
  }, [pathname, rwStrings]);
  return null;
}
