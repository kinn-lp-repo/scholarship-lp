import Image from "next/image";
import { ArrowRight, Calendar, Plus } from "lucide-react";
import type { CieProps } from "./CiePage";
import { CiePhoto, CieStars } from "./CieShared";
import { CieEnquiryForm } from "./CieEnquiryForm";
import { CbseTrackedLink } from "@/components/cbse/CbseTrackedLink";
import { hasPublicFile } from "@/lib/public-file";

/* Wave edges traced from the 1440 frame (y in hero coordinates). */
const WAVE_LIGHT =
  "M0 490 C22.5 485.5 83.3 466.2 135 463 C186.7 459.8 227.5 464.2 310 471 C392.5 477.8 521.7 504.8 630 504 C738.3 503.2 850 480 960 466 C1070 452 1210 421.7 1290 420 C1370 418.3 1415 450 1440 456 V1160 H0 Z";
const WAVE_MINT =
  "M0 606 C20 602.6 65 586.8 120 585.5 C175 584.2 235.8 591.4 330 598 C424.2 604.6 573.3 626 685 625 C796.7 624 899.2 604 1000 592 C1100.8 580 1216.7 554.3 1290 553 C1363.3 551.7 1415 578.8 1440 584 V1160 H0 Z";
const WAVE_YELLOW =
  "M0 722 C22.5 719.3 60 705.7 135 706 C210 706.3 339.2 721 450 724 C560.8 727 713.3 727.8 800 724 C886.7 720.2 921.7 708.3 970 701 C1018.3 693.7 1050 685.2 1090 680 C1130 674.8 1171.7 670.2 1210 670 C1248.3 669.8 1281.7 673.7 1320 679 C1358.3 684.3 1420 698.2 1440 702 V1160 H0 Z";

const STAT_BORDERS = ["border-cie-mint-300", "border-cie-yellow", "border-cie-aqua", "border-cie-salmon"];

