import { CheckMark } from "@/components/site/check-mark";
import { SourceStamp } from "@/components/site/source-stamp";
import type { ArticleFigure, Figure, NewsArticle, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type PullFigure = { id: string; value: string; label: string; asAt: string; source: string; sourceLong?: string; check: boolean };

type ArticleBodyProps = {
  lang: Lang;
  article: Pick<Resolved<NewsArticle>, "lead" | "paragraphs" | "sources">;
  /** Figures set apart beside the text: Figures by id, then the article's own, each with its stamp. */
  figures?: Resolved<Figure>[];
  ownFigures?: Resolved<ArticleFigure>[];
  /** "The numbers", "Sources". */
  numbersLabel: string;
  sourcesLabel: string;
};

/**
 * An article's text (PATTERNS §1.1, §1.2, §5.5): the 648 reading column with the lead in full strength,
 * paragraphs 20 apart and a sub-head 40 above its paragraph; the figures it names set apart beside it from
 * 1024 (after the text on phones), each with its stamp; and the numbered list of sources at the end.
 */
export function ArticleBody({ lang, article, figures = [], ownFigures = [], numbersLabel, sourcesLabel }: ArticleBodyProps) {
  const pulls: PullFigure[] = [
    ...figures.map((f) => ({ id: f.id, value: f.value, label: f.label, asAt: f.asAt, source: f.source, sourceLong: f.sourceLong, check: f.check })),
    ...ownFigures.map((f) => ({ id: f.id, value: f.value, label: f.label, asAt: f.stamp.asAt, source: f.stamp.source, sourceLong: f.stamp.sourceLong, check: f.stamp.check || Boolean(f.check) })),
  ];
  return (
    <div className="grid gap-40 lg:grid-cols-12 lg:gap-24">
      <div className="flex min-w-0 flex-col gap-24 lg:col-span-7">
        <p className="site-reading text-site-lead text-primary">{article.lead}</p>
        {article.paragraphs.map((p) => (
          <div key={p.id} className="site-reading flex flex-col gap-16">
            {p.heading ? <h2 className="mt-16 font-serif text-site-h3 text-primary">{p.heading}</h2> : null}
            <p className="text-site-lead text-secondary">
              {p.text} <CheckMark lang={lang} check={p.check} refId={p.ref} />
            </p>
          </div>
        ))}
        {article.sources.length > 0 ? (
          <div className="site-reading mt-24 flex flex-col gap-12 border-t border-default pt-24">
            <h2 className="text-content-accent text-primary">{sourcesLabel}</h2>
            <ol className="flex flex-col gap-8">
              {article.sources.map((s, i) => (
                <li key={s.id} className="flex gap-12 text-caption-regular text-secondary">
                  <span aria-hidden="true" className="font-mono text-site-stamp tabular-nums text-muted">
                    {i + 1}
                  </span>
                  <span>
                    {s.label} <span className="font-mono text-site-stamp text-muted">· {s.date}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </div>
      {pulls.length > 0 ? (
        <aside aria-label={numbersLabel} className="lg:col-span-4 lg:col-start-9 lg:row-start-1">
          <div className="site-sticky-head flex flex-col">
            <ul className="flex flex-col border-b border-default">
              {pulls.map((f) => (
                <li key={f.id} className="flex flex-col gap-8 border-t border-strong py-24">
                  <p className="font-serif text-site-h2 tabular-nums text-primary">{f.value}</p>
                  <p className="text-content-regular text-secondary">{f.label}</p>
                  <SourceStamp lang={lang} asAt={f.asAt} source={f.source} sourceLong={f.sourceLong} check={f.check} />
                </li>
              ))}
            </ul>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
