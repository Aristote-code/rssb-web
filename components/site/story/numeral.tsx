import * as React from "react";
import { cn } from "@/lib/cn";

export type NumeralSize = 40 | 48 | 72 | 96 | 128 | 160;

/* Whole class names (Tailwind keeps a components-layer class only when it finds it written out). */
const SIZE: Record<NumeralSize, string> = {
  40: "site-numeral-40",
  48: "site-numeral-48",
  72: "site-numeral-72",
  96: "site-numeral-96",
  128: "site-numeral-128",
  160: "site-numeral-160",
};

type NumeralPart = { kind: "lead" | "figure" | "word"; text: string };

/**
 * A value split for display: the runs that hold a digit are the figure; the words before the first one
 * lead it ("Rwf", "Before"), the words after follow it ("weeks", "billion"). A value with no space is
 * all figure ("*506#", "12%").
 */
export function splitNumeral(value: string): NumeralPart[] {
  const tokens = value.trim().split(/\s+/);
  const first = tokens.findIndex((t) => /\d/.test(t));
  if (first === -1) return [{ kind: "figure", text: value }];
  const parts: NumeralPart[] = [];
  if (first > 0) parts.push({ kind: "lead", text: tokens.slice(0, first).join(" ") });
  for (const token of tokens.slice(first)) {
    const kind = /\d/.test(token) ? "figure" : "word";
    const last = parts[parts.length - 1];
    if (last && last.kind === kind) last.text = `${last.text} ${token}`;
    else parts.push({ kind, text: token });
  }
  return parts;
}

type NumeralProps = {
  value: string;
  /** ink: white fading to 40% at the foot. white: navy through indigo to pale violet. */
  tone: "ink" | "white";
  /** The role's size at 1440 (smaller on phones; app/globals.css › Storytelling). */
  size: NumeralSize;
  as?: "p" | "span" | "div";
  className?: string;
  "aria-hidden"?: boolean;
};

/**
 * A gradient numeral (Storytelling, 8 Dec 2026): the figure large, 600, tracked tight, its glyphs
 * filled with the surface's gradient; the value's words solid and small beside it. The text is the
 * figure as written, so it is read as is.
 */
export function Numeral({ value, tone, size, as: Tag = "p", className, "aria-hidden": hidden }: NumeralProps) {
  const parts = splitNumeral(value);
  return (
    <Tag
      aria-hidden={hidden || undefined}
      className={cn("site-numeral", tone === "ink" ? "site-numeral-on-ink" : "site-numeral-on-white", SIZE[size], className)}
    >
      {parts.map((part, i) => (
        <React.Fragment key={i}>
          {i > 0 ? " " : null}
          <span className={part.kind === "figure" ? "site-numeral-figure" : cn("site-numeral-word", part.kind === "lead" && "site-numeral-lead")}>{part.text}</span>
        </React.Fragment>
      ))}
    </Tag>
  );
}
