import { CirclePlay, User } from "lucide-react";
import type { EyProps } from "./EyPage";
import { EyEyebrow, EyHeadingText, EyPhoto, EyStars, TONE_INK, type Tone } from "./EyShared";

const AVATARS: Tone[] = ["sun", "sky", "rose"];

export function EyParents({ content }: EyProps) {
  const p = content.parents;
  return (
    <section id="ey-parents" className="ey-parents bg-ey-cream py-16 lg:pt-[106px] lg:pb-[104px]">
      <div className="ey-container">
        <header className="mx-auto text-center">
          <EyEyebrow center>{p.eyebrow}</EyEyebrow>
          <EyHeadingText heading={p} className="mt-3 lg:mt-[14px]" />
          <p className="ey-lead mt-3 lg:mt-[17px]">{p.body}</p>
          <div className="ey-parents__rating mx-auto mt-8 inline-flex items-center gap-4 rounded-full bg-white py-3 pr-6 pl-4 shadow-ey-card lg:mt-[37px] lg:pr-[24px]">
            <span className="ey-display flex h-[70px] w-[70px] items-center justify-center rounded-full bg-ey-mint text-[26px] font-medium text-ey-green-dark">{p.rating.value}</span>
            <span className="text-left">
              <EyStars className="h-[15px]" />
              <span className="mt-1.5 block text-[14.5px] font-semibold text-ey-body">{p.rating.text}</span>
            </span>
          </div>
        </header>

        <ul className="ey-parents__cards mt-10 grid gap-5 md:grid-cols-3 lg:mt-10 lg:gap-[22px]">
          {p.cards.map((c, i) => (
            <li key={c.quote} className="ey-parent ey-card rounded-[28px] p-[14px] pb-8">
              <div className="ey-parent__video relative h-[180px] overflow-hidden rounded-[22px] lg:h-[210px]">
                <EyPhoto image={c.poster} sizes="(min-width: 1024px) 347px, 100vw" />
                {c.videoHref ? (
                  <a href={c.videoHref} target="_blank" rel="noopener noreferrer" aria-label="Play parent video" className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-[62px] w-[62px] items-center justify-center rounded-full bg-white text-ey-green">
                      <CirclePlay className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                  </a>
                ) : (
                  <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-[62px] w-[62px] items-center justify-center rounded-full bg-white text-ey-green">
                      <CirclePlay className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                  </span>
                )}
              </div>
              <div className="px-3">
                <EyStars className="mt-7 h-[13px]" />
                <blockquote className="ey-parent__quote ey-display mt-[18px] text-[18px] leading-[29px] text-ey-ink lg:text-[19px]">{c.quote}</blockquote>
                <footer className="mt-5 flex items-center gap-3">
                  <span className={`ey-icon-circle h-10 w-10 ${TONE_INK[AVATARS[i % 3]].circle}`} aria-hidden="true">
                    <User className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <span>
                    <span className="block text-[15px] font-bold text-ey-ink">{c.name}</span>
                    <span className="mt-0.5 block text-[14px] text-ey-body">{c.meta}</span>
                  </span>
                </footer>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
