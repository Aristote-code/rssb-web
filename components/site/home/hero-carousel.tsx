"use client";

import * as React from "react";
import { getImageProps } from "next/image";
import { SiteLink } from "@/components/site/site-link";
import { Icon } from "@/components/ui/icon";
import type { HeroTile, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/** A tile as the carousel draws it: number tiles carry their figure's value from figures.ts. */
export type CarouselTile = Resolved<HeroTile> & { figureValue?: string };

/** Drift speed in px/s (Framer's design gallery, measured at 29.7: docs/HERO.md › Measured). */
const SPEED = 30;
/** Time constant of the ease to a stop and back (about 300ms to settle). */
const EASE_TAU = 100;

/** The width each tile is drawn at, for next/image's `sizes` (globals.css .site-carousel). */
const SIZES = { wide: "720px", medium: "600px", phone: "248px" } as const;
const PHONE_SIZES = { wide: "448px", medium: "376px", phone: "156px" } as const;

/** A 1×1 transparent GIF: what an eager poster loads at the breakpoint where it is hidden. */
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

type Prefs = { mounted: boolean; desktop: boolean; reduced: boolean; saveData: boolean };

/** The viewer's settings, read after mount (the server renders the still, no-motion state). */
function usePrefs(): Prefs {
  const [prefs, setPrefs] = React.useState<Prefs>({ mounted: false, desktop: false, reduced: true, saveData: false });
  React.useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const read = () => setPrefs({ mounted: true, desktop: desktop.matches, reduced: reduced.matches, saveData: Boolean(connection?.saveData) });
    read();
    desktop.addEventListener("change", read);
    reduced.addEventListener("change", read);
    return () => {
      desktop.removeEventListener("change", read);
      reduced.removeEventListener("change", read);
    };
  }, []);
  return prefs;
}

/** Splits "88.3%" into 88.3, one decimal and "%" for the count-up. */
function parseFigure(value: string) {
  const m = /^([^\d]*)([\d,]+(?:\.(\d+))?)(.*)$/.exec(value);
  if (!m) return null;
  return { prefix: m[1], number: Number(m[2].replace(/,/g, "")), decimals: m[3]?.length ?? 0, suffix: m[4] };
}

/** A still or poster. Eager ones skip the network at the other breakpoint (a blank source). */
function TileImage({
  src,
  width,
  height,
  sizes,
  eager,
  hideBelow768,
  zoom,
}: {
  src: string;
  width: number;
  height: number;
  sizes: string;
  eager: boolean;
  /** true: the tile belongs to the two desktop rows; false: to the phone row. */
  hideBelow768: boolean;
  zoom: boolean;
}) {
  const className = cn("site-tile-media", zoom && "site-tile-zoom");
  // next/image's optimised sources through getImageProps: the same still appears in a row, its
  // copy and the phone row, which <Image>'s dev LCP check would misreport as a lazy LCP image.
  const { props } = getImageProps({ src, alt: "", width, height, sizes });
  if (!eager) {
    // eslint-disable-next-line @next/next/no-img-element -- optimised props from getImageProps
    return <img {...props} alt="" loading="lazy" decoding="async" className={className} />;
  }
  return (
    <picture>
      <source media={hideBelow768 ? "(max-width: 767px)" : "(min-width: 768px)"} srcSet={BLANK} />
      {/* eslint-disable-next-line @next/next/no-img-element -- art-directed <picture> from getImageProps */}
      <img {...props} alt="" loading="eager" fetchPriority="high" className={className} />
    </picture>
  );
}

/**
 * A looping clip: nothing is requested until the tile is on screen; it plays only while on screen
 * and the tab is visible, and pauses otherwise. Not used with reduced motion, Save-Data or below 768.
 */
function TileVideo({ video }: { video: NonNullable<CarouselTile["video"]> }) {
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
    if (!box) return;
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
    <span ref={boxRef} className="site-tile-media">
      {mounted ? (
        <video ref={videoRef} muted loop playsInline preload="none" poster={video.poster} disablePictureInPicture className="site-tile-media">
          <source src={video.webm} type="video/webm" />
          <source src={video.mp4} type="video/mp4" />
        </video>
      ) : null}
    </span>
  );
}

