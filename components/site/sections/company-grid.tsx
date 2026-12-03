import Image from "next/image";
import { CheckMark } from "@/components/site/check-mark";
import { Reveal } from "@/components/site/reveal";
import { SourceStamp } from "@/components/site/source-stamp";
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

/** The logo on a white plate, or, when RSSB has no logo yet, the name set in the serif. */
function Plate({ company, size }: { company: Resolved<PortfolioCompany>; size: "md" | "lg" }) {
  return (
    <div className={cn("flex items-center justify-center bg-surface p-24", size === "lg" ? "site-logo-plate-lg border-b border-default" : "site-logo-plate rounded-xl border border-default p-16")}>
      {company.logo ? (
        <Image
          src={company.logo.src}
          alt=""
          width={company.logo.width}
          height={company.logo.height}
          unoptimized={company.logo.src.endsWith(".svg")}
          className="h-full w-auto max-w-full object-contain"
        />
      ) : (
        <span aria-hidden="true" className="text-center font-serif text-site-h3 text-primary">
          {company.name}
        </span>
      )}
    </div>
  );
}

/**
 * Portfolio companies as cards (Harvey's customer tiles, PATTERNS T9 §5; BRIEF §3: cards on the
 * portfolio page, no page per company). A logo, or the name on a plate when there is none; the name,
 * sector and what it is in one line; RSSB's stake and since when, only where public and sourced; the
 * card's stamp. Three a row from 1024, two from 768. The compact variant is the preview row of logo plates.
 */
export function CompanyGrid({ lang, companies, variant = "full", labels, headingLevel = 3, label, className }: CompanyGridProps) {
  if (companies.length === 0) return null;
  const Name = headingLevel === 4 ? "h4" : "h3";
  if (variant === "compact") {
    return (
      <Reveal as="ul" aria-label={label} className={cn("site-logo-grid", className)}>
        {companies.map((c) => (
          <li key={c.id} className="flex flex-col gap-12">
            <Plate company={c} size="md" />
            <div className="flex flex-col">
              <Name className="text-caption-medium text-primary">{c.name}</Name>
              <p className="text-caption-regular text-secondary">{c.sector}</p>
            </div>
          </li>
        ))}
      </Reveal>
    );
  }
  return (
    <Reveal as="ul" aria-label={label} className={cn("grid gap-16 md:grid-cols-2 md:gap-24 lg:grid-cols-3", className)}>
      {companies.map((c) => (
        <li key={c.id} className="flex">
          <article aria-labelledby={`company-${c.id}`} className="flex w-full flex-col overflow-hidden rounded-xl border border-default bg-surface">
            <Plate company={c} size="lg" />
            <div className="flex flex-1 flex-col gap-16 p-24">
              <div className="flex flex-col gap-4">
                <Name id={`company-${c.id}`} className="text-highlight-medium text-primary">
                  {c.name} <CheckMark lang={lang} check={c.check && !c.stamp} refId={c.ref} />
                </Name>
                <p className="text-caption-regular text-secondary">{c.sector}</p>
              </div>
              <p className="text-content-regular text-secondary">{c.summary}</p>
              {labels && (c.position || c.since) ? (
                <dl className="mt-auto grid grid-cols-2 gap-16 border-t border-default pt-16">
                  {c.position ? (
                    <div className="flex flex-col gap-4">
                      <dt className="text-caption-regular text-secondary">{labels.position}</dt>
                      <dd className="text-content-accent tabular-nums text-primary">{c.position}</dd>
                    </div>
                  ) : null}
                  {c.since ? (
                    <div className="flex flex-col gap-4">
                      <dt className="text-caption-regular text-secondary">{labels.since}</dt>
                      <dd className="text-content-accent tabular-nums text-primary">{c.since}</dd>
                    </div>
                  ) : null}
                </dl>
              ) : null}
              {c.stamp ? (
                <SourceStamp
                  lang={lang}
                  asAt={c.stamp.asAt}
                  source={c.stamp.source}
                  sourceLong={c.stamp.sourceLong}
                  check={c.stamp.check}
                  className={cn(!(labels && (c.position || c.since)) && "mt-auto")}
                />
              ) : null}
            </div>
          </article>
        </li>
      ))}
    </Reveal>
  );
}
