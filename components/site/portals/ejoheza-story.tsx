import { QuietLink } from "@/components/site/blocks/quiet-button";
import { AnnotatedPhone } from "@/components/site/portals/annotated-phone";
import { SectionBand } from "@/components/site/sections/section-band";
import { StoryFeature } from "@/components/site/sections/story-feature";
import { InlineCard } from "@/components/site/story/inline-card";
import { SpecRows } from "@/components/site/story/spec-rows";
import type { EjohezaPortalStory, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type EjohezaStoryProps = {
  lang: Lang;
  story: Resolved<EjohezaPortalStory>;
  playLabel: string;
};

/**
 * The EjoHeza portal told as a story (9 Dec 2026, plan-B.md): open your account with your phone number,
 * save whatever you can from the phone in your hand, then follow your balance and claim from the same
 * place. After the hero (the real public site, wide): the annotated phone, the saving screen with its
 * three parts named (the key device); your account as plain rows, with *506# for any phone in one card
 * under them (S76, S46); the series' first film (S13). The route closes with the questions and the
 * other portals. No scheme figures: they belong to the EjoHeza scheme page.
 */
export function EjohezaStory({ lang, story, playLabel }: EjohezaStoryProps) {
  const { phone, account, offline, watch } = story;
  return (
    <>
      <SectionBand
        id="save"
        heading={phone.heading}
        lead={phone.lead}
        action={
          <QuietLink lang={lang} path={phone.action.path}>
            {phone.action.label}
          </QuietLink>
        }
      >
        <AnnotatedPhone video={phone.video} notes={phone.notes} label={phone.heading} />
      </SectionBand>

      <SectionBand id="account" heading={account.heading} lead={account.lead} layout="split">
        <div className="site-account">
          <SpecRows lang={lang} rows={account.rows} label={account.heading} />
          <InlineCard lang={lang} id={offline.id} keyText={offline.key} rest={offline.rest} action={offline.action} />
        </div>
      </SectionBand>

      <SectionBand id="watch" heading={watch.heading} lead={watch.lead}>
        <StoryFeature
          lang={lang}
          playLabel={playLabel}
          story={{
            id: `film-${watch.feature.id}`,
            topic: watch.topic,
            title: watch.feature.about,
            date: watch.feature.date,
            source: watch.source,
            check: false,
            videoId: watch.feature.id,
            videoTitle: watch.feature.title,
            poster: watch.feature.poster,
          }}
        />
      </SectionBand>
    </>
  );
}
