"use client";

import { useCallback, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import Image from "next/image";

/** `src` is left out when the photo has not been added under /public yet; the slide then shows the design's placeholder. */
/** `thumb` is a small copy of the photo for the desktop thumbnails (see thumbOf in src/lib/public-file.ts). */
export type HeroSlide = { thumb?: string; src?: string; alt: string };

type Props = { slides: HeroSlide[]; children: ReactNode; form: ReactNode };

const INTERVAL = 6000;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * The hero's photo slideshow. Desktop (1440 frame): the photo fills the hero
 * behind the copy, with a compact thumbnail picker at the bottom right.
 * Mobile keeps the former progress-bar navigation within the photo. Autoplay
 * is off for visitors who prefer reduced motion.
 */
export function CbseHeroSlider({ slides, children, form }: Props) {
  const [index, setIndex] = useState(0);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED_MOTION).matches, () => false);
  const playing = !reducedMotion;
  const count = slides.length;
  // Slides load as they come up, not all at once: the first straight away (it is the page's largest
  // image), each next one half an interval before it shows, and any slide the visitor picks. The hidden
  // slides sit inside the visible area, so the browser would otherwise download every photo on arrival.
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(() => new Set([0]));
  const load = useCallback((i: number) => setLoaded((prev) => (prev.has(i) ? prev : new Set(prev).add(i))), []);
  const go = useCallback(
    (i: number) => {
      const next = ((i % count) + count) % count;
      load(next);
      setIndex(next);
    },
    [count, load],
  );
  useEffect(() => {
    const t = window.setTimeout(() => load((index + 1) % count), INTERVAL / 2);
    return () => window.clearTimeout(t);
  }, [index, count, load]);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [playing, index, go]);

  const anyPhoto = slides.some((s) => s.src);

  return (
    <section id="cbse-hero" className="cbse-hero relative bg-cbse-green-dark text-white lg:grid" aria-roledescription="carousel" aria-label="Campus photos">
      <div className={`cbse-hero__stage relative h-[300px] overflow-hidden lg:col-start-1 lg:row-start-1 lg:h-[calc(100svh-5rem)] lg:min-h-[700px] ${anyPhoto ? "" : "max-lg:bg-cbse-mint-200"}`}>
        {slides.map((s, i) =>
          s.src && loaded.has(i) ? (
            <Image
              key={i}
              src={s.src}
              alt={i === index ? s.alt : ""}
              aria-hidden={i === index ? undefined : true}
              fill
              priority={i === 0}
              sizes="100vw"
              className={`cbse-hero__photo object-cover transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
            />
          ) : null,
        )}
        {/* Dark green shade, heaviest behind the copy on the left and along the foot (sampled from the 1440 frame). */}
        <div
          aria-hidden="true"
          className="cbse-hero__shade absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(180deg, rgb(5 33 16 / 0.22) 0%, rgb(5 33 16 / 0) 24%, rgb(5 33 16 / 0) 56%, rgb(5 33 16 / 0.48) 86%, rgb(5 33 16 / 0.62) 100%), linear-gradient(90deg, rgb(5 33 16 / 0.76) 0%, rgb(5 33 16 / 0.66) 22%, rgb(5 33 16 / 0.52) 42%, rgb(5 33 16 / 0.34) 56%, rgb(5 33 16 / 0.16) 70%, rgb(5 33 16 / 0.05) 85%, rgb(5 33 16 / 0) 100%)",
          }}
        />

        <div className="cbse-hero__progress absolute inset-x-5 bottom-3 flex gap-1.5 lg:hidden">
          {slides.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show image ${i + 1} of ${count}`}
              aria-current={i === index ? "true" : undefined}
              className="cbse-hero__progress-seg flex h-5 flex-1 items-end"
            >
              <span className={`block h-[3px] w-full rounded-full transition-colors ${i === index ? "bg-cbse-gold" : "bg-white/60"}`} />
            </button>
          ))}
        </div>

        <div className="cbse-hero__media pointer-events-none absolute right-6 bottom-8 z-20 hidden w-[400px] lg:block min-[1440px]:w-[632px]">
          <ul className="cbse-hero__thumbs pointer-events-auto flex w-full gap-2 rounded-2xl bg-cbse-shade/55 p-1.5">
            {slides.map((s, i) => (
              <li key={i} className="min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show image ${i + 1} of ${count}`}
                  aria-current={i === index ? "true" : undefined}
                  className={`cbse-hero__thumb relative block aspect-[4/3] w-full overflow-hidden rounded-lg border-2 bg-cbse-mint-200 transition ${i === index ? "border-cbse-gold" : "border-transparent opacity-70 hover:opacity-100"}`}
                >
                  {s.src && <Image src={s.thumb ?? s.src} alt="" fill sizes="72px" className="object-cover" />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Copy: over the photo on desktop, under it on mobile */}
      <div className="cbse-hero__content cbse-container relative pt-7 pb-8 lg:col-start-1 lg:row-start-1 lg:z-10 lg:self-start lg:pt-12 lg:pb-24">{children}</div>

      <div id="cbse-enquire" className="cbse-hero__form-wrap"><div className="cbse-hero__form-inner">{form}</div></div>
    </section>
  );
}
