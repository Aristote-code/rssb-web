import { SiteLink } from "@/components/site/site-link";
import { Link } from "@/components/ui/link";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export type IndexCell = {
  id: string;
  title: string;
  /** One line under the name. */
  line?: string;
  /** Where the whole cell goes, when it holds no links of its own. */
  path?: string;
  /** Up to three ruled links inside the cell (a group of three). */
  links?: { label: string; path: string }[];
  /** The group's hub link, last in the cell. */
  more?: { label: string; path: string };
};

type IndexGridProps = {
  lang: Lang;
  cells: IndexCell[];
  /** 3: columns of 400 from 1024 (one column below). 5: columns of 240 from 1024 (two from 768, one below). */
  columns?: 3 | 5;
  /** Names the list for screen readers. */
  label?: string;
  className?: string;
};

/**
 * K2 index grid, the map (FRAMER-STUDY §4): one hairline frame with the card radius around the whole
 * grid, hairlines between the cells, no icons. A cell is a name and one line, and either links as a
 * whole or holds up to three ruled links and its hub link.
 */
export function IndexGrid({ lang, cells, columns = 3, label, className }: IndexGridProps) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-default", className)}>
      <ul aria-label={label} className={cn("site-frame-grid grid", columns === 3 ? "site-index-3" : "site-index-5")}>
        {cells.map((cell) => (
          <li key={cell.id} className="flex">
            {cell.path && !cell.links?.length ? (
              <SiteLink
                lang={lang}
                path={cell.path}
                className="site-cell-link group flex w-full flex-col gap-4 p-24 transition-colors duration-site-quick ease-site hover:bg-subtle focus-visible:focus-ring"
              >
                <span className="text-content-accent text-primary transition-colors duration-site-quick ease-site group-hover:text-link">{cell.title}</span>
                {cell.line ? <span className="text-content-regular text-secondary">{cell.line}</span> : null}
              </SiteLink>
            ) : (
              <div className="flex w-full flex-col gap-24 p-24">
                <div className="flex flex-col gap-4">
                  <h3 className="text-highlight-medium text-primary">{cell.title}</h3>
                  {cell.line ? <p className="text-content-regular text-secondary">{cell.line}</p> : null}
                </div>
                {cell.links?.length ? (
                  <ul aria-label={cell.title} className="flex flex-col">
                    {cell.links.map((link) => (
                      <li key={link.path} className="flex border-t border-default">
                        <SiteLink
                          lang={lang}
                          path={link.path}
                          className="w-full rounded-sm py-12 text-content-regular text-primary underline-offset-4 transition-colors duration-site-quick ease-site hover:text-link hover:underline focus-visible:focus-ring"
                        >
                          {link.label}
                        </SiteLink>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {cell.more ? (
                  <div className="mt-auto flex">
                    <Link asChild variant="standalone" size="sm" arrow="forward">
                      <SiteLink lang={lang} path={cell.more.path}>
                        {cell.more.label}
                      </SiteLink>
                    </Link>
                  </div>
                ) : null}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
