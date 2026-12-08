"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { REVIEW_ATTR } from "@/lib/review";

/** Review mode is on when the URL has ?review=1. Read on the client only; off on the server. */
function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}
const getSnapshot = () => new URLSearchParams(window.location.search).get("review") === "1";
const getServerSnapshot = () => false;

export function useReviewMode() {
  return React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** A small marker beside a stamp whose item needs checking. Renders nothing when review mode is off. */
export function ReviewMarker({ label, text }: { label: string; text: string }) {
  const on = useReviewMode();
  if (!on) return null;
  return (
    <Badge variant="warning" size="sm" title={label}>
      {text}
      <span className="sr-only">: {label}</span>
    </Badge>
  );
}

/**
 * What only the reviewer sees: a source line that names an internal working note (lib/review.ts ›
 * isInternalSource). Hidden in the public view, shown in review mode (?review=1) for the owner to confirm.
 */
export function ReviewOnly({ children }: { children: React.ReactNode }) {
  const on = useReviewMode();
  return on ? <>{children}</> : null;
}

/** A fixed corner badge with the number of items to check on the page. Only in review mode. */
export function ReviewBadge({ label, format, notes }: { label: string; format: { one: string; other: string }; notes?: { label: string; href: string } }) {
  const on = useReviewMode();
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!on) return;
    const update = () => setCount(document.querySelectorAll(`[${REVIEW_ATTR}]`).length);
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [on]);

  if (!on) return null;
  const text = count === 1 ? format.one : format.other.replace("{count}", String(count));
  return (
    <div className="fixed bottom-16 right-16 z-toast flex items-center gap-8 rounded-lg border border-default bg-surface p-4 pr-12 shadow-float">
      <div role="status" aria-label={label}>
        <Badge variant="warning" size="md" appearance="solid" showIcon>
          {text}
        </Badge>
      </div>
      {notes ? (
        <a href={notes.href} className="rounded-sm text-caption-medium text-link underline underline-offset-4 focus-visible:focus-ring">
          {notes.label}
        </a>
      ) : null}
    </div>
  );
}
