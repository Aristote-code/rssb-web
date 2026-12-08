import Image from "next/image";
import { CardName } from "@/components/site/blocks/arrow";
import { SiteLink } from "@/components/site/site-link";
import type { PictogramName } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { pictograms } from "@/lib/pictograms";

export type CrossLink = { id: string; title: string; line: string; path: string; /** A scheme's bare pictogram, at the cell's top left. */ pictogram?: PictogramName };

type CrossLinksProps = { lang: Lang; links: CrossLink[] };

function columns(count: number) {
  if (count === 5) return "md:grid-cols-2 lg:grid-cols-6";
  if (count >= 6) return "md:grid-cols-2 lg:grid-cols-3";
  if (count === 4) return "md:grid-cols-2 lg:grid-cols-4";
  if (count === 3) return "md:grid-cols-3";
  if (count === 2) return "md:grid-cols-2";
  return "";
}

/** Five links: three then two across the six columns from 1024, so the object stays whole; an odd last cell spans the row on tablets. */
function span(i: number, count: number) {
  return cn(count === 5 && (i < 3 ? "lg:col-span-2" : "lg:col-span-3"), (count === 5 || (count > 6 && count % 2 === 1)) && i === count - 1 && "md:col-span-2");
}

/**
 * Cross-links to sibling pages ("Keep exploring", "Other schemes"), 8 Dec 2026: tint cells in one
 * clipped radius-24 object, 2px apart, each one link: its title "Name →" at 18, one line at 16 in the
 * secondary colour, and for a scheme its pictogram bare at the top left (as on the homepage).
 */
export function CrossLinks({ lang, links }: CrossLinksProps) {
  if (links.length === 0) return null;
  return (
    <ul className={cn("site-tint-grid site-r-card", columns(links.length))}>
      {links.map((link, i) => {
        const art = link.pictogram ? pictograms[link.pictogram] : undefined;
        return (
          <li key={link.id} className={cn("flex min-w-0", span(i, links.length))}>
            <SiteLink
              lang={lang}
              path={link.path}
              className={cn("site-tint site-cell site-focus-inset group flex w-full flex-col gap-8", art && "site-scheme-cell justify-between gap-24")}
            >
              {art?.kind === "image" ? (
                <Image src={art.src} alt="" width={art.width} height={art.height} sizes="88px" quality={90} className="site-scheme-art -ml-4 -mt-4 object-contain" />
              ) : null}
              <span className="flex flex-col gap-8">
                <span className="text-highlight-medium text-primary">
                  <CardName>{link.title}</CardName>
                </span>
                {link.line ? <span className="text-content-regular text-secondary">{link.line}</span> : null}
              </span>
            </SiteLink>
          </li>
        );
      })}
    </ul>
  );
}
