import { QuietLink } from "@/components/site/blocks/quiet-button";
import { LayerStack } from "@/components/site/portals/layer-stack";
import { SectionBand } from "@/components/site/sections/section-band";
import { CompactList } from "@/components/site/story/compact-list";
import { NumberedSteps } from "@/components/site/story/numbered-steps";
import { OutcomeCells } from "@/components/site/story/outcome-cells";
import type { Figure, KwivuzaPortalStory, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type KwivuzaStoryProps = {
  lang: Lang;
  story: Resolved<KwivuzaPortalStory>;
  /** F-19, the result under the stack. */
  result?: Resolved<Figure>;
};

/**
 * Kwivuza told as a story (9 Dec 2026, plan-B.md): at a facility everyone who sees the patient adds to
 * one record, no paper travels, and RSSB pays in weeks. After the hero (the real sign-in page): how far
 * it reaches, three outcome cells (S14); the layer stack on the page's one dark band, the cashier, the
 * doctor, the pharmacist and the accountant as four plates of one visit, with the 23 days under them
 * (the key device); what else is in it, a compact list (S26); how to become a partner (S70). The route
 * closes with the questions and the other portals.
 */
export function KwivuzaStory({ lang, story, result }: KwivuzaStoryProps) {
  const { outcomes, stack, also, partner } = story;
  return (
    <>
      <SectionBand id="reach" heading={outcomes.heading} lead={outcomes.lead}>
        <OutcomeCells lang={lang} cells={outcomes.items} label={outcomes.heading} />
      </SectionBand>

      <SectionBand id="one-visit" tone="dark" heading={stack.heading} lead={stack.lead}>
        {result ? <LayerStack lang={lang} layers={stack.layers} result={{ figure: result, text: stack.result.text }} label={stack.heading} /> : null}
      </SectionBand>

      <SectionBand id="also" heading={also.heading} lead={also.lead}>
        <CompactList items={also.items} label={also.heading} />
      </SectionBand>

      <SectionBand
        id="partner"
        heading={partner.heading}
        lead={partner.lead}
        layout="split"
        action={
          <QuietLink lang={lang} path={partner.action.path}>
            {partner.action.label}
          </QuietLink>
        }
      >
        <NumberedSteps lang={lang} steps={partner.steps} label={partner.heading} />
      </SectionBand>
    </>
  );
}
