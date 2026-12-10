"use client";

import Image from "next/image";
import * as React from "react";
import type { LoopVideo as LoopVideoData, Resolved } from "@/content/types";

/**
 * A muted looping clip over its still (9 Dec 2026): the still is what renders, so without scripts,
 * under reduced motion or with Save-Data the still stays; otherwise the clip is requested only once it
 * is on screen, plays only while on screen and the tab is visible, and pauses otherwise. Decorative:
 * the still's alt text says what it shows.
 */
export function LoopVideo({ video, sizes, className }: { video: Resolved<LoopVideoData>; sizes: string; className?: string }) {
  const boxRef = React.useRef<HTMLSpanElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const inView = React.useRef(false);
  const [mounted, setMounted] = React.useState(false);

  const sync = React.useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (inView.current && !document.hidden) v.play().catch(() => {});
    else v.pause();
  }, []);

  React.useEffect(() => {
    const box = boxRef.current;
    if (!box || typeof IntersectionObserver === "undefined") return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || connection?.saveData) return;
    const io = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
      if (entry.isIntersecting) setMounted(true);
      sync();
    });
    io.observe(box);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [sync]);

  React.useEffect(() => {
    if (mounted) sync();
  }, [mounted, sync]);

  return (
    <span ref={boxRef} className={className}>
      <Image src={video.poster.src} alt={video.poster.alt} width={video.poster.width} height={video.poster.height} sizes={sizes} className="block h-full w-full object-cover object-top" />
      {mounted ? (
        <video ref={videoRef} muted loop playsInline preload="none" poster={video.poster.src} disablePictureInPicture aria-hidden="true" className="site-loop-video">
          <source src={video.webm} type="video/webm" />
          <source src={video.mp4} type="video/mp4" />
        </video>
      ) : null}
    </span>
  );
}
