import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import type { Resolved, SupportLine } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type SupportLinesProps = {
  lang: Lang;
  lines: Resolved<SupportLine>[];
  /**
   * tint (default): tint rows in one clipped object. board: one ink object, the codes large and white
   * in a row, they are the picture (the portals overview's phone codes). cards: an ink card per line, the
   * number large (a hub's contacts).
   */
  variant?: "tint" | "board" | "cards";
  className?: string;
};

/** A number or code to dial: mono, so * and # read clearly. An address is not. */
const isDial = (value: string) => /^[\d*#+ ]+$/.test(value);

/**
 * Numbers, codes and addresses to reach RSSB: the value large (numbers and codes in mono, so * and # read
 * clearly), what it is for under it, and a note. A number with a tel: or mailto: address is a link; on
 * ink the whole cell is that link.
 */
export function SupportLines({ lang, lines, variant = "tint", className }: SupportLinesProps) {
  if (lines.length === 0) return null;

  if (variant !== "tint") {
    const board = variant === "board";
    return (
      <ul
        className={cn(
          board ? "site-ink site-r-card site-support-board" : cn("grid gap-8", lines.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"),
          className,
        )}
      >
        {lines.map((line) => {
          const body = (
            <>
              <span className={cn("site-on-dark", isDial(line.value) ? "site-card-value font-mono" : "text-site-h3")}>{line.value}</span>
              <span className="flex flex-col gap-4">
                <span className="text-content-regular site-on-dark-soft">
                  {line.label} <CheckMark lang={lang} check={line.check} refId={line.ref} />
                </span>
                {line.note ? <span className="text-caption-regular site-on-dark-faint">{line.note}</span> : null}
              </span>
            </>
          );
          const cell = cn(
            "flex h-full flex-col justify-between gap-24",
            board ? "site-support-board-cell" : "site-ink site-r-card site-support-card p-24 lg:p-32",
          );
          return (
            <li key={line.id} className="flex">
              {line.href ? (
                <SiteLink lang={lang} path={line.href} className={cn(cell, "site-ink-link w-full focus-visible:focus-ring focus-visible:focus-ring-inverse")}>
                  {body}
                </SiteLink>
              ) : (
                <div className={cn(cell, "w-full")}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className={cn("site-tint-grid site-r-card", className)}>
      {lines.map((line) => {
        const value = <span className={cn("text-site-h3 text-primary", isDial(line.value) ? "font-mono tabular-nums" : undefined)}>{line.value}</span>;
        return (
          <li key={line.id} className="site-tint site-row-cell flex flex-col gap-4">
            {line.href ? (
              <SiteLink
                lang={lang}
                path={line.href}
                className="w-fit rounded-sm transition-colors duration-site-quick ease-site hover:text-link focus-visible:focus-ring"
              >
                {value}
              </SiteLink>
            ) : (
              value
            )}
            <p className="text-content-regular text-secondary">
              {line.label}
              {line.note ? <span> · {line.note}</span> : null} <CheckMark lang={lang} check={line.check} refId={line.ref} />
            </p>
          </li>
        );
      })}
    </ul>
  );
}
