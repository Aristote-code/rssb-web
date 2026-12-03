import { CheckMark } from "@/components/site/check-mark";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { FaqItem, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type FaqProps = { lang: Lang; items: Resolved<FaqItem>[]; /** 3 under a section's H2 (default); 4 under an H3. */ headingLevel?: 3 | 4 };

/**
 * Questions people ask, answered plainly: the design-system Accordion (flush rows, Up and Down move
 * between questions, Enter and Space open them) in the 648 reading column.
 */
export function Faq({ lang, items, headingLevel = 3 }: FaqProps) {
  if (items.length === 0) return null;
  return (
    <Accordion variant="flush" toggleAll={false} className="site-reading">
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
