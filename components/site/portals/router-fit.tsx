"use client";

import * as React from "react";
import { routerPath } from "@/components/site/portals/task-router-path";

/**
 * Fits the task router's drawing to its real layout (a label that wraps makes its row taller): measures
 * each task's port and each place, then redraws every line and bus in pixels. Renders nothing; without
 * scripts the drawing keeps the geometry it was rendered with.
 */
export function RouterFit({ slot }: { slot: number }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  React.useEffect(() => {
    const root = ref.current?.closest<HTMLElement>("[data-router-wide]");
    const svg = root?.querySelector<SVGSVGElement>("[data-router-svg]");
    if (!root || !svg) return;
    const fit = () => {
      const box = svg.getBoundingClientRect();
      if (box.width === 0 || box.height === 0) return;
      const mid = (el: Element) => {
        const r = el.getBoundingClientRect();
        return r.top + r.height / 2 - box.top;
      };
      const tasks = Array.from(root.querySelectorAll("[data-port-task]")).map(mid);
      const places = new Map(Array.from(root.querySelectorAll<HTMLElement>("[data-port-place]")).map((el) => [el.dataset.place ?? "", mid(el)]));
      svg.setAttribute("viewBox", `0 0 ${box.width.toFixed(1)} ${box.height.toFixed(1)}`);
      svg.querySelector("[data-router-gradient]")?.setAttribute("x2", box.width.toFixed(1));
      svg.querySelectorAll<SVGPathElement>(".site-router-line").forEach((path) => {
        const t = Number((path.dataset.task ?? "t0").slice(1));
        const k = Number(path.dataset.slot ?? 0);
        const n = Number(path.dataset.slots ?? 1);
        const end = (places.get(path.dataset.to ?? "") ?? 0) + (k - (n - 1) / 2) * slot;
        path.setAttribute("d", routerPath(box.width, tasks[t] ?? 0, end));
      });
      svg.querySelectorAll<SVGPathElement>(".site-router-bus").forEach((path) => {
        const n = Number(path.dataset.slots ?? 1);
        const y = places.get(path.dataset.bus ?? "") ?? 0;
        const half = ((n - 1) / 2) * slot + 5;
        path.setAttribute("d", `M${box.width.toFixed(1)} ${(y - half).toFixed(1)} V${(y + half).toFixed(1)}`);
      });
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(root);
    return () => observer.disconnect();
  }, [slot]);
  return <span ref={ref} hidden />;
}
