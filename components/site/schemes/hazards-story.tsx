import type * as React from "react";
import { QuietLink } from "@/components/site/blocks/quiet-button";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import { RatesTable } from "@/components/site/sections/rates-table";
import { SectionBand } from "@/components/site/sections/section-band";
import { CoverBento } from "@/components/site/story/cover-bento";
import { FamilyMap } from "@/components/site/story/family-map";
import { FieldCard } from "@/components/site/story/field-card";
import { IncidentTimeline } from "@/components/site/story/incident-timeline";
import { Numeral } from "@/components/site/story/numeral";
import { ScaleLine } from "@/components/site/story/scale-line";
import { ScrollFill } from "@/components/site/story/scroll-fill";
import type { Figure, HazardsStoryContent, Resolved, SchemePage, Stamp } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type HazardsStoryProps = {
  lang: Lang;
  page: Resolved<SchemePage>;
  story: Resolved<HazardsStoryContent>;
  /** The one figure kept from the numbers band (story.reserves). */
  reserves?: Resolved<Figure>;
  /** The numbers band's heading, for the reserves. */
  heading: string;
  /** The shared template's closing sections, unchanged: the laws, the answers, the other schemes. */
  closing: React.ReactNode;
};

function Stamped({ lang, stamp, onDark = false }: { lang: Lang; stamp: Resolved<Stamp>; onDark?: boolean }) {
  return (
    <QuietStamp
      lang={lang}
      asAt={stamp.asAt}
      source={stamp.source}
      sourceLong={stamp.sourceLong}
      check={stamp.check}
      tone={onDark ? "ink" : "light"}
    />
  );
}

/**
 * Occupational hazards told as a story (9 Dec 2026): the day an accident happens, and after. After the
 * hero and its notice: where the cover applies, a ruled bento with the hard hat; if it happens, the
 * steps on a line that fills as you scroll (the page's key device and signature motion); what you get,
 * the one dark band, the incapacity scale; if the worst happens, the family diagram; your employer pays
 * for it, the rate and its table; the reserves; then the shared closing sections. Every word and fact
 * comes from the content layer (content/seed/schemes.ts › occupational-hazards › story).
 */
export function HazardsStory({ lang, page, story, reserves, heading, closing }: HazardsStoryProps) {
  const { covered, incident, scale, family, employer } = story;
  const survivors = page.benefits.table && page.benefits.table.id === family.tableId ? page.benefits.table : undefined;
  const shares = survivors
    ? family.shares.flatMap((share) => {
        const row = survivors.rows.find((r) => r.id === share.rowId);
        const value = row?.cells.share;
        return value ? [{ id: share.rowId, value, text: share.text }] : [];
      })
    : [];
  const table = page.contributions.tables[0];
  return (
    <>
      <ScrollFill />

      <SectionBand id="who" heading={covered.heading} lead={covered.lead}>
        <CoverBento items={covered.items} group="covered" pictogram={covered.pictogram} label={covered.heading} />
      </SectionBand>

      <SectionBand
        id="how-to"
        heading={incident.heading}
        lead={incident.lead}
        action={incident.action ? <QuietLink lang={lang} path={incident.action.path}>{incident.action.label}</QuietLink> : undefined}
      >
        <IncidentTimeline
          lang={lang}
          steps={incident.steps}
          image={incident.image ? { src: incident.image.src, alt: incident.image.alt, width: incident.image.width, height: incident.image.height } : undefined}
          imagePosition={incident.imagePosition}
          footer={<Stamped lang={lang} stamp={incident.stamp} />}
        />
      </SectionBand>

      <SectionBand id="benefits" tone="dark" heading={scale.heading} lead={scale.lead}>
        <div className="flex flex-col gap-40">
          <ScaleLine from={scale.from} to={scale.to} stops={scale.stops} label={scale.heading} />
          <div className="site-scale-foot">
            <p className="text-site-lead site-on-dark">{scale.care}</p>
            <Stamped lang={lang} stamp={scale.stamp} onDark />
          </div>
        </div>
      </SectionBand>

      {survivors && shares.length > 0 ? (
        <SectionBand id="family" heading={family.heading} lead={family.lead}>
          <FamilyMap pictogram={family.pictogram} shares={shares} label={survivors.caption} />
          <div className="flex flex-col gap-8">
            <p className="text-content-regular text-secondary">
              {family.note.text} <CheckMark lang={lang} check={family.note.check} refId={family.note.ref} />
            </p>
            <Stamped lang={lang} stamp={survivors.stamp} />
          </div>
        </SectionBand>
      ) : null}

      <SectionBand id="contributions" heading={employer.heading} lead={employer.lead}>
        <div className="site-employer">
          <div className="flex flex-col gap-24">
            <div className="flex flex-col gap-12">
              <Numeral value={employer.value} tone="white" size={160} />
              <p className="site-measure-narrow text-site-lead text-primary">
                {employer.label.text} <CheckMark lang={lang} check={employer.label.check} refId={employer.label.ref} />
              </p>
            </div>
            <div className="flex flex-col gap-8">
              <p className="site-measure-narrow text-content-regular text-secondary">
                {employer.line.text} <CheckMark lang={lang} check={employer.line.check} refId={employer.line.ref} />
              </p>
              {employer.line.stamp ? <Stamped lang={lang} stamp={employer.line.stamp} /> : null}
            </div>
          </div>
          {/* The table without its note: the line beside it says the same. */}
          {table ? <RatesTable lang={lang} table={{ ...table, note: undefined }} /> : null}
        </div>
      </SectionBand>

      {reserves ? (
        <SectionBand id="numbers" heading={heading} layout="split">
          <FieldCard lang={lang} figure={reserves} field={{ hue: "indigo", from: "top-right" }} />
        </SectionBand>
      ) : null}

      {closing}
    </>
  );
}
