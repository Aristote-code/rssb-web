import Image from "next/image";
import { CheckMark } from "@/components/site/check-mark";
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
    <div className="site-ink site-portrait-card site-r-card relative flex items-end justify-center overflow-hidden">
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
 * Framer's team cards adapted for an institution (PATTERNS §5.6): a square portrait on the tint (radius 24), the name in full
 * strength and the role quieter under it, the date they took the role in the stamp's mono, and the short
 * biography in a disclosure (the design-system Accordion: Enter and Space open it), so nothing waits on a
 * hover. Four across from 1024, two below it. Empty-safe.
 */
export function PeopleGrid({ lang, people, bioLabel, sinceLabel }: PeopleGridProps) {
  if (people.length === 0) return null;
  return (
    <ul data-rise className="grid grid-cols-2 gap-x-8 gap-y-40 lg:grid-cols-4">
      {people.map((person) => (
        <li key={person.id} className="flex flex-col gap-16">
          <Portrait person={person} sizes="(min-width: 1024px) 282px, 50vw" />
          <div className="flex flex-col gap-4">
            <h3 className="site-title-sm text-primary">
              {person.name} <CheckMark lang={lang} check={person.check} refId={person.ref} />
            </h3>
            <p className="text-content-regular text-secondary">{person.role}</p>
            {person.since ? (
              <p className="text-caption-regular text-secondary">
                {sinceLabel} {person.since}
              </p>
            ) : null}
          </div>
          {person.bio ? (
            <details className="site-bio group/bio">
              <summary className="site-arrow-link cursor-pointer list-none gap-4 text-content-accent focus-visible:focus-ring" aria-label={`${bioLabel}: ${person.name}`}>
                {bioLabel}
                <span aria-hidden="true" className="inline-block transition-transform duration-site-quick group-open/bio:rotate-90">
                  →
                </span>
              </summary>
              <p className="pt-8 text-content-regular text-secondary">{person.bio}</p>
            </details>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
