"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, GraduationCap } from "lucide-react";
import type { SsContent } from "@/content/types";
import { CbseTrackedLink } from "@/components/cbse/CbseTrackedLink";
import { SsEyebrow } from "./SsShared";

/** "Your Grade X achievement, recognised.": the three tiers and the criteria, with the eligibility checker beside them. */
export function SsScholarship({ scholarship }: { scholarship: SsContent["scholarship"] }) {
  const { checker } = scholarship;
  const checkerRef = useRef<HTMLDivElement>(null);
  const [stickyTop, setStickyTop] = useState<number | null>(null);

  // The checker sticks under the navbar on desktop, when it fits in the window.
  useEffect(() => {
    const card = checkerRef.current;
    const header = document.querySelector<HTMLElement>(".ss-navbar");
    if (!card || !header) return;
    const update = () => {
      const top = header.getBoundingClientRect().height + 24;
      const fits = window.innerHeight >= top + card.offsetHeight + 24;
      setStickyTop(window.innerWidth >= 1024 && fits ? top : null);
    };
    const observer = new ResizeObserver(update);
    observer.observe(card);
    observer.observe(header);
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section id="ss-scholarship" className="ss-scholarship bg-white">
      <div className="ss-container ss-scholarship__inner grid gap-12 pt-16 pb-16 lg:grid-cols-[minmax(0,600fr)_minmax(0,496fr)] lg:items-start lg:justify-between lg:gap-8 lg:pt-[120px] lg:pb-[120px] xl:gap-16">
        <div className="ss-scholarship__copy">
          <SsEyebrow tone="red">{scholarship.eyebrow}</SsEyebrow>
          <h2 className="ss-h2 mt-5">{scholarship.title}</h2>
          <p className="ss-lead mt-4 text-[17px] lg:text-[18px]">{scholarship.body}</p>
          <ul className="ss-scholarship__tiers mt-8 grid gap-3 sm:grid-cols-3 lg:gap-4">
            {scholarship.tiers.map((t) => {
              const light = t.key === "platinum";
              return (
                <li key={t.key} className={`ss-tier ss-tier--${t.key}`}>
                  <p className={`ss-caps ${light ? "text-white" : "text-ss-ink"}`}>{t.name}</p>
                  <p className={`mt-6 break-words text-[15px] leading-snug font-bold ${light ? "text-white" : "text-ss-ink"}`}>{t.waiver}</p>
                </li>
              );
            })}
          </ul>
          <h3 className="ss-display mt-10 border-b-2 border-ss-ink pb-3 text-[22px] font-bold text-ss-ink">{scholarship.criteriaTitle}</h3>
          <dl className="ss-scholarship__criteria">
            {scholarship.criteria.map((c) => (
              <div key={c.label} className="grid gap-1 border-b border-ss-line-light py-4 sm:grid-cols-[166px_minmax(0,1fr)] sm:gap-4">
                <dt className="ss-caps pt-1 text-ss-ink">{c.label}</dt>
                <dd className="ss-text">{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div ref={checkerRef} style={stickyTop === null ? undefined : { position: "sticky", top: stickyTop }} className="ss-scholarship__checker min-w-0 border-t-[3px] border-ss-navy bg-ss-cream p-6 lg:p-9">
          <SsEyebrow tone="red">{checker.eyebrow}</SsEyebrow>
          <h3 className="ss-display mt-4 text-[26px] leading-tight font-bold tracking-[-0.02em] text-ss-ink lg:text-[28px]">{checker.title}</h3>
          <label htmlFor="ss-score" className="ss-label mt-6">
            {checker.label}
          </label>
          {/* Disabled until the school confirms the tiers' score bands, as on the DPS page. */}
          <div className="ss-field">
            <GraduationCap className="ss-field__icon" strokeWidth={1.75} aria-hidden="true" />
            <input id="ss-score" type="number" inputMode="decimal" min={0} max={100} step="0.1" disabled placeholder={checker.placeholder} className="ss-input" />
          </div>
          <div className="mt-4 bg-white p-5" role="status" aria-live="polite">
            <p className="ss-display text-[22px] font-bold text-ss-ink">{checker.empty}</p>
          </div>
          <CbseTrackedLink track="apply" href={checker.button.href} className="ss-btn ss-btn--navy mt-4 w-full">
            {checker.button.label}
            <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </CbseTrackedLink>
        </div>
      </div>
    </section>
  );
}
