"use client";

import * as React from "react";

/**
 * The entrance (section map, 8 Dec 2026; Framer's "rise in"): the cards of every list marked
 * `data-rise` and the cells of every tint-cell object fade in and rise 16 once, 400ms on Framer's spring, as they enter the viewport; cards that
 * enter together follow each other 60ms apart. Only cards still below the fold when the page loads are
 * hidden, so nothing visible blinks and everything shows without scripts; nothing moves under
 * prefers-reduced-motion. Render it once in a page (it returns nothing).
 */
export function RiseIn() {
  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fold = window.innerHeight;
    // A marked list's items; a marked wrapper's first list (a shared section component inside it); and
    // every tint-cell object's cells, so the shared cell grids rise without each page marking them.
    const lists = new Set<HTMLElement>();
    document.querySelectorAll<HTMLElement>("main [data-rise], main .site-tint-grid").forEach((group) => {
      const list = group.matches("ul, ol, .site-tint-grid") ? group : group.querySelector<HTMLElement>("ul, ol");
      lists.add(list ?? group);
    });
    const items = Array.from(new Set(Array.from(lists).flatMap((list) => Array.from(list.children) as HTMLElement[]))).filter(
      (el) => el.getBoundingClientRect().top > fold,
    );
    if (items.length === 0) return;

    const done = (el: HTMLElement) => {
      el.classList.remove("site-rise", "site-risen");
      el.style.removeProperty("--site-rise-delay");
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => {
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            return ra.top - rb.top || ra.left - rb.left;
          });
        entering.forEach((el, i) => {
          observer.unobserve(el);
          el.style.setProperty("--site-rise-delay", `${Math.min(i, 5) * 60}ms`);
          el.classList.add("site-risen");
          // Hand the card's own hover transitions back once it has landed.
          window.setTimeout(() => done(el), 400 + Math.min(i, 5) * 60 + 50);
        });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    items.forEach((el) => {
      el.classList.add("site-rise");
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      items.forEach(done);
    };
  }, []);
  return null;
}
