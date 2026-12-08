import { CheckMark } from "@/components/site/check-mark";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { FaqItem, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type FaqProps = {
  lang: Lang;
  items: Resolved<FaqItem>[];
  /** 3 under a section's H2 (default); 4 under an H3. */
  headingLevel?: 3 | 4;
  /** Two columns of cells from 1024, at full container width (the help centre). */
  columns?: boolean;
};

/**
 * Questions people ask, answered plainly: the design-system Accordion (Up and Down move between
 * questions, Enter and Space open them) drawn as tint cells in one clipped radius-24 object with 2px
 * gaps (8 Dec 2026, site-faq in app/globals.css): the question at 18 in the primary colour, the chevron
 * on the right, the answer in the secondary colour.
 */
export function Faq({ lang, items, headingLevel = 3, columns = false }: FaqProps) {
  if (items.length === 0) return null;
  return (
    <Accordion variant="flush" toggleAll={false} className={columns ? "site-faq site-faq-cols" : "site-faq"}>
      {items.map((item) => (
        <AccordionItem key={item.id} value={item.id} headingLevel={headingLevel}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>
            <p>
              {item.answer} <CheckMark lang={lang} check={item.check} refId={item.ref} />
            </p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
