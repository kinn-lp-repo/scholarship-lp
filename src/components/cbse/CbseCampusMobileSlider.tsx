"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type FocusEvent, type PointerEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Photo } from "@/content/types";

const AUTOPLAY_INTERVAL = 6000;
const SWIPE_THRESHOLD = 40;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** Mobile-only, single-image carousel for the CBSE campus gallery. */
export function CbseCampusMobileSlider({ photos }: { photos: Photo[] }) {
  const total = photos.length;
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED_MOTION).matches, () => false);

  const previous = useCallback(() => setIndex((current) => (current - 1 + total) % total), [total]);
  const next = useCallback(() => setIndex((current) => (current + 1) % total), [total]);
  const isPaused = isHovered || isFocused || isDragging;

  useEffect(() => {
    if (reducedMotion || isPaused || total < 2) return;
    const timer = window.setInterval(next, AUTOPLAY_INTERVAL);
    return () => window.clearInterval(timer);
  }, [isPaused, next, reducedMotion, total]);

  const beginSwipe = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragStart.current = { x: event.clientX, y: event.clientY };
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
    if (dx < 0) next();
    else previous();
  };

  const cancelSwipe = () => {
    dragStart.current = null;
    setIsDragging(false);
  };

  const resumeAfterBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
  };

  const photo = photos[index];
  if (!photo) return null;

  return (
    <div
      className="cbse-campus__gallery-mobile pt-14 pb-[70px] lg:hidden"
      aria-roledescription="carousel"
      aria-label="Campus facilities"
      onPointerEnter={(event) => event.pointerType === "mouse" && setIsHovered(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={resumeAfterBlur}
    >
      <figure
        className="cbse-arch h-[280px] w-full touch-pan-y"
        onPointerDown={beginSwipe}
        onPointerUp={endSwipe}
        onPointerCancel={cancelSwipe}
      >
        <div className="cbse-arch__frame">
          <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="cbse-photo__img object-cover" />
        </div>
      </figure>

      {total > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={previous}
            aria-label="Previous campus image"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cbse-green/30 bg-white text-cbse-green transition-colors hover:bg-cbse-mint-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cbse-green focus-visible:ring-offset-2"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next campus image"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cbse-green/30 bg-white text-cbse-green transition-colors hover:bg-cbse-mint-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cbse-green focus-visible:ring-offset-2"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
