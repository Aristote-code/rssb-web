import { CheckMark } from "@/components/site/check-mark";
import type { Lang } from "@/lib/i18n";

/**
 * A channel panel (Framer S73, 9 Dec 2026): one tint panel, radius 24, a cell per channel (its name and
 * one line), side by side from 1024 with a hairline between them, stacked on phones.
 */
export function ChannelPanel({ lang, cells, label }: { lang: Lang; cells: { id: string; title: string; body: string; check?: boolean; ref?: string }[]; label: string }) {
  if (cells.length === 0) return null;
  return (
    <ul aria-label={label} className="site-channels site-tint site-r-card">
      {cells.map((cell) => (
        <li key={cell.id} className="site-channel">
          <h3 className="text-content-accent text-primary">{cell.title}</h3>
          <p className="text-content-regular text-secondary">
            {cell.body} <CheckMark lang={lang} check={cell.check} refId={cell.ref} />
          </p>
        </li>
      ))}
    </ul>
  );
}
