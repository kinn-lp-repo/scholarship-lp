"use client";

import { useCallback, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

/** `src` is left out when the photo has not been added under /public yet; the slide then shows the design's placeholder. */
export type HeroSlide = { src?: string; alt: string; tag: string; title: string };

type Props = { slides: HeroSlide[]; children: ReactNode };

const INTERVAL = 6000;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * The hero's photo slideshow. Desktop (1440 frame): the photo fills the hero
 * behind the copy, with the slide caption and thumbnails at the bottom right
 * and prev / progress / next / pause in the green band below. Mobile (390
 * frame): the photo sits above the copy with a progress bar along its foot.
 * Autoplay is off for visitors who prefer reduced motion.
 */
export function CbseHeroSlider({ slides, children }: Props) {
  const [index, setIndex] = useState(0);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED_MOTION).matches, () => false);
  // null until the visitor presses play / pause; until then autoplay follows the motion preference.
  const [userPlaying, setUserPlaying] = useState<boolean | null>(null);
  const playing = userPlaying ?? !reducedMotion;
  const count = slides.length;
  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [playing, index, go]);

  const slide = slides[index];
  const anyPhoto = slides.some((s) => s.src);

  return (
    <section id="cbse-hero" className="cbse-hero relative bg-cbse-green-dark text-white" aria-roledescription="carousel" aria-label="Campus photos">
      <div className={`cbse-hero__stage relative h-[300px] overflow-hidden lg:h-[840px] ${anyPhoto ? "" : "max-lg:bg-cbse-mint-200"}`}>
        {slides.map((s, i) =>
          s.src ? (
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
              "linear-gradient(180deg, rgb(5 33 16 / 0.42) 0%, rgb(5 33 16 / 0) 22%, rgb(5 33 16 / 0) 52%, rgb(5 33 16 / 0.72) 86%, rgb(5 33 16 / 0.9) 100%), linear-gradient(90deg, rgb(5 33 16 / 0.96) 0%, rgb(5 33 16 / 0.92) 22%, rgb(5 33 16 / 0.84) 42%, rgb(5 33 16 / 0.62) 56%, rgb(5 33 16 / 0.38) 68%, rgb(5 33 16 / 0.2) 85%, rgb(5 33 16 / 0.12) 100%)",
          }}
        />

        {/* Mobile progress bar along the foot of the photo */}
        <div className="cbse-hero__progress absolute inset-x-5 bottom-3 flex gap-1.5 lg:hidden">
          {slides.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show photo ${i + 1} of ${count}: ${s.title}`}
              aria-current={i === index ? "true" : undefined}
              className="cbse-hero__progress-seg flex h-5 flex-1 items-end"
            >
              <span className={`block h-[3px] w-full rounded-full transition-colors ${i === index ? "bg-cbse-gold" : "bg-white/60"}`} />
            </button>
          ))}
        </div>
      </div>

      {/* Copy: over the photo on desktop, under it on mobile */}
      <div className="cbse-hero__content cbse-container relative pt-7 pb-8 lg:absolute lg:inset-x-0 lg:top-0 lg:pt-[95px] lg:pb-0">{children}</div>

      {/* Desktop: caption and thumbnails, bottom right */}
      <div className="cbse-hero__media pointer-events-none absolute inset-x-0 top-[719px] hidden lg:block">
        <div className="cbse-container flex justify-end">
          <div className="cbse-hero__media-inner pointer-events-auto w-[626px]">
            <div className="cbse-hero__caption inline-block rounded-xl bg-cbse-shade/60 px-3.5 pt-2.5 pb-3" aria-live="polite">
              <p className="cbse-hero__caption-tag inline-flex h-[30px] items-center rounded-full bg-cbse-gold px-2.5 text-[13px] font-bold tracking-[0.12em] text-cbse-ink uppercase">{slide.tag}</p>
              <p className="cbse-hero__caption-title cbse-display mt-2.5 text-[19px] font-semibold leading-[1.3] tracking-[-0.005em] text-white">{slide.title}</p>
            </div>
            <ul className="cbse-hero__thumbs mt-1 flex gap-2.5">
              {slides.map((s, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show photo ${i + 1} of ${count}: ${s.title}`}
                    aria-current={i === index ? "true" : undefined}
                    className={`cbse-hero__thumb relative block h-[72px] w-[96px] overflow-hidden rounded-xl border-2 bg-cbse-mint-200 transition ${i === index ? "border-cbse-gold" : "border-transparent opacity-70 hover:opacity-100"}`}
                  >
                    {s.src && <Image src={s.src} alt="" fill sizes="96px" className="object-cover" />}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Desktop: controls band */}
      <div className="cbse-hero__band hidden h-[76px] lg:block">
        <div className="cbse-container">
          <div className="cbse-hero__controls flex items-center gap-3 pt-0.5">
            <button type="button" onClick={() => go(index - 1)} aria-label="Previous photo" className="cbse-hero__control flex h-11 w-11 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/25">
              <ArrowLeft className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </button>
            <div className="cbse-hero__segments flex gap-1.5" aria-hidden="true">
              {slides.map((s, i) => (
                <span key={i} className="cbse-hero__segment relative h-1 w-[46px] overflow-hidden rounded-full bg-white/35">
                  {i === index && (
                    <span
                      key={`${index}-${playing}`}
                      className={`absolute inset-y-0 left-0 rounded-full bg-white ${playing ? "cbse-hero__fill" : "w-full"}`}
                      style={playing ? { animationDuration: `${INTERVAL}ms` } : undefined}
                    />
                  )}
                </span>
              ))}
            </div>
            <button type="button" onClick={() => go(index + 1)} aria-label="Next photo" className="cbse-hero__control flex h-11 w-11 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/25">
              <ArrowRight className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setUserPlaying(!playing)}
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              aria-pressed={!playing}
              className="cbse-hero__control flex h-11 w-11 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/25"
            >
              {playing ? <Pause className="h-5 w-5" strokeWidth={2} aria-hidden="true" /> : <Play className="ml-0.5 h-5 w-5" strokeWidth={2} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
