"use client";

import * as React from "react";

/**
 * The storytelling pages' motion (8 Dec 2026), rendered once in a page; it returns nothing.
 *
 * Reveals: a visual marked `data-story-reveal` that is still below the fold at load is armed
 * (`data-armed`: its parts wait, hidden) and plays once (`data-play`) as it enters: the journey's line
 * draws and its stops rise, the tiers' objects rise and glow, the rate's bars grow. Nothing is hidden
 * without scripts or under reduced motion, and nothing above the fold blinks.
 *
 * Chapters: in a `data-chapters` block, the last chapter whose top has passed the middle of the
 * viewport is the active one (`data-active` on it and on its scene on the sticky stage), and the
 * stage's counter follows.
 * The block is marked `data-live` so the others dim only once this runs.
 */
export function StoryMotion() {
  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observers: IntersectionObserver[] = [];

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const fold = window.innerHeight;
      const reveals = Array.from(document.querySelectorAll<HTMLElement>("main [data-story-reveal]")).filter(
        (el) => el.getBoundingClientRect().top > fold * 0.9,
      );
      if (reveals.length > 0) {
        const reveal = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              entry.target.setAttribute("data-play", "");
              reveal.unobserve(entry.target);
            }
          },
          { rootMargin: "0px 0px -18% 0px" },
        );
        reveals.forEach((el) => {
          el.setAttribute("data-armed", "");
          reveal.observe(el);
        });
        observers.push(reveal);
      }
    }

    const cleanups: Array<() => void> = [];
    document.querySelectorAll<HTMLElement>("main [data-chapters]").forEach((root) => {
      const chapters = Array.from(root.querySelectorAll<HTMLElement>("[data-chapter]"));
      const scenes = Array.from(root.querySelectorAll<HTMLElement>("[data-scene]"));
      const counter = root.querySelector<HTMLElement>("[data-chapter-counter]");
      if (chapters.length === 0) return;
      let current = 0;
      let frame = 0;
      const activate = (index: number) => {
        current = index;
        chapters.forEach((el, i) => el.toggleAttribute("data-active", i === index));
        scenes.forEach((el, i) => el.toggleAttribute("data-active", i === index));
        if (counter) counter.textContent = `${index + 1} / ${chapters.length}`;
      };
      // The last chapter whose top has passed the middle of the viewport; the first above the block.
      // Read from the layout on every scroll, so a jump (Home, End, a link) lands on the right chapter.
      const update = () => {
        frame = 0;
        const middle = window.innerHeight / 2;
        let index = 0;
        chapters.forEach((el, i) => {
          if (el.getBoundingClientRect().top <= middle) index = i;
        });
        if (index !== current) activate(index);
      };
      const schedule = () => {
        if (frame === 0) frame = window.requestAnimationFrame(update);
      };
      root.setAttribute("data-live", "");
      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      cleanups.push(() => {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        if (frame !== 0) window.cancelAnimationFrame(frame);
      });
    });

    return () => {
      observers.forEach((o) => o.disconnect());
      cleanups.forEach((done) => done());
    };
  }, []);
  return null;
}
