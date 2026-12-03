import Image from "next/image";
import { CheckMark } from "@/components/site/check-mark";
import { Reveal } from "@/components/site/reveal";
import { Diagram } from "@/components/site/sections/diagram";
import type { FeatureRow, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type FeatureRowsProps = { lang: Lang; rows: Resolved<FeatureRow>[] };

/**
 * Harvey Vault's feature rows: a full-width rule, the H3 on the left and its paragraph from the
 * midpoint; then a visual (a photo or a token-built diagram) on one side and ruled sub-points on the
 * other, the visual changing sides row by row. A row without a visual keeps its points under the
 * paragraph.
 */
export function FeatureRows({ lang, rows }: FeatureRowsProps) {
  if (rows.length === 0) return null;
  let visualIndex = 0;
  return (
    <ul className="flex flex-col gap-64">
      {rows.map((row) => {
        const hasVisual = Boolean(row.image || row.diagram);
        const flip = hasVisual && visualIndex++ % 2 === 1;
        const points =
          row.points.length > 0 ? (
            <ul className="flex flex-col">
              {row.points.map((point) => (
                <li key={point.title} className="flex flex-col gap-4 border-t border-default py-16">
                  <p className="text-content-accent text-primary">
                    {point.title} <CheckMark lang={lang} check={point.check} refId={point.ref} />
                  </p>
                  <p className="text-content-regular text-secondary">{point.body}</p>
                </li>
              ))}
            </ul>
          ) : null;
        return (
          <li key={row.id}>
            <Reveal className="flex flex-col gap-32 border-t border-strong pt-32 lg:gap-40">
              <div className="flex flex-col gap-16 lg:flex-row lg:gap-24">
                <h3 className="font-serif text-site-h3 text-primary lg:w-1/2 lg:pr-48">
                  {row.title} <CheckMark lang={lang} check={row.check} refId={row.ref} />
                </h3>
                <div className="flex flex-col gap-24 lg:w-1/2">
                  <p className="text-site-lead text-secondary">{row.body}</p>
                  {!hasVisual ? points : null}
                </div>
              </div>
              {hasVisual ? (
                <div className={cn("flex flex-col gap-32 lg:items-start lg:gap-24", flip ? "lg:flex-row-reverse" : "lg:flex-row")}>
                  <div className={cn("lg:w-1/2", flip ? "lg:pl-48" : "lg:pr-48")}>
                    {row.image ? (
                      <div className="site-media-row relative overflow-hidden rounded-xl">
                        <Image src={row.image.src} alt={row.image.alt} fill sizes="(min-width: 1024px) 540px, 100vw" className="object-cover" />
                      </div>
                    ) : row.diagram ? (
                      <Diagram lang={lang} diagram={row.diagram} />
                    ) : null}
                    {row.image?.credit ? <p className="pt-8 font-mono text-site-stamp text-muted">{row.image.credit}</p> : null}
                  </div>
                  <div className="lg:w-1/2">{points}</div>
                </div>
              ) : null}
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
