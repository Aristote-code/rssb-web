"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type ShowcaseListProps = { items: { id: string; title: string }[] };

/**
 * The feature list beside the screens: plain same-page links, so it works without scripts. With
 * scripts, the feature passing the middle of the viewport is marked current (aria-current, a brand
 * bar and full-strength text). Nothing moves: only colour changes, and the list never traps focus.
 */
export function ShowcaseList({ items }: ShowcaseListProps) {
  const [current, setCurrent] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const targets = items.map((item) => document.getElementById(`feature-${item.id}`)).filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id.replace(/^feature-/, ""));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <ol className="site-showcase-list flex flex-col border-l border-default">
      {items.map((item, i) => (
        <li key={item.id}>
          <a
            href={`#feature-${item.id}`}
            aria-current={current === item.id ? "true" : undefined}
            className={cn(
              "site-showcase-link flex gap-12 rounded-sm py-12 pl-16 pr-8 text-content-regular transition-colors duration-site-quick ease-site hover:text-primary focus-visible:focus-ring",
              current === item.id ? "text-primary" : "text-secondary",
            )}
          >
            <span className="font-mono text-site-stamp text-muted pt-4">{String(i + 1).padStart(2, "0")}</span>
            <span>{item.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
