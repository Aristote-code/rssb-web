"use client";

import * as React from "react";

/**
 * The turn of a TurnCard (9 Dec 2026): from 768 and with motion allowed, it stacks the two faces into
 * one card (`data-armed`) and turns it over while the card's middle is above the viewport's (and back,
 * scrolling up), so neither face is ever reachable only by the turn. Under reduced motion, on phones
 * and without scripts it does nothing: the faces stay side by side, or stacked.
 */
export function TurnMotion({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 768px)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const turned = rect.top + rect.height / 2 < window.innerHeight / 2;
      if (turned) root.setAttribute("data-turned", "");
      else root.removeAttribute("data-turned");
    };
    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };
    const arm = () => {
      if (motion.matches) {
        root.setAttribute("data-armed", "");
        update();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
      } else {
        root.removeAttribute("data-armed");
        root.removeAttribute("data-turned");
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
      }
    };
    arm();
    motion.addEventListener("change", arm);
    return () => {
      motion.removeEventListener("change", arm);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
