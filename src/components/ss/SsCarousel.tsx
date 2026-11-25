"use client";

import { useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Props = {
  /** The small-caps label beside the arrows ("Our toppers · 6 stories"). */
  label: string;
  labelClass?: string;
  arrowClass?: string;
  listClass?: string;
  children: ReactNode;
};

/** A swipe row with prev / next arrows (the toppers and the labs): scroll-snapped, one item width per step. */
export function SsCarousel({ label, labelClass = "", arrowClass = "", listClass = "", children }: Props) {
  const list = useRef<HTMLUListElement>(null);
  const step = (dir: 1 | -1) => {
    const el = list.current;
    if (!el) return;
    const item = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((item?.offsetWidth ?? 300) + 20), behavior: "smooth" });
  };
  return (
    <div className="ss-carousel">
      <div className="ss-carousel__head flex items-center justify-between gap-4">
        <p className={`ss-caps ${labelClass}`}>{label}</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => step(-1)} aria-label="Previous" className={`ss-arrow ${arrowClass}`}>
            <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next" className={`ss-arrow ${arrowClass}`}>
            <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
      <ul ref={list} className={`ss-carousel__list mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${listClass}`}>
        {children}
      </ul>
    </div>
  );
}
