"use client";

import * as React from "react";

/**
 * A line that fills as you scroll (9 Dec 2026), rendered once in a page; it returns nothing. In every
 * `data-scroll-fill` block, the rail (`[data-scroll-rail]`) fills down to the point that sits 60% of the
 * way down the viewport (`--fill`, 0 to 1, on the block), and each stop (`[data-scroll-stop]`) lights
 * (`data-lit`) once the fill has reached its dot (`[data-scroll-dot]`). The block is marked
 * `data-armed` so it starts empty only once this runs: without scripts and under reduced motion the
 * line is full and every stop lit.
 */
export function ScrollFill() {
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const blocks = Array.from(document.querySelectorAll<HTMLElement>("main [data-scroll-fill]"));
    if (blocks.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const reach = window.innerHeight * 0.6;
      for (const block of blocks) {
        const rail = block.querySelector<HTMLElement>("[data-scroll-rail]");
        if (!rail) continue;
        const box = rail.getBoundingClientRect();
        const filled = Math.min(Math.max(reach - box.top, 0), box.height);
        block.style.setProperty("--fill", box.height > 0 ? (filled / box.height).toFixed(4) : "1");
        block.querySelectorAll<HTMLElement>("[data-scroll-stop]").forEach((stop) => {
          const dot = stop.querySelector<HTMLElement>("[data-scroll-dot]") ?? stop;
          const d = dot.getBoundingClientRect();
          stop.toggleAttribute("data-lit", filled > 0 && d.top + d.height / 2 <= box.top + filled + 1);
        });
      }
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    blocks.forEach((block) => block.setAttribute("data-armed", ""));
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
      blocks.forEach((block) => {
        block.removeAttribute("data-armed");
        block.style.removeProperty("--fill");
        block.querySelectorAll("[data-scroll-stop]").forEach((stop) => stop.removeAttribute("data-lit"));
      });
    };
  }, []);
  return null;
}
