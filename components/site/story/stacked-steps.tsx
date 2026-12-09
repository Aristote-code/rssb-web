import type * as React from "react";
import { Numeral } from "@/components/site/story/numeral";

export type StackedStep = {
  id: string;
  /** The step's figure, at the bar's end ("Rwf 4,000"). */
  value: string;
  /** Its name ("Category I") and the line under it ("Under Rwf 30,000"). */
  label: string;
  caption: string;
  /** Read after the figure, for those who cannot see the bar ("You Rwf 3,000, the government Rwf 1,000"). */
  detail?: string;
  /** The bar's two parts, in the same unit: the main part (the indigo gradient) and the pale part after it. */
  main: number;
  pale: number;
};

type StackedStepsProps = {
  steps: StackedStep[];
  /** The legend's two keys: the main part, the pale part. */
  keys: { main: string; pale: string };
  /** What the figures are ("Premium a person a year"), over the chart. */
  valueLabel?: string;
  /** Names the list for screen readers. */
  label: string;
  /** The chart's stamp, at its foot. */
  stamp?: React.ReactNode;
};

/**
 * Steps rising like stairs (Framer S37 plan columns × N07 survey bars, 9 Dec 2026): one tint card,
 * a column per step from 640, each bar as tall as its value (the tallest 360 at 1440) standing on one
 * shared hairline, the main part in the indigo gradient under a pale-violet part, the figure over the
 * bar and the step's name and caption under the line; a two-key legend over the chart. Below 640 the
 * steps turn on their side, a row each: the name and caption, then the bar as long as its value with
 * the figure at its end, so the comparison fits a phone. The bars grow once as they enter, in order,
 * 60ms apart (600ms).
 */
export function StackedSteps({ steps, keys, valueLabel, label, stamp }: StackedStepsProps) {
  const top = Math.max(...steps.map((s) => s.main + s.pale), 1);
  return (
    <div className="site-stairs-card site-tint site-r-card">
      <div className="site-stairs-head">
        <ul className="site-stairs-keys" aria-hidden="true">
          <li>
            <span className="site-stairs-swatch" data-part="main" />
            <span className="text-caption-regular text-secondary">{keys.main}</span>
          </li>
          <li>
            <span className="site-stairs-swatch" data-part="pale" />
            <span className="text-caption-regular text-secondary">{keys.pale}</span>
          </li>
        </ul>
        {valueLabel ? <p className="text-caption-regular text-secondary">{valueLabel}</p> : null}
      </div>
      <ol data-story-reveal className="site-stairs" aria-label={label}>
        {steps.map((step, i) => (
          <li key={step.id} className="site-stair" style={{ "--i": i, "--v": (step.main + step.pale) / top } as React.CSSProperties}>
            <div className="site-stair-plot">
              <span className="site-stair-bar" aria-hidden="true">
                {step.main > 0 ? <span className="site-stair-part" data-part="main" style={{ flexGrow: step.main }} /> : null}
                {step.pale > 0 ? <span className="site-stair-part" data-part="pale" style={{ flexGrow: step.pale }} /> : null}
              </span>
              <Numeral as="span" value={step.value} tone="white" size={40} className="site-stair-value" />
              {step.detail ? <span className="sr-only">{step.detail}</span> : null}
            </div>
            <div className="site-stair-name">
              <span className="site-title-sm text-primary">{step.label}</span>
              <span className="text-caption-regular text-secondary">{step.caption}</span>
            </div>
          </li>
        ))}
      </ol>
      {stamp ? <div className="site-stairs-foot">{stamp}</div> : null}
    </div>
  );
}