export function CieHero({ page, content }: CieProps) {
  const { hero } = content;
  return (
    <section id="cie-hero" className="cie-hero relative overflow-hidden bg-cie-paper">
      {/* 36px grid behind the copy */}
      <div
        aria-hidden="true"
        className="cie-hero__grid absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(to right, var(--color-cie-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--color-cie-grid) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="cie-hero__top relative">
        {/* Light mint and mint waves, rising behind the stats and the photo */}
        <svg aria-hidden="true" viewBox="0 400 1440 420" preserveAspectRatio="none" className="cie-hero__waves absolute inset-x-0 -bottom-[116px] h-[300px] w-full lg:h-[420px]">
          <path d={WAVE_LIGHT} fill="var(--color-cie-mint-200)" />
          <path d={WAVE_MINT} fill="var(--color-cie-mint-300)" />
        </svg>

        <div className="cie-container cie-hero__inner relative grid gap-12 pt-8 pb-12 xl:grid-cols-[minmax(0,1fr)_544px] xl:gap-x-[96px] lg:pt-[88px] lg:pb-12">
          <div className="cie-hero__copy">
            <p className="cie-hero__eyebrow cie-display inline-flex h-[34px] items-center gap-3 rounded-full bg-white pr-4 pl-4 text-[13px] font-semibold text-cie-ink shadow-cie-pill lg:text-[14.5px]">
              <span aria-hidden="true" className="cie-hero__eyebrow-dot h-2 w-2 shrink-0 rounded-full bg-cie-red" />
              {hero.eyebrow}
            </p>
            <h1 className="cie-hero__title cie-h1 mt-5 text-cie-ink lg:mt-[19px]">
              {hero.title[0]}
              <br />
              <span className="cie-accent">{hero.title[1]}</span>
            </h1>
            <p className="cie-hero__body cie-lead mt-5 max-w-[530px] lg:mt-[18px]">{hero.body}</p>

            <div className="cie-hero__actions mt-7 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap lg:mt-[30px] lg:gap-3">
              <CbseTrackedLink track="apply" href="#cie-enquire" className="cie-hero__primary cie-btn cie-btn--red h-14 text-[17px] sm:h-[54px] sm:text-base">
                {hero.primaryCta}
                <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
              </CbseTrackedLink>
              <CbseTrackedLink track="apply" href="#cie-admissions" className="cie-hero__secondary cie-btn cie-btn--mint h-14 px-[26px] text-[17px] sm:h-[54px] sm:text-base">
                <Calendar className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                {hero.secondaryCta}
              </CbseTrackedLink>
            </div>

            <dl className="cie-hero__stats mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:mt-[34px]">
              {hero.stats.map((stat, i) => (
                <div key={stat.label} className={`cie-hero__stat flex min-h-[100px] flex-col rounded-[20px] border-t-[5px] bg-white px-[14px] pt-2.5 pb-3 ${STAT_BORDERS[i % 4]}`}>
                  <dt className="cie-hero__stat-value cie-display order-1 text-[28px] leading-[34px] font-bold tracking-[-0.045em] text-cie-ink">{stat.value}</dt>
                  <dd className="cie-hero__stat-label order-2 mt-px text-[13.5px] leading-[17px] text-cie-body">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="cie-hero__media relative mx-auto mb-8 flex w-full max-w-[544px] flex-col lg:block xl:mx-0 xl:-mt-8 xl:mb-0">
            <div className="cie-hero__photo relative order-1 aspect-[354/290] overflow-hidden rounded-[32px] bg-cie-mint-100 lg:aspect-[544/600] lg:rounded-[40px]">
              <CiePhoto image={hero.photo} sizes="(min-width: 1024px) 544px, 100vw" priority />
            </div>

            <p className="cie-hero__badge cie-display absolute top-3 left-3 inline-flex h-[34px] items-center gap-2 rounded-full bg-white pr-3.5 pl-2 text-[13px] font-semibold text-cie-ink shadow-cie-pill lg:top-6 lg:left-[30px] lg:h-[38px] lg:gap-2.5 lg:pr-[18px] lg:pl-2.5 lg:text-[15.5px]">
              <span aria-hidden="true" className="cie-hero__badge-dot flex h-4 w-4 items-center justify-center rounded-full bg-[#d1f9e3] lg:h-5 lg:w-5">
                <span className="h-2 w-2 rounded-full bg-[#1fb36b] lg:h-2.5 lg:w-2.5" />
              </span>
              {hero.photoBadge}
            </p>

            <div className="cie-hero__rating relative order-3 mt-3.5 flex items-center gap-4 rounded-[24px] bg-white px-5 py-[18px] shadow-cie-card lg:absolute lg:mt-0 lg:top-[359px] lg:-right-[14px] lg:h-[91px] lg:min-w-[289px] lg:gap-[18px] lg:rounded-[22px] lg:pr-5 lg:pl-6">
              <div className="cie-hero__avatars flex items-center" aria-hidden="true">
                {hero.rating.avatars.map((a) => (
                  <span key={a.src} className="cie-hero__avatar relative -mr-0.5 h-[22px] w-[22px] overflow-hidden rounded-full bg-cie-mint-100 lg:mr-[3px] lg:h-6 lg:w-6">
                    {hasPublicFile(a.src) && <Image src={a.src} alt="" fill sizes="24px" className="object-cover" />}
                  </span>
                ))}
                <span className="cie-hero__avatar-more ml-1 flex h-[26px] w-[26px] items-center justify-center rounded-full bg-cie-ink text-white/60 lg:ml-0 lg:h-[30px] lg:w-[30px]">
                  <Plus className="h-3 w-3" strokeWidth={2} />
                </span>
              </div>
              <div className="cie-hero__rating-text">
                <CieStars className="h-4 lg:h-[13px]" />
                <p className="cie-hero__rating-title cie-display mt-0.5 text-[17px] whitespace-nowrap leading-tight font-bold tracking-[-0.02em] text-cie-ink lg:mt-[3px] lg:text-[18px]">{hero.rating.title}</p>
                <p className="cie-hero__rating-sub mt-0.5 text-[12px] whitespace-nowrap text-cie-body lg:mt-1 lg:text-[13.5px]">{hero.rating.text}</p>
              </div>
            </div>

            <div className="cie-hero__visit relative order-2 mt-3.5 rounded-[24px] bg-white p-[18px] shadow-cie-card lg:absolute lg:mt-0 lg:w-[330px] lg:top-[430px] lg:-left-10 lg:h-[126px] lg:rounded-3xl lg:px-[18px] lg:pt-[18px] lg:pb-4">
              <div className="flex items-start gap-3 lg:gap-3">
                <span className="cie-hero__visit-icon cie-icon-tile cie-tone--yellow h-11 w-11 rounded-xl text-cie-ink" aria-hidden="true">
                  <Calendar className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="pt-0.5">
                  <p className="cie-hero__visit-title cie-display text-[16px] leading-tight font-bold tracking-[-0.02em] text-cie-ink lg:text-[17px]">{hero.visit.title}</p>
                  <p className="cie-hero__visit-text mt-1 text-[12.5px] text-cie-body lg:text-[13px]">{hero.visit.text}</p>
                </div>
              </div>
              <div className="cie-hero__visit-row mt-3 flex items-center gap-2 lg:mt-[11px]">
                {hero.visit.slots.map((slot) => (
                  <CbseTrackedLink
                    key={slot}
                    track="apply"
                    href="#cie-enquire"
                    className="cie-hero__slot cie-display inline-flex h-[30px] items-center rounded-full bg-cie-mint-100 px-3 text-[13px] font-semibold text-cie-teal hover:bg-cie-mint-200 lg:px-[11px] lg:text-[13.5px]"
                  >
                    {slot}
                  </CbseTrackedLink>
                ))}
                <CbseTrackedLink track="apply" href="#cie-enquire" className="cie-hero__visit-cta cie-display ml-auto inline-flex items-center gap-1 text-[13.5px] font-semibold text-cie-red hover:text-cie-red-dark lg:text-[14px]">
                  {hero.visit.cta}
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </CbseTrackedLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="cie-enquire" className="cie-hero__form relative pb-14 lg:pb-[72px]">
        {/* Yellow wave behind the form card: the traced edge, then a solid fill */}
        <svg aria-hidden="true" viewBox="0 660 1440 84" preserveAspectRatio="none" className="cie-hero__yellow-edge absolute inset-x-0 -top-11 h-[84px] w-full">
          <path d={WAVE_YELLOW} fill="var(--color-cie-yellow-200)" />
        </svg>
        <div aria-hidden="true" className="cie-hero__yellow absolute inset-x-0 top-10 bottom-0 bg-cie-yellow-200" />
        <div className="cie-container relative">
          <CieEnquiryForm id="cie-hero-form" source="hero" layout="wide" title={hero.form.title} subtitle={hero.form.subtitle} note={hero.form.note} fixed={content.form} />
        </div>
      </div>
    </section>
  );
}
