import { CheckMark } from "@/components/site/check-mark";
import type { Lang } from "@/lib/i18n";

/**
 * Spec rows (Framer S76, 9 Dec 2026): plain rows on white, a hairline over each and under the last
 * (the owner's 9 Dec allowance); the label at 18 in full strength at the left, its text at 18 in the
 * secondary colour at the right. On phones the label sits over its text. No icons, no numbers set large.
 */
export function SpecRows({ lang, rows, label }: { lang: Lang; rows: { id: string; label: string; text: string; check?: boolean; ref?: string }[]; label: string }) {
  if (rows.length === 0) return null;
  return (
    <dl aria-label={label} className="site-spec">
      {rows.map((row) => (
        <div key={row.id} className="site-spec-row">
          <dt className="site-title-sm text-primary">{row.label}</dt>
          <dd className="text-site-lead text-secondary">
            {row.text} <CheckMark lang={lang} check={row.check} refId={row.ref} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
