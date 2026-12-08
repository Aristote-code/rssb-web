import { SourceStamp } from "@/components/site/source-stamp";
import type { Diagram as DiagramData, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type DiagramProps = { lang: Lang; diagram: Resolved<DiagramData> };

/**
 * The two diagrams a feature row can carry, drawn from tokens: weeks (14 weeks of maternity leave,
 * who pays which) and split (who pays what share of a bill). The accent marks RSSB's part; the
 * rest is the quiet fill, all in one tint card (8 Dec 2026). The words beside them carry the meaning, so they are not colour alone.
 */
export function Diagram({ lang, diagram }: DiagramProps) {
  const stamp = diagram.stamp;
  return (
    <figure className="site-tint site-r-card flex flex-col gap-24 p-24 md:p-32">
      {diagram.kind === "weeks" ? <Weeks diagram={diagram} /> : <Split diagram={diagram} />}
      <SourceStamp lang={lang} asAt={stamp.asAt} source={stamp.source} sourceLong={stamp.sourceLong} check={stamp.check} />
    </figure>
  );
}

function Weeks({ diagram }: { diagram: Extract<Resolved<DiagramData>, { kind: "weeks" }> }) {
  const weeks = Array.from({ length: diagram.total }, (_, i) => i + 1);
  const segmentOf = (week: number) => diagram.segments.find((s, i) => week <= s.to && week > (i === 0 ? 0 : diagram.segments[i - 1].to));
  return (
    <div className="flex flex-col gap-24">
      <ol className="flex gap-4" aria-hidden="true">
        {weeks.map((week) => {
          const accent = segmentOf(week)?.accent ?? false;
          return (
            <li key={week} className="flex min-w-0 flex-1 flex-col items-center gap-8">
              <span className={cn("block h-48 w-full rounded-sm", accent ? "bg-primary" : "site-quiet-fill")} />
              <span className="text-caption-regular tabular-nums text-secondary">{week}</span>
            </li>
          );
        })}
      </ol>
      <ul className="flex flex-col gap-12">
        {diagram.segments.map((segment) => (
          <li key={segment.to} className="flex items-center gap-12 text-content-regular text-primary">
            <span aria-hidden="true" className={cn("block h-16 w-16 shrink-0 rounded-sm", segment.accent ? "bg-primary" : "site-quiet-fill")} />
            {segment.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Split({ diagram }: { diagram: Extract<Resolved<DiagramData>, { kind: "split" }> }) {
  return (
    <div className="flex flex-col gap-24">
      <div className="flex h-48 gap-4" aria-hidden="true">
        {diagram.parts.map((part) => (
          <span key={part.label} className={cn("block rounded-sm", part.accent ? "bg-primary" : "site-quiet-fill")} style={{ flexBasis: `${part.share}%` }} />
        ))}
      </div>
      <dl className="flex justify-between gap-24">
        {diagram.parts.map((part, i) => (
          <div key={part.label} className={cn("flex min-w-0 flex-col gap-4", i > 0 && i === diagram.parts.length - 1 && "items-end text-end")}>
            <dt className="order-2 text-content-regular text-secondary">{part.label}</dt>
            <dd className="order-1 text-site-h2 tabular-nums text-primary">{part.display}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
