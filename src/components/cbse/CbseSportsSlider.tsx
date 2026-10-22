"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type FocusEvent, type PointerEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Photo } from "@/content/types";

/* Desktop gallery sizes from the 1440 Figma frame (arch, rounded-rect, arch), bottoms aligned. */
const DESKTOP = [
  { shape: "arch"    as const, w: 316, h: 360 },
  { shape: "rounded" as const, w: 496, h: 280 },
  { shape: "arch"    as const, w: 316, h: 400 },
];

type Props = { photos: Photo[] };

const AUTOPLAY_INTERVAL = 6000;
const SWIPE_THRESHOLD = 40;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

type SliderMode = "desktop" | "mobile";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

/**
 * Sports photo slider.
 *
 * Desktop (lg+): groups of three photos side-by-side in the design's
 * arch / rounded-rectangle / arch shapes. Prev & next buttons slide between
 * groups.
 *
 * Mobile (<lg): one photo per slide in the full-width arch shape. Prev & next
 * buttons navigate individually.
 *
 * Both modes share the site's existing ghost-button style so they blend with
 * the dark-green section background.
 */
export function CbseSportsSlider({ photos }: Props) {
  const desktopGroups = chunk(photos || [], 3);
  const desktopTotal  = desktopGroups.length;
  const mobileTotal   = (photos || []).length;

  const [desktopIdx, setDesktopIdx] = useState(0);
  const [mobileIdx,  setMobileIdx]  = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef<{ mode: SliderMode; x: number; y: number; pointerId: number } | null>(null);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED_MOTION).matches, () => false);

  const prevDesktop = useCallback(() => setDesktopIdx((i) => (i - 1 + desktopTotal) % desktopTotal), [desktopTotal]);
  const nextDesktop = useCallback(() => setDesktopIdx((i) => (i + 1) % desktopTotal), [desktopTotal]);
  const prevMobile = useCallback(() => setMobileIdx((i) => (i - 1 + mobileTotal) % mobileTotal), [mobileTotal]);
  const nextMobile = useCallback(() => setMobileIdx((i) => (i + 1) % mobileTotal), [mobileTotal]);

  const canAutoplay = !reducedMotion && (desktopTotal > 1 || mobileTotal > 1);
  const isPaused = isHovered || isFocused || isDragging;

  useEffect(() => {
    if (!canAutoplay || isPaused) return;
    const timer = window.setInterval(() => {
      if (desktopTotal > 1) nextDesktop();
      if (mobileTotal > 1) nextMobile();
    }, AUTOPLAY_INTERVAL);
    return () => window.clearInterval(timer);
  }, [canAutoplay, desktopTotal, isPaused, mobileTotal, nextDesktop, nextMobile]);

  const beginSwipe = (mode: SliderMode, event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragStart.current = { mode, x: event.clientX, y: event.clientY, pointerId: event.pointerId };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const endSwipe = (event: PointerEvent<HTMLElement>) => {
    const start = dragStart.current;
    dragStart.current = null;
    setIsDragging(false);
    if (!start) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) return;

    if (start.mode === "desktop") {
      if (dx < 0) nextDesktop();
      else prevDesktop();
    } else {
      if (dx < 0) nextMobile();
      else prevMobile();
    }
  };

  const cancelSwipe = () => {
    dragStart.current = null;
    setIsDragging(false);
  };

  const resumeAfterBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
  };

  const currentMobilePhoto = photos[mobileIdx];

  if (!photos || photos.length === 0) return null;

  return (
    <>
      {/* ── Desktop slider (lg+) ─────────────────────────────────────────── */}
      <div
        className="hidden lg:block pt-[52px]"
        onPointerEnter={(event) => event.pointerType === "mouse" && setIsHovered(true)}
        onPointerLeave={(event) => event.pointerType === "mouse" && setIsHovered(false)}
        onFocusCapture={() => setIsFocused(true)}
        onBlurCapture={resumeAfterBlur}
      >
        <div
          className="flex touch-pan-y items-end justify-between gap-5"
          onPointerDown={(event) => beginSwipe("desktop", event)}
          onPointerUp={endSwipe}
          onPointerCancel={cancelSwipe}
        >
          {desktopGroups[desktopIdx]?.map((photo, i) => {
            const spec = DESKTOP[i] || DESKTOP[0];
            return (
              <figure
                key={`${desktopIdx}-${i}`}
                className={`shrink-0 ${spec.shape === "arch" ? "cbse-arch" : "cbse-photo"}`}
                style={{ width: spec.w, height: spec.h }}
              >
                {spec.shape === "arch" ? (
                  <div className="cbse-arch__frame">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={`${spec.w}px`}
                      className="cbse-photo__img object-cover"
                    />
                  </div>
                ) : (
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={`${spec.w}px`}
                    className="cbse-photo__img object-cover"
                  />
                )}
              </figure>
            );
          })}
        </div>

        {desktopTotal > 1 && (
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prevDesktop}
              aria-label="Previous slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/5 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cbse-gold focus-visible:ring-offset-2"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={nextDesktop}
              aria-label="Next slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/5 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cbse-gold focus-visible:ring-offset-2"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* ── Mobile slider (<lg) ──────────────────────────────────────────── */}
      <div
        className="lg:hidden pt-14"
        onPointerEnter={(event) => event.pointerType === "mouse" && setIsHovered(true)}
        onPointerLeave={(event) => event.pointerType === "mouse" && setIsHovered(false)}
        onFocusCapture={() => setIsFocused(true)}
        onBlurCapture={resumeAfterBlur}
      >
        {currentMobilePhoto && (
          <figure
            className="cbse-arch h-[280px] w-full touch-pan-y"
            onPointerDown={(event) => beginSwipe("mobile", event)}
            onPointerUp={endSwipe}
            onPointerCancel={cancelSwipe}
          >
            <div className="cbse-arch__frame">
              <Image
                src={currentMobilePhoto.src}
                alt={currentMobilePhoto.alt}
                fill
                sizes="100vw"
                className="cbse-photo__img object-cover"
              />
            </div>
          </figure>
        )}

        {mobileTotal > 1 && (
          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prevMobile}
              aria-label="Previous image"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/5 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cbse-gold focus-visible:ring-offset-2"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={nextMobile}
              aria-label="Next image"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/5 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cbse-gold focus-visible:ring-offset-2"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
