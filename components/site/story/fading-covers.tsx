import Image from "next/image";
import { CardName } from "@/components/site/blocks/arrow";
import { SiteLink } from "@/components/site/site-link";
import type { Lang } from "@/lib/i18n";

export type FadingCover = { id: string; path: string; image: { src: string }; position?: string; tag: string; title: string; line: string };

/**
 * A grid of fading covers (Framer S41, 9 Dec 2026): each card a photograph, radius 24 at its top, that
 * dissolves into the white page at its foot, with a short tag, the title at 18 and one line in the fade
 * under it. The whole card is the link; on hover the photo dims a little. Three across from 1024, two
 * from 640, one on phones. The photos are decorative: the words name the page.
 */
export function FadingCovers({ lang, items, label, priority = false }: { lang: Lang; items: FadingCover[]; label: string; priority?: boolean }) {
  if (items.length === 0) return null;
  return (
    <ul data-rise aria-label={label} className="site-fading-covers">
      {items.map((item, i) => (
        <li key={item.id} className="flex">
          <SiteLink lang={lang} path={item.path} className="site-fading-cover group focus-visible:focus-ring">
            <span className="site-fading-cover-photo" aria-hidden="true">
              <Image
                src={item.image.src}
                alt=""
                fill
                priority={priority && i < 3}
                sizes="(min-width: 1248px) 395px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
                style={item.position ? { objectPosition: item.position } : undefined}
              />
            </span>
            <span className="site-fading-cover-text">
              <span className="text-caption-regular text-secondary">{item.tag}</span>
              <span className="site-title-sm text-primary">
                <CardName>{item.title}</CardName>
              </span>
              <span className="text-content-regular text-secondary">{item.line}</span>
            </span>
          </SiteLink>
        </li>
      ))}
    </ul>
  );
}
