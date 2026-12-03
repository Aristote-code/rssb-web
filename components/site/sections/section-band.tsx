import * as React from "react";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { SectionHeader } from "@/components/site/section-header";
import { cn } from "@/lib/cn";

export type Tone = "light" | "subtle" | "dark";

type SectionBandProps = {
  /** The section's anchor ("who", "how-to"); the heading gets `${id}-heading`. */
  id: string;
  tone?: Tone;
  heading: string;
  lead?: string;
  /** One quiet action, bottom-aligned to the heading on the right. */
  action?: React.ReactNode;
  /** stack: the header over the content. split: the header in the left column, the content from the midpoint (Harvey). */
  layout?: "stack" | "split";
  className?: string;
  children: React.ReactNode;
};

/**
 * A page band with the one section-header shape (H2 left, at most one action right) and its content
 * 40 below; or, split, the header beside the content. Every T3 section block sits in one.
 */
export function SectionBand({ id, tone = "light", heading, lead, action, layout = "stack", className, children }: SectionBandProps) {
  const headingId = `${id}-heading`;
  if (layout === "split") {
    return (
      <Section id={id} tone={tone} aria-labelledby={headingId} className={className}>
        <Container className="flex flex-col gap-40 lg:flex-row lg:gap-24">
          <div className="site-sticky-head flex flex-col gap-16 lg:w-1/2 lg:pr-48">
            <h2 id={headingId} className="font-serif text-site-h2 text-primary">
              {heading}
            </h2>
            {lead ? <p className="text-site-lead text-secondary">{lead}</p> : null}
            {action ? <div className="flex pt-8">{action}</div> : null}
          </div>
          <div className={cn("min-w-0 lg:w-1/2")}>{children}</div>
        </Container>
      </Section>
    );
  }
  return (
    <Section id={id} tone={tone} aria-labelledby={headingId} className={className}>
      <Container className="flex flex-col gap-40">
        <SectionHeader id={headingId} heading={heading} lead={lead} action={action} />
        {children}
      </Container>
    </Section>
  );
}
