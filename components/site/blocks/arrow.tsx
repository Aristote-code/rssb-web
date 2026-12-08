import { cn } from "@/lib/cn";

/**
 * The "Name →" arrow (Framer: an inline svg after the label, 20 viewBox, stroke 1.5, in the text
 * colour). 60% at rest, full when its card (`group`) is hovered or focused. Decorative.
 */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={cn("site-arrow", className)}>
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

/** A card's name with the arrow after its last word (the arrow never wraps alone onto a line). */
export function CardName({ children }: { children: string }) {
  const words = children.split(" ");
  const last = words.pop();
  return (
    <>
      {words.length ? `${words.join(" ")} ` : null}
      <span className="whitespace-nowrap">
        {last}
        <Arrow />
      </span>
    </>
  );
}
