import { CardName } from "@/components/site/blocks/arrow";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import type { DocumentRef, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type DocumentListProps = { lang: Lang; items: Resolved<DocumentRef>[] };

/**
 * The laws and documents behind a page (8 Dec 2026): tint rows in one clipped radius-24 object, 2px
 * apart. Each row its title (with the arrow when the library holds a copy, the whole row then being the
 * link), what kind it is and who issued it under it, and its date and status on the right. Until RSSB
 * hosts its documents (corrections.md C-20, C-31) most rows are text.
 */
export function DocumentList({ lang, items }: DocumentListProps) {
  if (items.length === 0) return null;
  return (
    <ul className="site-tint-grid site-r-card">
      {items.map((doc) => {
        const inner = (
          <>
            <span className="flex min-w-0 flex-1 flex-col gap-4">
              <span className="text-content-accent text-primary">
                {doc.path ? <CardName>{doc.title}</CardName> : doc.title} <CheckMark lang={lang} check={doc.check} refId={doc.ref} />
              </span>
              <span className="text-caption-regular text-secondary">
                {doc.kind}
                {doc.issuer ? ` · ${doc.issuer}` : null}
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-12 text-caption-regular tabular-nums text-secondary md:justify-end">
              <span>{doc.date}</span>
              {doc.status ? <span>{doc.status}</span> : null}
            </span>
          </>
        );
        const row = "site-tint site-row-cell flex w-full flex-col gap-8 md:flex-row md:items-center md:gap-24";
        return (
          <li key={doc.id} className="flex">
            {doc.path ? (
              <SiteLink lang={lang} path={doc.path} className={`${row} site-focus-inset group`}>
                {inner}
              </SiteLink>
            ) : (
              <div className={row}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
