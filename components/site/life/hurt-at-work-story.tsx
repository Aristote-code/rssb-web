import { CardName } from "@/components/site/blocks/arrow";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import { LifeCells } from "@/components/site/life/life-cells";
import { SectionBand } from "@/components/site/sections/section-band";
import { Fork } from "@/components/site/story/fork";
import { Numeral } from "@/components/site/story/numeral";
import type { HurtAtWorkStory, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

/**
 * Hurt at work, told as its own story (plan-A.md › Hurt at work): who declares it (the key device),
 * then your care and your income, then two things people miss.
 */
export function HurtAtWorkStoryView({ lang, story }: { lang: Lang; story: Resolved<HurtAtWorkStory> }) {
  const { fork, care, goodToKnow } = story;
  const { treatment, income } = care;
  return (
    <>
      <SectionBand
        id="who-declares"
        heading={fork.heading}
        lead={fork.lead}
        action={
          <QuietLink lang={lang} path={fork.action.path}>
            {fork.action.label}
          </QuietLink>
        }
      >
        <Fork lang={lang} id="hurt-at-work" question={fork.question} yes={fork.yes} no={fork.no} note={fork.note} />
      </SectionBand>
      <SectionBand
        id="care-and-income"
        heading={care.heading}
        lead={care.lead}
        action={
          <QuietLink lang={lang} path={care.action.path}>
            {care.action.label}
          </QuietLink>
        }
      >
        <ul aria-label={care.heading} className="site-care">
          <li className="flex">
            <div className="site-tint site-cell site-r-card site-care-cell flex w-full flex-col justify-end gap-8">
              <p className="site-title-sm text-primary">
                {treatment.link ? <CardName>{treatment.title}</CardName> : treatment.title} <CheckMark lang={lang} check={treatment.check} refId={treatment.ref} />
              </p>
              <p className="site-measure text-site-lead text-secondary">{treatment.body}</p>
            </div>
          </li>
          <li className="flex">
            <div className="site-ink site-ink-plain site-r-card flex w-full flex-col justify-end gap-12 p-24 site-care-cell lg:p-32">
              <Numeral value={income.value} tone="ink" size={72} as="span" className="block" />
              <p className="site-measure text-site-lead site-on-dark-soft">{income.label}</p>
              <QuietStamp lang={lang} asAt={income.stamp.asAt} source={income.stamp.source} sourceLong={income.stamp.sourceLong} check={income.stamp.check} tone="ink" />
            </div>
          </li>
        </ul>
      </SectionBand>
      <SectionBand id="good-to-know" heading={goodToKnow.heading} lead={goodToKnow.lead}>
        <LifeCells lang={lang} items={goodToKnow.items} label={goodToKnow.heading} />
      </SectionBand>
    </>
  );
}
