import { CheckMark } from "@/components/site/check-mark";
import { Reveal } from "@/components/site/reveal";
import { SiteLink } from "@/components/site/site-link";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import type { DocumentRef, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type DocumentListProps = { lang: Lang; items: Resolved<DocumentRef>[] };

/**
 * The laws and documents behind a page, as a ruled list: the title, what kind it is and who issued
 * it, its date in the stamp's mono and its status. A row links to the document when the library holds
 * a copy; until RSSB hosts its documents (corrections.md C-20, C-31) most rows are text.
 */
export function DocumentList({ lang, items }: DocumentListProps) {
  if (items.length === 0) return null;
  return (
    <Reveal as="ul" className="flex flex-col border-b border-default">
      {items.map((doc) => {
        const title = (
          <span className="text-content-accent text-primary">
            {doc.title} <CheckMark lang={lang} check={doc.check} refId={doc.ref} />
          </span>
        );
        return (
          <li key={doc.id} className="flex flex-col gap-12 border-t border-default py-24 md:flex-row md:items-center md:gap-24">
            <Icon name="document-text" variant="bulk" size={24} className="hidden shrink-0 text-icon-brand md:block" />
            <div className="flex min-w-0 flex-1 flex-col gap-4">
              {doc.path ? (
                <SiteLink lang={lang} path={doc.path} className="rounded-sm underline-offset-4 hover:underline focus-visible:focus-ring">
                  {title}
                </SiteLink>
              ) : (
                title
              )}
              <p className="text-caption-regular text-secondary">
                {doc.kind}
                {doc.issuer ? ` · ${doc.issuer}` : null}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-12 md:justify-end">
              <span className="font-mono text-site-stamp tabular-nums text-secondary">{doc.date}</span>
              {doc.status ? (
                <Badge variant="neutral" size="sm">
                  {doc.status}
                </Badge>
              ) : null}
            </div>
          </li>
        );
      })}
    </Reveal>
  );
}
