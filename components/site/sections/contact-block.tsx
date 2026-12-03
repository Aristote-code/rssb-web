import { CheckMark } from "@/components/site/check-mark";
import { Reveal } from "@/components/site/reveal";
import { SiteLink } from "@/components/site/site-link";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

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
  /** "numbers": a number or address you can dial or write to set large in the serif. "text": every value at body size. */
  size?: "numbers" | "text";
  className?: string;
};

const COLUMNS: Record<number, string> = { 1: "", 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" };

/**
 * Ways to reach RSSB (PATTERNS T12, Contact): one rounded box of ruled cells, each a label, the number,
 * address or email as text that can be selected (a tel: or mailto: link where it has one), a line on what
 * it is for and its source. Stacked on phones; up to four across. Empty-safe.
 */
export function ContactBlock({ lang, lines, size = "numbers", className }: ContactBlockProps) {
  if (lines.length === 0) return null;
  const count = Math.min(lines.length, 4);
  return (
    <Reveal
      as="ul"
      className={cn("site-card grid overflow-hidden rounded-xl border border-default bg-surface", COLUMNS[count], className)}
    >
      {lines.map((line, i) => {
        // A line you can dial or write to is set large; a place or a guide stays at reading size.
        const large = size === "numbers" && Boolean(line.href && /^(tel|mailto):/.test(line.href));
        const value = <span className={large ? "font-serif text-site-h2 tabular-nums" : "text-highlight-medium"}>{line.value}</span>;
        return (
          <li
            key={line.id}
            className={cn(
              "flex flex-col gap-12 border-default p-24 md:p-32",
              i > 0 && "border-t",
              count >= 2 && i % 2 === 1 && "md:border-l",
              count >= 2 && i === 1 && "md:border-t-0",
              count >= 3 && "lg:border-t-0",
              count >= 3 && i > 0 && "lg:border-l",
            )}
          >
            <p className="text-caption-medium text-secondary">
              {line.label} <CheckMark lang={lang} check={line.check} refId={line.refId} />
            </p>
            {line.href ? (
              <SiteLink
                lang={lang}
                path={line.href}
                className="w-fit break-words rounded-sm text-primary underline-offset-4 transition-colors duration-site-quick ease-site hover:text-link hover:underline focus-visible:focus-ring"
              >
                {value}
              </SiteLink>
            ) : (
              <p className="break-words text-primary">{value}</p>
            )}
            {line.note ? <p className="text-content-regular text-secondary">{line.note}</p> : null}
            {line.source ? <p className="mt-auto font-mono text-site-stamp text-muted">{line.source}</p> : null}
          </li>
        );
      })}
    </Reveal>
  );
}
