"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

/** A new word every 3.1s, as on Ishema (the letters' entrance is in .site-hero-word, app/globals.css). */
const HOLD_MS = 3100;

/**
 * The hero headline's rotating last word (docs/HERO.md), with Ishema's switch: the old word cuts out
 * and the new one's letters each fade in, rise and unblur, 50ms apart. Purely visual: the h1 carries
 * the full sentence for assistive tech, so this is aria-hidden. The server and no-JS render the first
 * word at rest. No rotation with reduced motion; paused while the tab is hidden. The word sits on its
 * centred second line after its prefix ("of"); the line keeps the width of its longest form, so a
 * change never moves the words before it or the height of the headline.
 */
export function HeroWord({ words, prefix }: { words: string[]; prefix?: string }) {
  const [index, setIndex] = useState(0);
  // The first word is at rest at first paint (the headline's own entrance covers it); later words animate in.
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    if (words.length < 2) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout> | undefined;

    const schedule = () => {
      clearTimeout(timer);
      if (motion.matches || document.hidden) return;
      timer = setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setMoved(true);
        schedule();
      }, HOLD_MS);
    };
    const onMotion = () => {
      if (motion.matches) {
        clearTimeout(timer);
        setIndex(0);
        setMoved(false);
      } else schedule();
    };

    schedule();
    document.addEventListener("visibilitychange", schedule);
    motion.addEventListener("change", onMotion);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
      motion.removeEventListener("change", onMotion);
    };
  }, [words.length]);

  // Remounted per word (key) so every letter's entrance runs; a space keeps its width as a no-break space.
  // The prefix ("of", white) is inside the remounted part: when a word of another length centres the
  // line again, new nodes are drawn instead of old ones moving, so nothing counts as a layout shift.
  return (
    <span aria-hidden="true" key={index}>
      {prefix ? `${prefix} ` : null}
      <span className="site-hero-word" data-moved={moved || undefined}>
        {Array.from(words[index]).map((ch, i) => (
          <span key={i} className="site-hero-letter" style={{ "--site-letter": i } as CSSProperties}>
            {ch === " " ? " " : ch}
          </span>
        ))}
      </span>
    </span>
  );
}
