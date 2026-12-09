import type * as React from "react";
import { CardName } from "@/components/site/blocks/arrow";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import { SiteLink } from "@/components/site/site-link";
import { Numeral } from "@/components/site/story/numeral";
import type { Figure, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";

type Layer = { id: string; role: string; body: string; link?: { label: string; path: string }; check?: boolean; ref?: string };

type LayerStackProps = {
  lang: Lang;
  layers: Layer[];
  result: { figure: Resolved<Figure>; text: string };
  label: string;
};

/*
 * The plates' geometry, matched in app/globals.css (.site-layers-*). From 1024 the art is 520 wide and
 * as tall as the labels (104 a label); each plate is 320 × 200, turned -45deg and laid back 60deg with
 * no perspective, so its right corner lands 184 right of and 21 above its centre; the plates sit 56
 * apart, centred. A role's word runs along the plate's front edge in the strip the plate above leaves
 * showing, at 24 (23 below 1024, where a plate is 224 × 140 and the plates 44 apart): once laid back,
 * 0.79 of its size along the line and 0.63 across it, so 15.2 (14.5) across at the least.
 */
const ART = 520;
const GAP = 48;
const SLOT = 104;
const STEP = 56;
const CORNER = { x: 184, y: -21 };

/**
 * The layer stack (9 Dec 2026, plan-B.md › Kwivuza): one visit as a stack of four plates on the dark
 * stage, one per person who adds to the patient's record (cashier, doctor, pharmacist, accountant), each
 * plate carrying its number and role on its own surface. At the right each role again with its line and
 * a hairline leader to its plate's corner; under them the result: 23 days for RSSB to pay a facility,
 * stamped. As it enters the plates drop into the stack one by one, each label and leader appearing as
 * its plate lands, then the result rises. Below 1024 the stack is centred over the list, without
 * leaders. Stacked, labelled and lit without scripts and under reduced motion.
 */
export function LayerStack({ lang, layers, result, label }: LayerStackProps) {
  const n = layers.length;
  return (
    <div data-story-reveal className="site-layers" style={{ "--layers": n } as React.CSSProperties}>
      <div className="site-layers-art" aria-hidden="true">
        <div className="site-layers-plates">
          {layers.map((layer, i) => (
            <div key={layer.id} className="site-layers-plate-wrap" style={{ "--i": i } as React.CSSProperties}>
              <div className="site-layers-plate">
                <span className="site-layers-word">
                  <span className="site-layers-num">{i + 1}</span>
                  {layer.role}
                </span>
              </div>
            </div>
          ))}
        </div>
        <svg className="site-layers-leaders" width={ART + GAP} height={SLOT * n} viewBox={`0 0 ${ART + GAP} ${SLOT * n}`} focusable="false">
          {layers.map((layer, i) => {
            const y = (SLOT * n) / 2 - ((n - 1) * STEP) / 2 + i * STEP + CORNER.y;
            const x = ART / 2 + CORNER.x;
            const to = i * SLOT + 13;
            return (
              <g key={layer.id} className="site-layers-leader" style={{ "--i": i } as React.CSSProperties}>
                <path d={`M${x} ${y} L${x + 24} ${y} L${ART + GAP - 12} ${to}`} />
                <circle cx={x} cy={y} r={3} />
              </g>
            );
          })}
        </svg>
      </div>
      <div className="site-layers-words">
        <ol aria-label={label} className="site-layers-labels">
          {layers.map((layer, i) => (
            <li key={layer.id} className="site-layers-label" style={{ "--i": i } as React.CSSProperties}>
              <span className="site-layers-label-num text-caption-regular" aria-hidden="true">
                {i + 1}
              </span>
              <div className="flex flex-col gap-4">
                <h3 className="site-title-sm site-on-dark">
                  {layer.link ? (
                    <SiteLink lang={lang} path={layer.link.path} className="site-layers-link rounded-sm focus-visible:focus-ring focus-visible:focus-ring-inverse">
                      <CardName>{layer.role}</CardName>
                    </SiteLink>
                  ) : (
                    layer.role
                  )}
                </h3>
                <p className="text-content-regular site-on-dark-soft">
                  {layer.body} <CheckMark lang={lang} check={layer.check} refId={layer.ref} />
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="site-layers-result">
          <Numeral value={result.figure.value} tone="ink" size={72} />
          <p className="site-measure-narrow text-content-regular site-on-dark-soft">{result.text}</p>
          <QuietStamp lang={lang} asAt={result.figure.asAt} source={result.figure.source} sourceLong={result.figure.sourceLong} check={result.figure.check} tone="ink" />
        </div>
      </div>
    </div>
  );
}
