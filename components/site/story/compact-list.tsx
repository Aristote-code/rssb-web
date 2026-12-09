/**
 * A compact list of names (Framer S26 "The list goes on", 9 Dec 2026), on white with no shell: the
 * names at 24, in three columns from 1024 (two from 640), a hairline over each row and under the last.
 */
export function CompactList({ items, label }: { items: { id: string; title: string }[]; label: string }) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className="site-compact-list">
      {items.map((item) => (
        <li key={item.id} className="site-compact-item text-feature-standard text-primary">
          {item.title}
        </li>
      ))}
    </ul>
  );
}
