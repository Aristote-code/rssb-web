import { CardName } from "@/components/site/blocks/arrow";
import { ScreenWell } from "@/components/site/blocks/screen-well";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import type { ProductScreen, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export type ScreenCellData = {
  id: string;
  title: string;
  body: string;
  screen?: Resolved<ProductScreen>;
  link?: { label: string; path: string };
  check?: boolean;
  ref?: string;
  /** Instead of the body: names set large, each with what it does under it. */
  names?: { name: string; role: string }[];
};

/**
 * One cell of screen cells (Framer S21 / S22, 9 Dec 2026): a tint cell, its screen as a vignette in the
 * lit well (clipped, no fade), its title and one line at the foot; a cell without a screen is words
 * only, as tall as its words. With names, they replace the body, set large. With a page the whole cell
 * is the link.
 */
export function ScreenCell({ lang, cell, sizes, className }: { lang: Lang; cell: ScreenCellData; sizes: string; className?: string }) {
  return (
    <div className={cn("site-screen-cell site-tint", cell.screen && "site-screen-cell-media", className)}>
      {cell.screen ? <ScreenWell screen={cell.screen} sizes={sizes} phoneSizes="240px" className="site-screen-cell-well" /> : null}
      <div className="site-screen-cell-words">
        <h3 className="site-title-sm text-primary">
          {cell.link ? (
            <SiteLink lang={lang} path={cell.link.path} className="site-stretch site-focus-inset">
              <CardName>{cell.title}</CardName>
            </SiteLink>
          ) : (
            cell.title
          )}
        </h3>
        {cell.names && cell.names.length > 0 ? (
          <ul className="site-screen-cell-names">
            {cell.names.map((n) => (
              <li key={n.name} className="flex flex-col gap-4">
                <span className="site-screen-cell-name text-primary">{n.name}</span>
                <span className="text-content-regular text-secondary">{n.role}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-content-regular text-secondary">
            {cell.body} <CheckMark lang={lang} check={cell.check} refId={cell.ref} />
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * A ruled bento of screen cells (S22): tint cells in one clipped radius-24 object, 2px apart. From
 * 1024 three columns; a cell given `wide` spans two, `full` the row (a screen there is drawn at most 1200
 * wide). Phones: one column. The order is the reading order.
 */
export function ScreenCells({ lang, cells, wide = [], full = [], label }: { lang: Lang; cells: ScreenCellData[]; wide?: string[]; full?: string[]; label: string }) {
  if (cells.length === 0) return null;
  return (
    <ul aria-label={label} className="site-screen-cells site-r-card">
      {cells.map((cell) => {
        const span = full.includes(cell.id) ? "full" : wide.includes(cell.id) ? "wide" : "one";
        return (
          <li key={cell.id} className="flex" data-span={span}>
            <ScreenCell
              lang={lang}
              cell={cell}
              className="w-full"
              sizes={span === "one" ? "(min-width: 1248px) 600px, (min-width: 1024px) 50vw, 150vw" : "(min-width: 1248px) 1200px, (min-width: 1024px) 100vw, 150vw"}
            />
          </li>
        );
      })}
    </ul>
  );
}
