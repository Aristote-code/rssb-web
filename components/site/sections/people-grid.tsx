import Image from "next/image";
import { CheckMark } from "@/components/site/check-mark";
import { Reveal } from "@/components/site/reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Avatar } from "@/components/ui/avatar";
import type { Leader, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type PeopleGridProps = {
  lang: Lang;
  people: Resolved<Leader>[];
  /** "Biography": the disclosure's title, read with the person's name. */
  bioLabel: string;
  /** "Since". */
  sinceLabel: string;
};

/** A leader's portrait on its square tile, or their initial where no photo is matched to the name. */
export function Portrait({ person, sizes, priority }: { person: Resolved<Leader>; sizes: string; priority?: boolean }) {
  return (
    <div className="site-portrait-square relative flex items-end justify-center overflow-hidden rounded-xl bg-muted">
      {person.portrait ? (
        <Image src={person.portrait.src} alt={person.portrait.alt} fill sizes={sizes} priority={priority} className="object-contain object-bottom" />
      ) : (
        <span className="flex h-full w-full items-center justify-center">
          <Avatar size="xl" name={person.name} decorative />
        </span>
      )}
    </div>
  );
}

/**
 * Framer's team cards adapted for an institution (PATTERNS §5.6): a square portrait, the name in full
 * strength and the role quieter under it, the date they took the role in the stamp's mono, and the short
 * biography in a disclosure (the design-system Accordion: Enter and Space open it), so nothing waits on a
 * hover. Four across from 1024, two below it. Empty-safe.
 */
export function PeopleGrid({ lang, people, bioLabel, sinceLabel }: PeopleGridProps) {
  if (people.length === 0) return null;
  return (
    <Reveal as="ul" className="grid grid-cols-2 gap-x-16 gap-y-40 sm:gap-x-24 lg:grid-cols-4">
      {people.map((person) => (
        <li key={person.id} className="flex flex-col gap-16">
          <Portrait person={person} sizes="(min-width: 1024px) 282px, 50vw" />
          <div className="flex flex-col gap-4">
            <h3 className="text-highlight-medium text-primary">
              {person.name} <CheckMark lang={lang} check={person.check} refId={person.ref} />
            </h3>
            <p className="text-content-regular text-secondary">{person.role}</p>
            {person.since ? (
              <p className="font-mono text-site-stamp text-muted">
                {sinceLabel} {person.since}
              </p>
            ) : null}
          </div>
          {person.bio ? (
            <Accordion variant="flush" toggleAll={false} className="mt-auto">
              <AccordionItem value="bio" headingLevel={4}>
                <AccordionTrigger aria-label={`${bioLabel}: ${person.name}`}>{bioLabel}</AccordionTrigger>
                <AccordionContent>
                  <p>{person.bio}</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ) : null}
        </li>
      ))}
    </Reveal>
  );
}
