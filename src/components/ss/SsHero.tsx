"use client";

import { useState } from "react";
import Image from "next/image";
import type { SsContent } from "@/content/types";
import { SsEyebrow } from "./SsShared";
import { SsEnquiryForm } from "./SsEnquiryForm";
import type { SsFormData } from "./formData";

/**
 * The hero: a campus photo under a green overlay, the heading ("Your future"
 * / italic "starts in Grade 11."), the three stats, the Pick your stream card
 * and the five slide tabs along the foot. A tab switches the photo.
 */
export function SsHero({ hero, formData }: { hero: SsContent["hero"]; formData: SsFormData }) {
  const slides = hero.slides;
  const [index, setIndex] = useState(0);
  return (
    <section id="ss-hero" className="ss-hero relative overflow-hidden bg-ss-shade text-white" aria-roledescription="carousel" aria-label="Senior school photos">
      {slides.map((s, i) => (
        <Image key={s.src} src={s.src} alt={i === index ? s.alt : ""} aria-hidden={i === index ? undefined : true} fill priority={i === 0} quality={90} sizes="100vw" className={`ss-hero__photo object-cover transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div className="ss-hero__overlay absolute inset-0" aria-hidden="true" />

      <div className="ss-container ss-hero__inner relative pt-10 pb-10 lg:pt-8 lg:pb-[52px]">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_430px] lg:items-center lg:gap-12">
          <div className="ss-hero__copy lg:max-w-[700px]">
            <SsEyebrow tone="gold">{hero.eyebrow}</SsEyebrow>
            <h1 className="ss-h1 mt-6">
              {hero.titleLine1}
              <br />
              <span className="ss-h1__italic">{hero.titleLine2}</span>
            </h1>
            <p className="ss-hero__body mt-7 max-w-[540px] text-[18px] leading-[1.55] text-white/90 lg:text-[22px] lg:leading-[1.5]">{hero.body}</p>
            <dl className="ss-hero__stats mt-9 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/20 pt-7">
              {hero.stats.map((s) => (
                <div key={s.label} className="max-w-[220px]">
                  {/* Long values (a [CONFIRMED …] placeholder) drop to the results tiles' size so the row keeps its line. */}
                  <dt className={`ss-display font-bold tracking-[-0.02em] ${s.compact || s.value.length > 14 ? "text-[16px] leading-tight lg:text-[18px]" : "text-[32px] leading-none lg:text-[36px]"}`}>{s.value}</dt>
                  <dd className="mt-1.5 text-[14px] text-white/80 lg:text-[15px]">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <SsEnquiryForm variant="hero" data={formData} />
        </div>

        <div className="ss-hero__tabs mt-10 flex gap-4 overflow-x-auto pb-1 lg:mx-auto lg:mt-12 lg:max-w-[768px] lg:gap-5" role="tablist" aria-label="Slides">
          {slides.map((s, i) => (
            <button key={s.src} type="button" role="tab" aria-selected={i === index} onClick={() => setIndex(i)} className={`ss-hero__tab ${i === index ? "ss-hero__tab--active" : "ss-hero__tab--idle"}`}>
              <span className="block text-[12px] font-semibold tracking-[0.14em] text-ss-gold-light">0{i + 1}</span>
              <span className={`mt-1 block truncate text-[14px] ${i === index ? "font-semibold text-white" : ""}`}>{s.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
