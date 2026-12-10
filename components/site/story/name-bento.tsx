import { Numeral } from "@/components/site/story/numeral";
import { Icon } from "@/components/ui/icon";
import { storyIcon } from "@/lib/story-art";

/**
 * A ruled bento of short names (Framer S24 "Name.", 9 Dec 2026), on white: one object with a hairline
 * round it and between its cells, each cell a short sentence at its foot under its own line icon
 * (lib/story-art.ts, `group`; a cell without a fitting icon has none). The first cell is the larger:
 * when its sentence starts with `lead` ("*506#"), that value is drawn as a numeral on white and the
 * sentence runs on under it ("on MTN and Airtel."); it is still read as one sentence. From 1024 four
 * columns, the first cell two wide; two from 640; one on phones.
 */
export function NameBento({ items, group, lead, label }: { items: { id: string; text: string }[]; group: string; lead?: string; label: string }) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className="site-name-bento site-r-card">
      {items.map((item, i) => {
        if (i === 0 && lead && item.text.startsWith(lead)) {
          return (
            <li key={item.id} className="site-name-cell" data-lead="">
              <Numeral value={lead} tone="white" size={96} aria-hidden />
              <p className="site-title-sm text-primary">
                <span className="sr-only">{lead} </span>
                {item.text.slice(lead.length).trim()}
              </p>
            </li>
          );
        }
        const icon = storyIcon(group, item.id);
        return (
          <li key={item.id} className="site-name-cell" data-lead={i === 0 ? "" : undefined}>
            {icon ? <Icon name={icon} variant="linear" size={20} className="site-cell-icon" /> : <span />}
            <p className="site-title-sm text-primary">{item.text}</p>
          </li>
        );
      })}
    </ul>
  );
}
