"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type FeatureStackNavProps = {
  /** The stack's id: each card is `${stackId}-${item.id}`. */
  stackId: string;
  items: { id: string; title: string }[];
  /** Names the list: "Pension benefits". */
  label: string;
};

/**
 * The sticky list beside a feature stack (Framer S19's side panel): plain same-page links, so it works
 * without scripts. With scripts, the card passing the middle of the viewport is marked current: its row
 * turns white on the tint panel, the card gets `data-current`, and the stack gets `data-ready`, which
 * lets CSS dim the cards out of focus (from 1024, never under reduced motion). Nothing traps focus.
 */
export function FeatureStackNav({ stackId, items, label }: FeatureStackNavProps) {
  const [current, setCurrent] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const stack = document.getElementById(stackId);
    const cards = items.map((item) => document.getElementById(`${stackId}-${item.id}`)).filter((el): el is HTMLElement => Boolean(el));
    if (!stack || cards.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id.slice(stackId.length + 1);
          setCurrent(id);
          cards.forEach((card) => card.toggleAttribute("data-current", card === entry.target));
        }
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );
    cards.forEach((el) => observer.observe(el));
    // Until a card crosses the middle, the first one is the current one.
    cards[0].setAttribute("data-current", "");
    stack.setAttribute("data-ready", "");
    return () => {
      observer.disconnect();
      stack.removeAttribute("data-ready");
      cards.forEach((card) => card.removeAttribute("data-current"));
    };
  }, [stackId, items]);

  const active = current ?? items[0]?.id;
  return (
    <nav aria-label={label} className="site-stack-nav site-tint site-r-card">
      <ol className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${stackId}-${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={cn(
                "site-stack-nav-link flex rounded-lg px-16 py-12 text-content-regular focus-visible:focus-ring",
                active === item.id ? "text-primary" : "text-secondary",
              )}
            >
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
