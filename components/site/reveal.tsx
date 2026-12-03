"use client";

import * as React from "react";

type RevealProps = React.HTMLAttributes<HTMLDivElement> & {
  as?: "div" | "ul" | "ol";
};

/**
 * The one entrance: its children fade and rise 8 once, 60ms apart (six at most), when the block
 * scrolls into view. Server HTML is plain and visible; the script arms only blocks that are still
 * below the viewport, so nothing on screen at load hides, and nothing hides without scripts or
 * with reduced motion. The state lives in a data attribute set outside React, so hydration matches.
 */
export function Reveal({ as: Tag = "div", children, ...props }: RevealProps) {
  const ref = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.reveal = "armed";
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          el.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return React.createElement(Tag, { ref, ...props }, children);
}
