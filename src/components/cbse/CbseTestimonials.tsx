import Image from "next/image";
import { Play, Star } from "lucide-react";
import type { SectionProps } from "./CbsePage";
import { hasPublicFile } from "@/lib/public-file";

function Stars({ rating }: { rating: string }) {
  return (
    <span role="img" className="cbse-stars flex gap-1.5 text-cbse-ink lg:gap-2 lg:text-cbse-gold" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-[18px] w-[18px] lg:h-[22px] lg:w-[22px]" strokeWidth={1.5} aria-hidden="true" />
      ))}
    </span>
  );
}

export function CbseTestimonials({ content }: SectionProps) {
  const { testimonials: TESTIMONIALS } = content;
  const { featured, video, rating, more } = TESTIMONIALS;
  // The design's mint placeholder shows until the poster is added under /public.
  const poster = hasPublicFile(video.poster);
  return (
    <section id="cbse-testimonials" className="cbse-testimonials pt-[76px] pb-[64px] lg:pt-[138px] lg:pb-[136px]">
      <div className="cbse-container grid gap-[58px] lg:grid-cols-[672px_416px] lg:items-center lg:justify-between lg:gap-10">
        <div className="cbse-testimonials__main">
          <blockquote className="cbse-testimonials__featured">
            <p className="cbse-testimonials__quote cbse-display text-[28px] leading-[1.2] font-medium tracking-[-0.02em] text-cbse-ink lg:max-w-[650px] lg:text-[38px] lg:leading-[48px]">{featured.quote}</p>
            <footer className="cbse-testimonials__author mt-9 flex items-center gap-3.5 lg:mt-[30px]">
              <span aria-hidden="true" className="cbse-testimonials__avatar h-[52px] w-[52px] shrink-0 rounded-full bg-cbse-mint-300" />
              <span>
                <span className="cbse-testimonials__name block text-[15px] font-semibold text-cbse-ink">{featured.name}</span>
                <span className="cbse-testimonials__meta mt-1 block text-[14px] text-cbse-body">{featured.meta}</span>
              </span>
            </footer>
          </blockquote>
          <div className="cbse-testimonials__video relative mt-[34px] h-[340px] overflow-hidden rounded-[24px] bg-cbse-mint-300 lg:mt-7">
            {poster && <Image src={video.poster} alt={video.alt} fill sizes="(min-width: 1024px) 672px, 100vw" className="object-cover" />}
            <button type="button" aria-label="Play parent video testimonial" className="cbse-testimonials__play group absolute inset-0 flex items-center justify-center focus-visible:outline-none">
              <span className="cbse-testimonials__play-btn flex h-[88px] w-[88px] items-center justify-center rounded-full bg-cbse-gold text-cbse-ink transition-transform group-hover:scale-105 lg:h-[72px] lg:w-[72px]">
                <Play className="ml-1 h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
              </span>
            </button>
            <span className="cbse-pill absolute bottom-[14px] left-2 h-7 px-2 text-[11px] text-cbse-ink lg:bottom-5 lg:left-5 lg:h-9 lg:px-4 lg:text-[13px]">{video.caption}</span>
          </div>
        </div>

        <aside className="cbse-testimonials__side">
          <div className="cbse-testimonials__rating flex items-center gap-[22px] lg:block">
            <p className="cbse-testimonials__score cbse-display text-[48px] leading-none font-bold tracking-[-0.03em] text-cbse-ink lg:text-[56px]">{rating.value}</p>
            <div className="lg:mt-[18px]">
              <Stars rating={rating.value} />
              <p className="cbse-testimonials__source mt-2 text-[13px] text-cbse-body lg:mt-3.5">{rating.source}</p>
            </div>
          </div>
          <ul className="cbse-testimonials__more mt-9 border-t border-cbse-line lg:mt-[41px]">
            {more.map((t, i) => (
              <li key={t.by} className={`cbse-testimonials__more-item py-[28px] lg:pt-[30px] lg:pb-[40px] ${i < more.length - 1 ? "border-b border-cbse-line" : ""}`}>
                <p className="cbse-testimonials__more-quote text-[17px] leading-[1.6] text-cbse-ink lg:text-[15px] lg:leading-[25px]">{t.quote}</p>
                <p className="cbse-testimonials__more-by mt-[18px] text-[13px] font-semibold text-cbse-ink lg:mt-[13px]">{t.by}</p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
