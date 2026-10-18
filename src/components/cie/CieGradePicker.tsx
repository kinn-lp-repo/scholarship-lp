"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { MapPin } from "lucide-react";

/** Plain data per stage (no icons), so a server component can pass it. Each stop has the key of its `data-grade` element and the name shown when it is picked. */
export type PickerStage = { title: string; ages: string; milestone: string; stops: { key: string; name: string }[] };

type Props = {
  stages: PickerStage[];
  join: { title: string; text: string };
  /** The road and the stage list; every element with `data-grade` inside is a grade button. */
  children: ReactNode;
};

/**
 * "Tap a grade on the road": wraps the journey's road and list, listens for
 * clicks on any `[data-grade]` element and shows that grade's stage, ages and
 * next milestone in the "Where does my child join?" card.
 */
export function CieGradePicker({ stages, join, children }: Props) {
  const [grade, setGrade] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);

  // Visitors who prefer reduced motion get the bus parked at grade 1 (the road's SMIL animation is paused).
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.current?.querySelectorAll<SVGSVGElement>("svg.cie-road").forEach((svg) => {
      svg.pauseAnimations();
      svg.setCurrentTime(0.5);
    });
  }, []);

  // Mark the picked grade (on the road and in the list) for styling and assistive tech.
  useEffect(() => {
    root.current?.querySelectorAll<HTMLElement | SVGElement>("[data-grade]").forEach((el) => {
      el.setAttribute("aria-pressed", String(el.getAttribute("data-grade") === grade));
    });
  }, [grade]);

  const pick = (target: EventTarget) => {
    const el = (target as Element).closest?.("[data-grade]");
    if (el) setGrade(el.getAttribute("data-grade"));
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if ((e.key === "Enter" || e.key === " ") && (e.target as Element).closest?.("[data-grade]")) {
      e.preventDefault();
      pick(e.target);
    }
  };

  const stage = grade ? stages.find((s) => s.stops.some((st) => st.key === grade)) : undefined;
  const picked = stage?.stops.find((st) => st.key === grade);

  return (
    <div ref={root} className="cie-grade-picker" onClick={(e: MouseEvent) => pick(e.target)} onKeyDown={onKeyDown}>
      {children}
      <div className="cie-journey__join cie-card mx-auto mt-8 flex max-w-[760px] items-center gap-[18px] rounded-3xl px-5 py-5 lg:mt-[35px] lg:px-6">
        <span className="cie-icon-tile cie-tone--blush h-[46px] w-[46px] rounded-xl" aria-hidden="true">
          <MapPin className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <div aria-live="polite">
          <p className="cie-journey__join-title cie-display text-[17px] leading-tight font-bold tracking-[-0.02em] text-cie-ink lg:text-[18px]">
            {stage && picked ? `${picked.name}: ${stage.title}` : join.title}
          </p>
          <p className="cie-journey__join-text mt-1 text-[14.5px] leading-snug text-cie-body lg:text-[14px]">
            {stage ? `${stage.ages}. Next milestone: ${stage.milestone}.` : join.text}
          </p>
        </div>
      </div>
    </div>
  );
}
