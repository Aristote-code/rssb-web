import Image from "next/image";
import { CheckMark } from "@/components/site/check-mark";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CompanyLogo } from "@/components/site/sections/logo-wall";
import type { PortfolioCompany, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export type CompanyGridLabels = { position: string; since: string };

type CompanyGridProps = {
  lang: Lang;
  companies: Resolved<PortfolioCompany>[];
  /** full (default): a card per company with what it is, RSSB's part and the stamp. compact: logo plates with name and sector (a preview). */
  variant?: "full" | "compact";
  labels?: CompanyGridLabels;
  /** The cards' names: h3 under a section's H2, h4 under a sector's H3. */
  headingLevel?: 3 | 4;
  label?: string;
  className?: string;
};

/** The last cells stretch so a sector's object has no empty slot (two a row from 768, three from 1024). */
function fill(count: number, i: number) {
  const last = i === count - 1;
  return cn(
    last && count % 2 === 1 && "md:col-span-2",
    last && count % 3 === 1 && "lg:col-span-3",
    last && count % 3 === 2 && "lg:col-span-2",
    last && count % 3 === 0 && "lg:col-span-1",
  );
}

/** The logo on the tint (blended, so a white logo box disappears into it), or, when RSSB has no logo yet, the name set at the headline weight. */
function Plate({ company, size }: { company: Resolved<PortfolioCompany>; size: "md" | "lg" }) {
  return (
    <div className={cn("flex items-center justify-start py-16", size === "lg" ? "site-logo-plate-lg" : "site-logo-plate px-16")}>
      {company.logo ? (
        <Image
          src={company.logo.src}
          alt=""
          width={company.logo.width}
          height={company.logo.height}
          unoptimized={company.logo.src.endsWith(".svg")}
          className="site-logo-blend h-full w-auto max-w-full object-contain"
        />
      ) : (
        <span aria-hidden="true" className="text-site-h3 text-primary">
          {company.name}
        </span>
      )}
    </div>
  );
}

/**
 * Portfolio companies (8 Dec 2026): tint cells in one clipped radius-24 object, 2px apart (BRIEF §3:
 * cards on the portfolio page, no page per company). A logo, or the name on a plate when there is none; the name,
 * sector and what it is in one line; RSSB's stake and since when, only where public and sourced; the
 * card's stamp. Three a row from 1024, two from 768. The compact variant is the preview row of logos,
 * each on its own tint plate (radius 16).
 */
export function CompanyGrid({ lang, companies, variant = "full", labels, headingLevel = 3, label, className }: CompanyGridProps) {
  if (companies.length === 0) return null;
  const Name = headingLevel === 4 ? "h4" : "h3";
  if (variant === "compact") {
    return (
      <ul aria-label={label} className={cn("site-logo-grid", className)}>
        {companies.map((c) => (
          <li key={c.id} className="flex flex-col gap-12">
            <div className="site-tint rounded-xl">
              <Plate company={c} size="md" />
            </div>
            <div className="flex flex-col">
              <Name className="text-caption-medium text-primary">{c.name}</Name>
              <p className="text-caption-regular text-secondary">{c.sector}</p>
            </div>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul data-rise aria-label={label} className={cn("site-tint-grid site-r-card md:grid-cols-2 lg:grid-cols-3", className)}>
      {companies.map((c, i) => (
        <li key={c.id} className={cn("flex", fill(companies.length, i))}>
          <article aria-labelledby={`company-${c.id}`} className="site-tint site-cell flex w-full flex-col gap-24">
            {c.logo ? <CompanyLogo company={c} /> : null}
            <div className="flex flex-1 flex-col gap-16">
              {labels && c.position ? (
                <p className="flex flex-col gap-4">
                  <span className="site-title-lg tabular-nums text-primary">{c.position}</span>
                  <span className="text-caption-regular text-secondary">
                    {labels.position}
                    {c.since ? ` · ${labels.since} ${c.since}` : null}
                  </span>
                </p>
              ) : null}
              <div className="flex flex-col gap-4">
                <Name id={`company-${c.id}`} className="site-title-sm text-primary">
                  {c.name} <CheckMark lang={lang} check={c.check && !c.stamp} refId={c.ref} />
                </Name>
                <p className="text-caption-regular text-secondary">{c.sector}</p>
              </div>
              <p className="text-content-regular text-secondary">{c.summary}</p>
              {c.stamp ? (
                <QuietStamp lang={lang} tone="light" asAt={c.stamp.asAt} source={c.stamp.source} sourceLong={c.stamp.sourceLong} check={c.stamp.check} className="mt-auto" />
              ) : null}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
