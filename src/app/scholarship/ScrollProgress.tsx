"use client";

import { useEffect, useRef } from "react";

/**
 * Thin bar fixed above the navbar that fills from left to right as the page is scrolled.
 * While a section marked `data-progress-dark` (the maroon band) is under it, the bar turns white.
 */
export default function ScrollProgress() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const darkSections = [...document.querySelectorAll<HTMLElement>("[data-progress-dark]")];
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, root.scrollTop / max)) : 0;
      const el = track.current;
      if (!el) return;
      el.style.setProperty("--progress", String(progress));
      // The bar is 4px tall at the top of the viewport: is a dark section behind it?
      const onDark = darkSections.some((section) => { const r = section.getBoundingClientRect(); return r.top <= 2 && r.bottom > 2; });
      el.toggleAttribute("data-on-dark", onDark);
    };
    // At most one update per frame, however fast the scroll events come.
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={track} className="pulse-progress" aria-hidden><div className="pulse-progress-bar" /></div>;
}
