import { CheckMark } from "@/components/site/check-mark";
import { Reveal } from "@/components/site/reveal";
import { SiteLink } from "@/components/site/site-link";
import { SourceStamp } from "@/components/site/source-stamp";
import type { Figure, Resolved, StripCell } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type NumberStripProps =
  | { lang: Lang; kind: "figures"; figures: Resolved<Figure>[]; label?: string; className?: string }
  | { lang: Lang; kind: "sentences"; cells: Resolved<StripCell>[]; label?: string; className?: string };

/* Hairlines between the cells: stacked on phones, two by two from 768, one row from 1024. */
const COLUMNS: Record<number, string> = { 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

function cellClass(i: number, count: number, padded = true) {
  return cn(
    "flex flex-col gap-16 border-default",
    padded && "p-24 md:p-32",
    i > 0 && "border-t",
    i % 2 === 1 && "md:border-l",
    i === 1 && "md:border-t-0",
    count === 3 && i === 2 && "md:col-span-2 lg:col-span-1",
    "lg:border-t-0",
    i > 0 && "lg:border-l",
  );
}

/**
 * Framer's four-cell proof strip (PATTERNS §5.1, §5.7): one rounded box, hairlines between the cells,
 * each cell one number. "figures": the serif figure, what it counts and its stamp (CPP's three-figure
 * row). "sentences": a sentence with its number in full strength and the rest quieter, its stamp, and
 * a link to the story or page behind it. Two to four cells; empty-safe.
 */
export function NumberStrip(props: NumberStripProps) {
  const { lang, label, className } = props;
  if (props.kind === "figures") {
    const list = props.figures.slice(0, 4);
    if (list.length === 0) return null;
    // A long value ("Rwf 3.9 trillion") steps the whole row down to the H2 size, so no figure wraps.
    const long = list.some((f) => f.value.length > 12);
    return (
      <Reveal as="ul" aria-label={label} className={cn("site-card grid overflow-hidden rounded-xl border border-default bg-surface md:grid-cols-2", COLUMNS[list.length], className)}>
        {list.map((f, i) => (
          <li key={f.id} className={cellClass(i, list.length)}>
            <p className={cn("font-serif tabular-nums text-primary", list.length === 4 || long ? "text-site-h2" : "text-site-h1 md:text-site-figure")}>{f.value}</p>
            <div className="mt-auto flex flex-col gap-4">
              <p className="text-content-regular text-secondary">{f.label}</p>
              <SourceStamp lang={lang} asAt={f.asAt} source={f.source} sourceLong={f.sourceLong} check={f.check} />
            </div>
          </li>
        ))}
      </Reveal>
    );
  }
  const list = props.cells.slice(0, 4);
  if (list.length === 0) return null;
  return (
    <Reveal as="ul" aria-label={label} className={cn("site-card grid overflow-hidden rounded-xl border border-default bg-surface md:grid-cols-2", COLUMNS[list.length], className)}>
      {list.map((cell, i) => {
        const sentence = (
          <span className="flex flex-col gap-8">
            <span className="font-serif text-site-h3 tabular-nums text-primary">{cell.value}</span>
            <span className="text-content-regular text-secondary">
              {cell.text} <CheckMark lang={lang} check={cell.check} refId={cell.ref} />
            </span>
          </span>
        );
        return (
          <li key={cell.id} className={cellClass(i, list.length, false)}>
            {cell.path ? (
              <SiteLink
                lang={lang}
                path={cell.path}
                className="site-row flex h-full flex-col justify-between gap-16 p-24 transition-colors duration-site-quick ease-site hover:bg-subtle focus-visible:focus-ring md:p-32"
              >
                {sentence}
                <SourceStamp lang={lang} asAt={cell.stamp.asAt} source={cell.stamp.source} sourceLong={cell.stamp.sourceLong} check={cell.stamp.check} />
              </SiteLink>
            ) : (
              <div className="flex h-full flex-col justify-between gap-16 p-24 md:p-32">
                {sentence}
                <SourceStamp lang={lang} asAt={cell.stamp.asAt} source={cell.stamp.source} sourceLong={cell.stamp.sourceLong} check={cell.stamp.check} />
              </div>
            )}
          </li>
        );
      })}
    </Reveal>
  );
}
