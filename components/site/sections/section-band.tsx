import * as React from "react";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { SectionHeader } from "@/components/site/section-header";

export type Tone = "light" | "subtle" | "band" | "dark";

type SectionBandProps = {
  /** The section's anchor ("who", "how-to"); the heading gets `${id}-heading`. */
  id: string;
  tone?: Tone;
  heading: string;
  lead?: string;
  /** The section's one quiet action (QuietLink), at the right end of the heading row. */
  action?: React.ReactNode;
  /** stack: the header over the content. split: the header in the left column, the content from the midpoint (FAQ, short tables). */
  layout?: "stack" | "split";
  className?: string;
  children: React.ReactNode;
};

/**
 * A page band with the one section head (H2 left, one lead line, one quiet action right) and its
 * content 40 below; or, split, the head beside the content, staying in view from 1024.
 */
export function SectionBand({ id, tone = "light", heading, lead, action, layout = "stack", className, children }: SectionBandProps) {
  const headingId = `${id}-heading`;
  const onDark = tone === "dark";
  if (layout === "split") {
    return (
      <Section id={id} tone={tone} aria-labelledby={headingId} className={className}>
        <Container className="flex flex-col gap-40 lg:flex-row lg:gap-24">
          <div className="site-sticky-head flex flex-col gap-24 lg:w-5/12 lg:pr-48">
            <SectionHeader id={headingId} heading={heading} lead={lead} onDark={onDark} />
            {action ? <div className="flex">{action}</div> : null}
          </div>
          <div className="flex min-w-0 flex-col gap-24 lg:w-7/12">{children}</div>
        </Container>
      </Section>
    );
  }
  return (
    <Section id={id} tone={tone} aria-labelledby={headingId} className={className}>
      <Container className="flex flex-col gap-40">
        <SectionHeader id={headingId} heading={heading} lead={lead} action={action} onDark={onDark} />
        {children}
      </Container>
    </Section>
  );
}
