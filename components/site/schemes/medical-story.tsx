import type * as React from "react";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { SectionHeader } from "@/components/site/section-header";
import { SectionBand } from "@/components/site/sections/section-band";
import { BillSplit } from "@/components/site/story/bill-split";
import { DotField } from "@/components/site/story/dot-field";
import { FigureChange } from "@/components/site/story/figure-change";
import { GlowPictogram } from "@/components/site/story/glow-pictogram";
import { GroupMap } from "@/components/site/story/group-map";
import { IconCells } from "@/components/site/story/icon-cells";
import { Numeral } from "@/components/site/story/numeral";
import { PhotoSplit } from "@/components/site/story/photo-split";
import { StoryMotion } from "@/components/site/story/story-motion";
import { Icon } from "@/components/ui/icon";
import type { Figure, MedicalStoryContent, Resolved, SchemePage } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { storyIcon } from "@/lib/story-art";

type MedicalStoryProps = {
  lang: Lang;
  page: Resolved<SchemePage>;
  story: Resolved<MedicalStoryContent>;
  /** The partner network now (story.network.to's figure): its value and its stamp. */
  network?: Resolved<Figure>;
  /** The template's contributions band, as it is. */
  contributions: React.ReactNode;
  /** The shared template's closing sections, unchanged: how to use it, the video, the laws, the answers, the other schemes. */
  closing: React.ReactNode;
};

/* The dot field's columns: one dot per partner facility, 48 across from 768 (about 6px dots at 1440)
   and 24 across on phones. */
const WIDE_COLUMNS = 48;
const NARROW_COLUMNS = 24;

/**
 * The medical scheme (RAMA) told as a story (9 Dec 2026): you get care, RSSB pays most of it, and it
 * works almost everywhere. After the hero and the dated change: one bill, two payers, the bill that
 * splits (S23 + UI04, the page's signature motion); who it covers, the family object standing on the
 * cells (S27); what it covers as a care map (S22); where you can use it, the one dark band, the partner network as a
 * field of dots (S59 / N06); medicines without paper (S25); what you and your employer pay; then the
 * shared closing sections. Every word and fact comes from the content layer
 * (content/seed/schemes.ts › medical › story).
 */
export function MedicalStory({ lang, page, story, network, contributions, closing }: MedicalStoryProps) {
  const { bill, who, care, medicines } = story;
  const where = story.network;
  return (
    <>
      <StoryMotion />
      <SectionBand id="bill" heading={bill.heading} lead={bill.lead}>
        <div className="site-bill-split">
          <BillSplit title={bill.title} icon={storyIcon("bill", "title")} items={bill.items} total={bill.total} payers={bill.payers} />
          <div className="site-bill-payers">
            {bill.payers.map((payer, i) => (
              <div key={payer.id} className="flex flex-col gap-8">
                <Numeral value={payer.value} tone="white" size={i === 0 ? 160 : 96} />
                <p className="text-site-lead text-secondary">{payer.label}</p>
              </div>
            ))}
            <div className="flex flex-col gap-8">
              <p className="text-content-regular text-secondary">{bill.note}</p>
              <QuietStamp
                lang={lang}
                asAt={bill.stamp.asAt}
                source={bill.stamp.source}
                sourceLong={bill.stamp.sourceLong}
                check={bill.stamp.check}
                tone="light"
              />
            </div>
          </div>
        </div>
      </SectionBand>

      {/* The family object in the heading row, at the right, standing on the cells' top edge. */}
      <Section id="who" aria-labelledby="who-heading">
        <Container className="site-who">
          <div className="site-who-head">
            <SectionHeader id="who-heading" heading={who.heading} lead={who.lead} />
            <GlowPictogram name={who.pictogram} sizes="180px" surface="white" className="site-who-art" />
          </div>
          <IconCells lang={lang} group="medical-who" items={page.audience.items} className="lg:grid-cols-4" />
        </Container>
      </Section>

      <SectionBand id="covers" heading={care.heading} lead={care.lead}>
        <GroupMap groups={care.groups} group="care" label={care.heading} />
      </SectionBand>

      <SectionBand id="where" tone="dark" heading={where.heading} lead={where.lead}>
        <div className="site-network">
          <div className="flex flex-col gap-32">
            <p className="site-title-lg site-on-dark-soft">{where.label}</p>
            <FigureChange
              from={{ value: where.from.value, caption: where.from.year }}
              to={{
                value: network?.value ?? String(where.to.count),
                caption: where.to.year,
              }}
              tone="ink"
              size={128}
              layout="stack"
            />
            <ul className="flex flex-col gap-8">
              {where.kinds.map((kind) => (
                <li key={kind} className="text-site-lead site-on-dark-soft">
                  {kind}
                </li>
              ))}
            </ul>
            {network ? <QuietStamp lang={lang} asAt={network.asAt} source={network.source} sourceLong={network.sourceLong} check={network.check} tone="ink" /> : null}
          </div>
          <DotField
            id="network"
            total={where.to.count}
            lit={where.from.count}
            label={where.fieldLabel}
            wide={{
              cols: WIDE_COLUMNS,
              rows: Math.ceil(where.to.count / WIDE_COLUMNS),
            }}
            narrow={{
              cols: NARROW_COLUMNS,
              rows: Math.ceil(where.to.count / NARROW_COLUMNS),
            }}
          />
        </div>
      </SectionBand>

      <PhotoSplit id="medicines" heading={medicines.heading} lead={medicines.lead} image={medicines.image} imagePosition={medicines.imagePosition}>
        <div className="flex flex-col gap-24">
          <ul className="site-own-rows">
            {medicines.items.map((item) => {
              const icon = storyIcon("medicines", item.id);
              return (
                <li key={item.id} className="site-own-row">
                  {icon ? <Icon name={icon} variant="linear" size={20} className="site-cell-icon mt-2" /> : <span />}
                  <p className="text-content-regular text-primary">
                    {item.text} <CheckMark lang={lang} check={item.check} refId={item.ref} />
                  </p>
                </li>
              );
            })}
          </ul>
          <QuietStamp
            lang={lang}
            asAt={medicines.stamp.asAt}
            source={medicines.stamp.source}
            sourceLong={medicines.stamp.sourceLong}
            check={medicines.stamp.check}
            tone="light"
          />
        </div>
        {medicines.action ? (
          <div className="flex">
            <QuietLink lang={lang} path={medicines.action.path}>
              {medicines.action.label}
            </QuietLink>
          </div>
        ) : null}
      </PhotoSplit>

      {contributions}

      {closing}
    </>
  );
}
