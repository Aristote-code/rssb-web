import { CheckMark } from "@/components/site/check-mark";
import { ReviewOnly } from "@/components/site/review-mode";
import { SiteLink } from "@/components/site/site-link";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { isInternalSource, REVIEW_ATTR } from "@/lib/review";

export type ContactLine = {
  id: string;
  /** What it is for: "Toll-free", "EjoHeza savings". */
  label: string;
  /** As shown and copied: "4044", "info@rssb.rw", an address. */
  value: string;
  /** tel:, mailto: or a page. */
  href?: string;
  note?: string;
  /** Where the line comes from, in the stamp's mono. */
  source?: string;
  check?: boolean;
  refId?: string;
};

type ContactBlockProps = {
  lang: Lang;
  lines: ContactLine[];
  /** "numbers": a number or address you can dial or write to set large. "text": every value at body size. */
  size?: "numbers" | "text";
  className?: string;
};

const COLUMNS: Record<number, string> = { 1: "", 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" };

/**
 * Ways to reach RSSB (PATTERNS T12, Contact; 8 Dec 2026): tint cells in one clipped radius-24 object, each a label, the number,
 * address or email as text that can be selected (a tel: or mailto: link where it has one), a line on what
 * it is for and its source. Stacked on phones; up to four across. Empty-safe.
 */
export function ContactBlock({ lang, lines, size = "numbers", className }: ContactBlockProps) {
  if (lines.length === 0) return null;
  const count = Math.min(lines.length, 4);
  return (
    <ul
      className={cn("site-tint-grid site-r-card", COLUMNS[count], className)}
    >
      {lines.map((line) => {
        // A line you can dial or write to is set large; a place or a guide stays at reading size.
        const large = size === "numbers" && Boolean(line.href && /^(tel|mailto):/.test(line.href));
        const value = <span className={large ? "text-site-h2 tabular-nums" : "text-highlight-medium"}>{line.value}</span>;
        return (
          <li
            key={line.id}
            className="site-tint site-cell flex flex-col gap-12"
          >
            <p className="text-caption-regular text-secondary">
              {line.label} <CheckMark lang={lang} check={line.check} refId={line.refId} />
            </p>
            {line.href ? (
              <SiteLink
                lang={lang}
                path={line.href}
                className="w-fit break-words rounded-sm text-primary transition-colors duration-site-quick ease-site hover:text-link focus-visible:focus-ring"
              >
                {value}
              </SiteLink>
            ) : (
              <p className="break-words text-primary">{value}</p>
            )}
            {line.note ? <p className="text-content-regular text-secondary">{line.note}</p> : null}
            {line.source ? (
              isInternalSource(line.source) ? (
                <ReviewOnly>
                  <p className="mt-auto text-caption-regular text-secondary" {...{ [REVIEW_ATTR]: "" }}>
                    {line.source}
                  </p>
                </ReviewOnly>
              ) : (
                <p className="mt-auto text-caption-regular text-secondary">{line.source}</p>
              )
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
