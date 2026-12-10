import Image from "next/image";
import type * as React from "react";
import { Container } from "@/components/site/container";
import { Section } from "@/components/site/section";
import { SectionHeader } from "@/components/site/section-header";
import type { ImageRef, Resolved } from "@/content/types";

type PhotoSplitProps = {
  /** The section's anchor; the heading gets `${id}-heading`. */
  id: string;
  heading: string;
  lead?: string;
  image: Resolved<ImageRef>;
  imagePosition?: string;
  /** What sits under the heading at the left: rows, a stamp, the one quiet action. */
  children: React.ReactNode;
};

/**
 * The words at the left and one photograph at the right (Framer S25, 9 Dec 2026): the heading, then
 * the caller's rows; the photo 4:5 with radius 24. The same layout as the pension's "working on your
 * own" (app/globals.css › .site-own).
 */
export function PhotoSplit({ id, heading, lead, image, imagePosition, children }: PhotoSplitProps) {
  return (
    <Section id={id} aria-labelledby={`${id}-heading`}>
      <Container className="site-own">
        <div className="flex flex-col gap-40">
          <SectionHeader id={`${id}-heading`} heading={heading} lead={lead} />
          {children}
        </div>
        <div className="site-own-photo site-r-card bg-muted">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1248px) 540px, (min-width: 1024px) 45vw, 100vw"
            className="object-cover"
            style={imagePosition ? { objectPosition: imagePosition } : undefined}
          />
        </div>
      </Container>
    </Section>
  );
}
