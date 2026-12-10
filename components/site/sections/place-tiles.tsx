import Image from "next/image";
import { QuietStamp } from "@/components/site/blocks/quiet-stamp";
import { CheckMark } from "@/components/site/check-mark";
import type { FeatureRow, Resolved } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type PlaceTilesProps = { lang: Lang; places: Resolved<FeatureRow>[]; label?: string };

type Place = Resolved<FeatureRow>;

/** The place's headline number (its first point) at the card-value size, with what it counts and its stamp. */
function Headline({ lang, place, onDark }: { lang: Lang; place: Place; onDark?: boolean }) {
  const point = place.points[0];
  if (!point) return null;
  return (
    <div className="flex flex-col gap-4">
      <p className={cn("site-card-value", onDark ? "site-on-dark" : "text-primary")}>
        {point.title} <CheckMark lang={lang} check={point.check} refId={point.ref} />
      </p>
      <p className={cn("text-content-regular", onDark ? "site-on-dark-soft" : "text-secondary")}>{point.body}</p>
      {point.stamp ? (
        <QuietStamp lang={lang} asAt={point.stamp.asAt} source={point.stamp.source} sourceLong={point.stamp.sourceLong} check={point.stamp.check} tone={onDark ? "onDark" : "light"} />
      ) : null}
    </div>
  );
}

/**
 * Places members' money paid for (rollout C, 8 Dec 2026; Framer S11 picture tiles with S28 cells): a
 * place with its own photo is a picture tile across the row, its name, one line and its headline number
 * on the mask; the places without a photo are tint cells in one clipped object, each with its headline
 * number large, so no tile stands empty and no photo stands in for a named project. Not links: the places
 * have no pages of their own.
 */
export function PlaceTiles({ lang, places, label }: PlaceTilesProps) {
  const pictured = places.filter((p) => p.image);
  const rest = places.filter((p) => !p.image);
  const wide = rest.length % 3 === 2;
  return (
    <div className="flex flex-col gap-8">
      {pictured.length > 0 ? (
        <ul aria-label={label} className="grid gap-8">
          {pictured.map((place) => (
            <li key={place.id} className="site-picture site-picture-strong site-r-card site-place-tile flex flex-col justify-end p-24 lg:p-40">
              <div className="site-picture-media">
                <Image src={place.image!.src} alt={place.image!.alt ?? ""} fill sizes="(min-width: 1312px) 1248px, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between">
                <div className="flex max-w-[480px] flex-col gap-8">
                  <h3 className="site-title-md site-on-dark">
                    {place.title} <CheckMark lang={lang} check={place.check} refId={place.ref} />
                  </h3>
                  <p className="text-content-regular site-on-dark-soft">{place.body}</p>
                </div>
                <div className="flex gap-40">
                  {place.points.map((point) => (
                    <div key={point.title} className="flex flex-col gap-4">
                      <p className="site-title-md site-on-dark">
                        {point.title} <CheckMark lang={lang} check={point.check} refId={point.ref} />
                      </p>
                      <p className="text-content-regular site-on-dark-soft">{point.body}</p>
                      {point.stamp ? <QuietStamp lang={lang} asAt={point.stamp.asAt} source={point.stamp.source} sourceLong={point.stamp.sourceLong} check={point.stamp.check} /> : null}
                    </div>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
      {rest.length > 0 ? (
        <ul className="site-tint-grid site-r-card md:grid-cols-2 lg:grid-cols-6">
          {rest.map((place, i) => (
            <li key={place.id} className={cn("flex", wide && i >= rest.length - 2 ? "lg:col-span-3" : "lg:col-span-2", rest.length % 2 === 1 && i === rest.length - 1 && "md:col-span-2")}>
              <div className="site-tint site-cell flex w-full flex-col gap-24">
                <div className="flex flex-col gap-8">
                  <h3 className="site-title-sm text-primary">
                    {place.title} <CheckMark lang={lang} check={place.check} refId={place.ref} />
                  </h3>
                  <p className="text-content-regular text-secondary">{place.body}</p>
                </div>
                <div className="mt-auto">
                  <Headline lang={lang} place={place} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
