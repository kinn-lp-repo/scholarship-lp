import { CirclePlay } from "lucide-react";
import type { CieContent } from "@/content/types";
import { CieEyebrow, CiePhoto, CieStars } from "./CieShared";

export function CieTestimonial({ content }: { content: CieContent }) {
  const { testimonial } = content;
  const play = (
    <span className="cie-testimonial__play flex h-[74px] w-[74px] items-center justify-center rounded-full bg-cie-red ring-[10px] ring-white/60 lg:h-[78px] lg:w-[78px]">
      <CirclePlay className="h-6 w-6 text-white" strokeWidth={1.75} aria-hidden="true" />
    </span>
  );
  return (
    <section className="cie-testimonial bg-cie-cream py-16 lg:pt-28 lg:pb-[113px]" aria-labelledby="cie-testimonial-quote">
      <div className="cie-container grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:grid-cols-[584px_minmax(0,1fr)]">
        <div className="cie-testimonial__media relative aspect-[584/430] overflow-hidden rounded-[28px] rounded-tl-[110px] bg-white lg:rounded-[36px] lg:rounded-tl-[150px]">
          <CiePhoto image={testimonial.photo} sizes="(min-width: 1024px) 584px, 100vw" />
          <div className="cie-testimonial__play-wrap absolute top-[71.6%] left-1/2 -translate-x-1/2 -translate-y-1/2">
            {testimonial.videoHref ? (
              <a href={testimonial.videoHref} target="_blank" rel="noopener noreferrer" aria-label="Play the parent video" className="block rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cie-teal">
                {play}
              </a>
            ) : (
              play
            )}
          </div>
        </div>

        <div className="cie-testimonial__copy">
          <CieEyebrow>{testimonial.eyebrow}</CieEyebrow>
          <blockquote id="cie-testimonial-quote" className="cie-testimonial__quote cie-display mt-4 text-[27px] leading-[1.2] font-extrabold tracking-[-0.035em] text-cie-ink lg:mt-[15px] lg:text-[36px] lg:leading-[43px]">
            {testimonial.quote}
          </blockquote>
          <p className="cie-testimonial__by mt-5 text-[16px] text-cie-body lg:mt-[22px] lg:text-[17px]">
            <span className="font-bold text-cie-ink">{testimonial.name}</span> · {testimonial.meta}
          </p>
          <div className="cie-testimonial__rating mt-6 inline-flex items-center gap-4 rounded-[20px] bg-white py-4 pr-7 pl-6 shadow-cie-soft lg:mt-[32px]">
            <span className="cie-display text-[40px] leading-none font-extrabold tracking-[-0.05em] text-cie-ink">{testimonial.rating.value}</span>
            <span>
              <CieStars className="h-[14px]" />
              <span className="mt-1 block text-[13.5px] font-semibold text-cie-body">{testimonial.rating.text}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
