import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import type { Resolved, SupportLine } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type SupportLinesProps = { lang: Lang; lines: Resolved<SupportLine>[]; className?: string };

/**
 * Numbers, codes and addresses to reach RSSB: the value large (numbers and codes in mono, so * and # read clearly), what
 * it is for under it, and a note. A number with a tel: or mailto: address is a link.
 */
export function SupportLines({ lang, lines, className }: SupportLinesProps) {
  if (lines.length === 0) return null;
  return (
    <ul className={cn("flex flex-col", className)}>
      {lines.map((line) => {
        /* Mono only for a number or code to dial (so * and # read clearly); an address is at the headline weight. */
        const value = <span className={cn("text-site-h3 text-primary", /^[\d*#+ ]+$/.test(line.value) ? "font-mono tabular-nums" : undefined)}>{line.value}</span>;
        return (
          <li key={line.id} className="flex flex-col gap-4 border-t border-default py-16">
            {line.href ? (
              <SiteLink
                lang={lang}
                path={line.href}
                className="w-fit rounded-sm underline underline-offset-4 transition-colors duration-site-quick ease-site hover:text-secondary focus-visible:focus-ring"
              >
                {value}
              </SiteLink>
            ) : (
              value
            )}
            <p className="text-content-regular text-secondary">
              {line.label}
              {line.note ? <span className="text-muted"> · {line.note}</span> : null} <CheckMark lang={lang} check={line.check} refId={line.ref} />
            </p>
          </li>
        );
      })}
    </ul>
  );
}
