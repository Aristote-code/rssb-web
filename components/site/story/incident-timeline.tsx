import Image from "next/image";
import type * as React from "react";
import { CheckMark } from "@/components/site/check-mark";
import type { Lang } from "@/lib/i18n";
import { lineColour } from "@/lib/story-art";

type TimelineStep = { id: string; title: string; note?: string; check?: boolean; ref?: string };

/* The photo's frame at 1440 is 392 × 490 (4:5); a wider picture covers it at the frame's height. */
const FRAME = { width: 392, height: 490 };
const coverWidth = ({ width, height }: { width: number; height: number }) => Math.round(Math.max(FRAME.width, (FRAME.height * width) / height));

/**
 * What to do, step by step, on a line down the left (Framer N07's line stood upright, 9 Dec 2026): a 2px
 * rail in a column of 760, a dot on it for each step with its number, its words and any note. As you
 * scroll the rail fills with the glowing line and each dot lights as the fill passes it (ScrollFill,
 * which the page renders once); without scripts and under reduced motion it is full and every dot lit.
 * From 1024 a photograph may stand beside it, staying in view (4:5); below 1024 it is not shown.
 */
export function IncidentTimeline({
  lang,
  steps,
  image,
  imagePosition,
  footer,
}: {
  lang: Lang;
  steps: TimelineStep[];
  image?: { src: string; alt: string; width: number; height: number };
  imagePosition?: string;
  /** Under the steps: the stamp. */
  footer?: React.ReactNode;
}) {
  if (steps.length === 0) return null;
  const last = Math.max(steps.length - 1, 1);
  return (
    <div className="site-incident" data-photo={image ? "" : undefined}>
      <div className="flex flex-col gap-32">
        <div data-scroll-fill className="site-incident-track">
          <span data-scroll-rail className="site-incident-rail" aria-hidden="true">
            <span className="site-incident-fill" />
          </span>
          <ol className="site-incident-steps">
            {steps.map((step, i) => (
              <li key={step.id} data-scroll-stop className="site-incident-step" style={{ "--dot": lineColour(i / last) } as React.CSSProperties}>
                <span data-scroll-dot className="site-incident-dot" aria-hidden="true" />
                <span className="site-incident-number text-caption-medium text-secondary" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-8">
                  <h3 className="site-title-sm text-primary">
                    {step.title}
                    {step.note ? null : (
                      <>
                        {" "}
                        <CheckMark lang={lang} check={step.check} refId={step.ref} />
                      </>
                    )}
                  </h3>
                  {step.note ? (
                    <p className="site-measure text-content-regular text-secondary">
                      {step.note} <CheckMark lang={lang} check={step.check} refId={step.ref} />
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
        {footer}
      </div>
      {image ? (
        <div className="site-incident-photo">
          <div className="site-incident-frame site-r-card bg-muted">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={`(min-width: 1248px) ${coverWidth(image)}px, 50vw`}
              className="object-cover"
              style={imagePosition ? { objectPosition: imagePosition } : undefined}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
