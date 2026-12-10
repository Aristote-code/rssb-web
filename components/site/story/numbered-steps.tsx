import { CardName } from "@/components/site/blocks/arrow";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import type { Resolved, Step } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/**
 * Numbered steps beside the heading (Framer S70, 9 Dec 2026): one tint card, radius 24, the steps as
 * plain rows inside it with a hairline between them; each row the number written into its title
 * ("1. …") at 18, and a sentence at 18 in the secondary colour. A step with a page is the whole row as
 * the link, its link's words last with the arrow. Sits in a split SectionBand, the heading at the left.
 */
export function NumberedSteps({ lang, steps, label }: { lang: Lang; steps: Resolved<Step>[]; label: string }) {
  if (steps.length === 0) return null;
  return (
    <ol aria-label={label} className="site-steps site-tint site-r-card">
      {steps.map((step, i) => {
        const body = (
          <>
            <span className="site-title-sm text-primary">
              <span aria-hidden="true">{i + 1}. </span>
              {step.title} <CheckMark lang={lang} check={step.check} refId={step.ref} />
            </span>
            <span className="site-measure text-site-lead text-secondary">{step.body}</span>
            {step.link ? (
              <span className="text-content-regular text-primary">
                <CardName>{step.link.label}</CardName>
              </span>
            ) : null}
          </>
        );
        return (
          <li key={step.id} className="site-steps-row">
            {step.link ? (
              <SiteLink lang={lang} path={step.link.path} className="site-steps-item site-steps-link site-focus-inset group">
                {body}
              </SiteLink>
            ) : (
              <div className="site-steps-item">{body}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
