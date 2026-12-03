"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type MeasuredTextProps = {
  /** The classes under test, e.g. "font-serif text-site-h1". */
  classes: string;
  sample: string;
  as?: "p" | "span";
};

/**
 * A sample of a type style with its computed size and line height, measured in the browser at the
 * current width. Used by the styleguide only.
 */
export function MeasuredText({ classes, sample, as: Tag = "p" }: MeasuredTextProps) {
  const ref = React.useRef<HTMLElement>(null);
  const [measure, setMeasure] = React.useState("");

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const s = getComputedStyle(el);
      setMeasure(`${s.fontSize} / ${s.lineHeight} · weight ${s.fontWeight} · tracking ${s.letterSpacing}`);
    };
    update();
    window.addEventListener("resize", update);
    document.fonts?.ready.then(update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <Tag ref={ref as React.Ref<HTMLParagraphElement>} className={cn(classes, "text-primary")} data-measure={classes}>
        {sample}
      </Tag>
      <p className="font-mono text-site-stamp text-muted" data-measured={classes}>
        {classes} · {measure || "measuring"}
      </p>
    </div>
  );
}
