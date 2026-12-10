import type * as React from "react";
import Image from "next/image";
import { CardName } from "@/components/site/blocks/arrow";
import { SiteLink } from "@/components/site/site-link";
import type { PortfolioCompany, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type LogoWallProps = {
  lang: Lang;
  companies: Resolved<PortfolioCompany>[];
  /** Where every cell goes (the portfolio page). Leave out on the portfolio page itself. */
  path?: string;
  label?: string;
  /** Columns from 1024: four when the count divides by four, else three. */
  columns?: number;
  className?: string;
};

/** The logo at 40 tall, blended into the tint; the name set at 20 when RSSB has no logo for it. */
export function CompanyLogo({ company }: { company: Resolved<PortfolioCompany> }) {
  return (
    <div className="site-company-logo flex items-center">
      {company.logo ? (
        <Image
          src={company.logo.src}
          alt=""
          width={company.logo.width}
          height={company.logo.height}
          unoptimized={company.logo.src.endsWith(".svg")}
          className="site-logo-blend h-40 w-auto max-w-[160px] object-contain"
        />
      ) : (
        <span aria-hidden="true" className="site-title-md text-primary">
          {company.name}
        </span>
      )}
    </div>
  );
}

/**
 * Logo wall (rollout C, 8 Dec 2026; Framer S17): tint cells in one clipped radius-24 object, 2px apart,
 * each a logo at the top and the company's name and sector at the foot. With a path every cell is the
 * link to the full portfolio ("Name →"). Two a row on phones, three from 768, four from 1024.
 */
export function LogoWall({ lang, companies, path, label, columns, className }: LogoWallProps) {
  if (companies.length === 0) return null;
  const cols = columns ?? (companies.length % 4 === 0 ? 4 : 3);
  return (
    <ul data-rise aria-label={label} className={cn("site-tint-grid site-r-card site-logo-wall", className)} style={{ "--site-columns": cols } as React.CSSProperties}>
      {companies.map((c) => {
        const inner = (
          <>
            <CompanyLogo company={c} />
            <span className="mt-auto flex flex-col gap-4">
              <span className="text-highlight-medium text-primary">{path ? <CardName>{c.name}</CardName> : c.name}</span>
              <span className="text-caption-regular text-secondary">{c.sector}</span>
            </span>
          </>
        );
        return (
          <li key={c.id} className="flex">
            {path ? (
              <SiteLink lang={lang} path={path} className="site-tint site-cell site-logo-cell site-focus-inset group flex w-full flex-col gap-24">
                {inner}
              </SiteLink>
            ) : (
              <div className="site-tint site-cell site-logo-cell flex w-full flex-col gap-24">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
