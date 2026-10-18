"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * A row of cards as a carousel (parent voices): one card per view on phones,
 * two on tablets and three on desktop. The track is a native horizontal
 * scroller with scroll snapping, so it swipes on touch, scrolls with a
 * trackpad and moves a page at a time with the arrows or the dots. The
 * browser owns the scrolling; this component only measures it for the dots
 * and arrows.
 */

type Item = { key: string; label: string; node: ReactNode };

/** Slide widths: on phones the next card peeks in from the right; the card gap is 20px (22px on desktop), matching the old three-column grid. */
const SLIDE = "snap-start shrink-0 basis-[86%] md:basis-[calc((100%-20px)/2)] lg:basis-[calc((100%-44px)/3)]";

export function EyCarousel({ items, label }: { items: Item[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  /** Width of one slide plus the gap after it, and how many slides fit in view: a page is that many whole slides. */
  const layout = useCallback(() => {
    const el = track.current;
    const first = el?.children[0] as HTMLElement | undefined;
    const second = el?.children[1] as HTMLElement | undefined;
    if (!el || !first) return null;
    const stride = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
    const perView = Math.max(1, Math.round((el.clientWidth + (stride - first.offsetWidth)) / stride));
    return { stride, perView, pageWidth: stride * perView };
  }, []);

  const measure = useCallback(() => {
    const el = track.current;
    const l = layout();
    if (!el || !l) return;
    const total = Math.max(1, Math.ceil(el.children.length / l.perView));
    setPages(total);
    setPage(Math.max(0, Math.min(Math.round(el.scrollLeft / l.pageWidth), total - 1)));
  }, [layout]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", measure);
      ro.disconnect();
    };
  }, [measure]);

  const goTo = (i: number) => {
    const el = track.current;
    const l = layout();
    if (!el || !l) return;
    const target = Math.max(0, Math.min(i, pages - 1));
    el.scrollTo({ left: target * l.pageWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const n = items.length;
  const arrow = "ey-carousel__arrow inline-flex h-11 w-11 items-center justify-center rounded-full border border-ey-line bg-white text-ey-ink shadow-ey-soft transition hover:bg-ey-mint disabled:cursor-default disabled:opacity-35 disabled:hover:bg-white";

  return (
    <div className="ey-carousel" role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={track}
        className="ey-carousel__track flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] motion-reduce:scroll-auto lg:gap-[22px] [&::-webkit-scrollbar]:hidden"
        aria-live="polite"
      >
        {items.map((item, i) => (
          <li key={item.key} className={`ey-carousel__slide flex ${SLIDE}`} aria-roledescription="slide" aria-label={`${i + 1} of ${n}: ${item.label}`}>
            {item.node}
          </li>
        ))}
      </ul>

      <div className="ey-carousel__controls mt-6 flex items-center justify-center gap-5 lg:mt-8">
        <button type="button" className={arrow} onClick={() => goTo(page - 1)} disabled={page <= 0} aria-label="Previous">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="ey-carousel__dots flex items-center gap-2" role="group" aria-label={`${label}: choose a page`}>
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Page ${i + 1} of ${pages}`}
              aria-current={i === page}
              className={`h-2.5 rounded-full transition-all ${i === page ? "w-6 bg-ey-green" : "w-2.5 bg-ey-line hover:bg-ey-green/50"}`}
            />
          ))}
        </div>
        <button type="button" className={arrow} onClick={() => goTo(page + 1)} disabled={page >= pages - 1} aria-label="Next">
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
