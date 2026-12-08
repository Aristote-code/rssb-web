import { CheckMark } from "@/components/site/check-mark";
import { FigureCard } from "@/components/site/blocks/figure-card";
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
 * 1024 (after the text on phones) as ink cards, each with its stamp; and the numbered list of sources
 * at the end on a tint card. No rules (8 Dec 2026).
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
            {p.heading ? <h2 className="mt-16 text-site-h3 text-primary">{p.heading}</h2> : null}
            <p className="text-site-lead text-secondary">
              {p.text} <CheckMark lang={lang} check={p.check} refId={p.ref} />
            </p>
          </div>
        ))}
        {article.sources.length > 0 ? (
          <div className="site-reading site-tint mt-24 flex flex-col gap-12 rounded-xl p-24">
            <h2 className="text-content-accent text-primary">{sourcesLabel}</h2>
            <ol className="flex flex-col gap-8">
              {article.sources.map((s, i) => (
                <li key={s.id} className="flex gap-12 text-caption-regular text-secondary">
                  <span aria-hidden="true" className="text-caption-regular tabular-nums text-secondary">
                    {i + 1}
                  </span>
                  <span>
                    {s.label} <span className="tabular-nums">· {s.date}</span>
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
            <ul className="flex flex-col gap-8">
              {pulls.map((f) => (
                <li key={f.id}>
                  <FigureCard lang={lang} figure={f} />
                </li>
              ))}
            </ul>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