/** The figure, counted up once when it first comes into view (the final value without motion). */
function CountUp({ value, animate }: { value: string; animate: boolean }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [text, setText] = React.useState(value);

  React.useEffect(() => {
    const el = ref.current;
    const parts = parseFigure(value);
    if (!el || !animate || !parts) return;
    const format = (n: number) =>
      parts.prefix + n.toLocaleString("en-US", { minimumFractionDigits: parts.decimals, maximumFractionDigits: parts.decimals }) + parts.suffix;
    // Already on screen when the page wakes up: keep the final value (no flash back to 0).
    const r = el.getBoundingClientRect();
    if (r.right > 0 && r.left < window.innerWidth && r.bottom > 0 && r.top < window.innerHeight) return;
    setText(format(0));
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const duration = 1400;
      const step = (t: number) => {
        const p = Math.min(1, (t - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setText(p < 1 ? format(parts.number * eased) : value);
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      setText(value);
    };
  }, [value, animate]);

  return (
    <span ref={ref} aria-hidden="true" className="font-serif text-site-figure-xl text-primary">
      {text}
    </span>
  );
}

/** One tile: one link, one caption, a visible focus ring. */
function Tile({
  tile,
  lang,
  phone,
  eager,
  prefs,
}: {
  tile: CarouselTile;
  lang: Lang;
  phone: boolean;
  eager: boolean;
  prefs: Prefs;
}) {
  const sizes = (phone ? PHONE_SIZES : SIZES)[tile.shape];
  const small = tile.shape === "phone" || phone;
  const motion = prefs.mounted && !prefs.reduced;
  const canPlay = motion && !phone && prefs.desktop && !prefs.saveData;
  // A number tile is named by its own text (the final figure for screen readers, then the label),
  // so the name never differs from what is on screen while the figure counts up.
  const name = tile.kind === "number" ? undefined : `${tile.caption}. ${tile.alt ?? ""}`.trim();

  const caption = (
    <span className={cn("flex items-center gap-8 text-primary", small ? "text-caption-medium" : "text-content-accent")}>
      <span>{tile.caption}</span>
      <Icon name="arrow-right" size={small ? 16 : 20} className="site-tile-arrow shrink-0" />
    </span>
  );

  return (
    <SiteLink lang={lang} path={tile.path} aria-label={name} data-kind={tile.kind} data-shape={tile.shape} className="site-tile">
      {tile.kind === "number" ? (
        <span className="absolute inset-0 flex flex-col justify-end gap-12 p-24">
          {tile.figureValue ? (
            <>
              <span className="sr-only">{tile.figureValue}</span>
              <CountUp value={tile.figureValue} animate={motion} />
            </>
          ) : null}
          {caption}
        </span>
      ) : (
        <>
          {tile.image ? (
            <TileImage src={tile.image.src} width={tile.image.width} height={tile.image.height} sizes={sizes} eager={eager} hideBelow768={!phone} zoom />
          ) : null}
          {tile.video ? (
            <>
              <TileImage src={tile.video.poster} width={tile.video.width} height={tile.video.height} sizes={sizes} eager={eager} hideBelow768={!phone} zoom={false} />
              {canPlay ? <TileVideo video={tile.video} /> : null}
            </>
          ) : null}
          <span className="site-tile-caption">{caption}</span>
        </>
      )}
    </SiteLink>
  );
}

/**
 * One drifting row: the list, then a copy (aria-hidden and inert, so every tile is reached once)
 * that makes the loop seamless. Moved by transform only, time-based, at SPEED. It eases to a stop
 * while the pointer is over it or focus is inside it, and stops when the tab is hidden or the
 * carousel is off screen. A tile that takes focus off screen is brought into view.
 */
function DriftRow({
  tiles,
  dir,
  label,
  lang,
  eagerIds,
  prefs,
}: {
  tiles: CarouselTile[];
  dir: "left" | "right";
  label: string;
  lang: Lang;
  eagerIds: number[];
  prefs: Prefs;
}) {
  const rowRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const listRef = React.useRef<HTMLUListElement>(null);
  const drift = prefs.mounted && prefs.desktop && !prefs.reduced;

  React.useEffect(() => {
    const row = rowRef.current;
    const track = trackRef.current;
    const list = listRef.current;
    if (!row || !track || !list) return;
    if (!drift) {
      track.style.transform = "";
      return;
    }

    let width = list.offsetWidth;
    let offset = 0;
    let speed = 1;
    let target = 1;
    let hover = false;
    let focus = false;
    let visible = true;
    let last: number | null = null;
    let raf = 0;
    let running = false;

    // The offset wraps every list-width (the copy makes the seam invisible), except while focus is
    // inside: then the real, focused tile must stay the one on screen, so the row is not wrapped.
    const apply = () => {
      if (!focus) offset = ((offset % width) + width) % width;
      const x = dir === "left" ? -offset : offset - width;
      track.style.transform = `translate3d(${x}px, 0, 0)`;
    };
    const tick = (t: number) => {
      if (last !== null) {
        const dt = Math.min(t - last, 100);
        speed += (target - speed) * (1 - Math.exp(-dt / EASE_TAU));
        if (Math.abs(target - speed) < 0.001) speed = target;
        offset += (SPEED * speed * dt) / 1000;
        apply();
      }
      last = t;
      raf = requestAnimationFrame(tick);
    };
    const update = () => {
      target = hover || focus ? 0 : 1;
      const run = visible && !document.hidden;
      if (run && !running) {
        running = true;
        last = null;
        raf = requestAnimationFrame(tick);
      } else if (!run && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    };

    const onEnter = () => {
      hover = true;
      update();
    };
    const onLeave = () => {
      hover = false;
      update();
    };
    const onFocusIn = (e: FocusEvent) => {
      focus = true;
      update();
      // Bring a tile that takes focus off screen into view (16 from the edge).
      const r = (e.target as HTMLElement).getBoundingClientRect();
      const edge = 16;
      let shift = 0;
      if (r.left < edge) shift = edge - r.left;
      else if (r.right > window.innerWidth - edge) shift = window.innerWidth - edge - r.right;
      if (shift) {
        offset += dir === "left" ? -shift : shift;
        apply();
      }
    };
    const onFocusOut = (e: FocusEvent) => {
      if (row.contains(e.relatedTarget as Node | null)) return;
      focus = false;
      apply();
      update();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const ro = new ResizeObserver(() => {
      width = list.offsetWidth;
      apply();
    });
    io.observe(row);
    ro.observe(list);
    row.addEventListener("pointerenter", onEnter);
    row.addEventListener("pointerleave", onLeave);
    row.addEventListener("focusin", onFocusIn);
    row.addEventListener("focusout", onFocusOut);
    document.addEventListener("visibilitychange", update);
    apply();
    update();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      row.removeEventListener("pointerenter", onEnter);
      row.removeEventListener("pointerleave", onLeave);
      row.removeEventListener("focusin", onFocusIn);
      row.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("visibilitychange", update);
      track.style.transform = "";
    };
  }, [drift, dir]);

  const list = (copy: boolean) => (
    <ul
      ref={copy ? undefined : listRef}
      aria-label={copy ? undefined : label}
      aria-hidden={copy || undefined}
      inert={copy}
      className={cn("site-carousel-list", copy && "site-carousel-copy")}
    >
      {tiles.map((tile) => (
        <li key={tile.id}>
          <Tile tile={tile} lang={lang} phone={false} eager={!copy && eagerIds.includes(tile.id)} prefs={prefs} />
        </li>
      ))}
    </ul>
  );

  // A right-moving row keeps its copy first, so the real list is the one on screen at rest
  // (the track starts at -50%: globals.css).
  return (
    <div ref={rowRef} className="site-carousel-row">
      <div ref={trackRef} data-dir={dir} className="site-carousel-track">
        {dir === "right" ? list(true) : null}
        {list(false)}
        {dir === "left" ? list(true) : null}
      </div>
    </div>
  );
}

/**
 * The homepage hero's carousel (docs/HERO.md): from 768 two full-bleed rows that drift in opposite
 * directions at 30 px/s; below 768 one row of seven tiles that swipes and snaps, stills only.
 */
export function HeroCarousel({
  lang,
  tiles,
  rowLabels,
  phoneLabel,
  phoneTileIds,
}: {
  lang: Lang;
  tiles: CarouselTile[];
  rowLabels: [string, string];
  phoneLabel: string;
  phoneTileIds: number[];
}) {
  const prefs = usePrefs();
  const row1 = tiles.filter((t) => t.row === 1);
  const row2 = tiles.filter((t) => t.row === 2);
  const phoneTiles = phoneTileIds.map((id) => tiles.find((t) => t.id === id)).filter((t): t is CarouselTile => Boolean(t));

  return (
    <div className="site-carousel">
      <div className="hidden md:block">
        <DriftRow tiles={row1} dir="left" label={rowLabels[0]} lang={lang} eagerIds={row1.slice(0, 3).map((t) => t.id)} prefs={prefs} />
        <DriftRow tiles={row2} dir="right" label={rowLabels[1]} lang={lang} eagerIds={[]} prefs={prefs} />
      </div>
      <ul aria-label={phoneLabel} className="site-carousel-phone md:hidden">
        {phoneTiles.map((tile, i) => (
          <li key={tile.id}>
            <Tile tile={tile} lang={lang} phone eager={i === 0} prefs={prefs} />
          </li>
        ))}
      </ul>
    </div>
  );
}
