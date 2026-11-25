import Image from "next/image";
import { SsSectionHead, type SsSectionProps } from "./SsShared";
import { SsCarousel } from "./SsCarousel";

/** "Results that open doors.": four headline numbers and the toppers' swipe row, on navy. */
export function SsResults({ content }: SsSectionProps) {
  const { results } = content;
  return (
    <section id="ss-results" className="ss-results relative overflow-hidden bg-ss-navy text-white">
      {/* The file's faint laurel line art, top right. */}
      <svg viewBox="0 0 320 560" className="absolute top-[120px] right-0 hidden h-[560px] w-auto text-white/[0.08] lg:block" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M300 10c-120 90-200 230-200 400 0 60 10 110 30 150" />
        <path d="M250 60c-30 10-50 40-50 70 30-5 50-35 50-70zM210 130c-30 10-50 40-50 70 30-5 50-35 50-70zM180 210c-30 10-50 40-50 70 30-5 50-35 50-70zM165 300c-30 10-50 40-50 70 30-5 50-35 50-70zM165 390c-30 10-50 40-50 70 30-5 50-35 50-70zM290 90c-5 30 10 60 40 70 5-30-10-60-40-70zM250 170c-5 30 10 60 40 70 5-30-10-60-40-70zM225 260c-5 30 10 60 40 70 5-30-10-60-40-70zM215 350c-5 30 10 60 40 70 5-30-10-60-40-70z" />
      </svg>
      <div className="ss-container ss-results__inner relative pt-16 pb-16 lg:pt-[118px] lg:pb-[110px]">
        <SsSectionHead tone="gold" light eyebrow={results.eyebrow} title={results.title} intro={results.intro} />
        <dl className="ss-results__stats mt-10 grid grid-cols-2 gap-y-8 border-t border-white/15 pt-8 lg:mt-[58px] lg:grid-cols-4 lg:gap-0 lg:pt-10 lg:divide-x lg:divide-white/15">
          {results.stats.map((s) => (
            <div key={s.label} className="lg:px-7 lg:first:pl-0 lg:last:pr-0">
              <dt className="ss-display break-words text-[16px] leading-tight font-extrabold tracking-[-0.02em] text-ss-gold lg:text-[20px]">{s.value}</dt>
              <dd className="mt-3 text-[15px] text-white/80 lg:text-[17px]">{s.label}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-14 lg:mt-[70px]">
          <SsCarousel label={results.toppersLabel} labelClass="text-ss-gold-light" arrowClass="border-white/40 text-white hover:bg-white/10">
            {results.toppers.map((t, i) => (
              <li key={i} className="ss-topper w-[256px] shrink-0 snap-start lg:w-[277px]">
                <div className="relative h-[205px] overflow-hidden">
                  <Image src={t.photo.src} alt={t.photo.alt} fill sizes="277px" className="object-cover" />
                  <span className="absolute bottom-3 left-3 bg-ss-ink/85 px-2.5 py-1 text-[12px] font-semibold text-white">{results.photoTag}</span>
                </div>
                <p className="mt-4 text-[17px] font-bold text-white">{t.name}</p>
                <p className="mt-1 text-[14px] text-white/75">{t.label}</p>
                <p className={`ss-display mt-3 font-bold text-ss-gold ${t.stat.length > 14 ? "text-[18px] leading-tight" : "text-[26px] leading-none"}`}>{t.stat}</p>
              </li>
            ))}
          </SsCarousel>
        </div>
      </div>
    </section>
  );
}
