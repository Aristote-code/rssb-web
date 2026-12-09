import Image from "next/image";

export type PhotoCard = { id: string; title: string; image: { src: string; alt: string }; position?: string };

/**
 * Story cards with an image (Framer S29, 9 Dec 2026): tall 4:5 photographs side by side from 768, each
 * with its one-word title under it, not on it. Below 768 the first runs the full width and the next two
 * share a row, so all three show without a sideways scroll.
 */
export function PhotoCards({ items, label }: { items: PhotoCard[]; label: string }) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className="site-photo-cards">
      {items.map((item) => (
        <li key={item.id} className="site-photo-card">
          <div className="site-photo-card-image site-r-card bg-muted">
            <Image
              src={item.image.src}
              alt={item.image.alt}
              fill
              sizes="(min-width: 1248px) 384px, (min-width: 768px) 31vw, 100vw"
              className="object-cover"
              style={item.position ? { objectPosition: item.position } : undefined}
            />
          </div>
          <h3 className="site-title-lg text-primary">{item.title}</h3>
        </li>
      ))}
    </ul>
  );
}
