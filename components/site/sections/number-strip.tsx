import { CardName } from "@/components/site/blocks/arrow";
import { FigureCard, figureColumns, isLongValue } from "@/components/site/blocks/figure-card";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import type { Figure, Resolved, StripCell } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type NumberStripProps =
  | { lang: Lang; kind: "figures"; figures: Resolved<Figure>[]; label?: string; className?: string }
  | { lang: Lang; kind: "sentences"; cells: Resolved<StripCell>[]; label?: string; className?: string };

/** Two to four equal cards; four sit in one row from 1024 when no value is long, else two by two. */
function columns(count: number, long: boolean) {
  if (count === 4 && !long) return "md:grid-cols-2 lg:grid-cols-4";
  return figureColumns(count);
}

/**
 * The proof strip (8 Dec 2026): numbers are never plain. "figures": one ink card per figure (value
 * large and white, what it counts, the quiet stamp). "sentences": an ink card per sentence, its number
 * at the card size and the rest at 76%, the stamp at its foot, the whole card the link to the story or
 * page behind it. Two to four cards of equal height; empty-safe.
 */
export function NumberStrip(props: NumberStripProps) {
  const { lang, label, className } = props;
  if (props.kind === "figures") {
    const list = props.figures.slice(0, 4);
    if (list.length === 0) return null;
    const long = list.some((f) => isLongValue(f.value));
    return (
      <ul aria-label={label} className={cn("grid gap-8", columns(list.length, long), className)}>
        {list.map((f) => (
          <li key={f.id}>
            <FigureCard lang={lang} figure={f} />
          </li>
        ))}
      </ul>
    );
  }
  const list = props.cells.slice(0, 4);
  if (list.length === 0) return null;
  const long = list.some((c) => isLongValue(c.value));
  return (
    <ul aria-label={label} className={cn("grid gap-8", columns(list.length, long), className)}>
      {list.map((cell) => {
        const classes = "site-ink site-figure-card site-r-card group flex h-full flex-col justify-end gap-12 p-24 lg:p-32";
        const body = (
          <>
            <span className={cn("site-card-value site-on-dark", isLongValue(cell.value) && "site-card-value-long")}>{cell.value}</span>
            <span className="text-content-regular site-on-dark-soft">
              {cell.path ? <CardName>{cell.text}</CardName> : cell.text} <CheckMark lang={lang} check={cell.check} refId={cell.ref} />
            </span>
            <QuietStamp lang={lang} asAt={cell.stamp.asAt} source={cell.stamp.source} sourceLong={cell.stamp.sourceLong} check={cell.stamp.check} />
          </>
        );
        return (
          <li key={cell.id}>
            {cell.path ? (
              <SiteLink lang={lang} path={cell.path} className={cn(classes, "focus-visible:focus-ring")}>
                {body}
              </SiteLink>
            ) : (
              <div className={classes}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
