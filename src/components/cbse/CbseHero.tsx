import { ArrowRight, Phone } from "lucide-react";
import { CBSE_HERO_SLIDES } from "@/lib/cbse-hero-slides";
import type { SectionProps } from "./CbsePage";
import { hasPublicFile, thumbOf } from "@/lib/public-file";
import { CbseEnquiryForm } from "./CbseEnquiryForm";
import { CbseHeroSlider } from "./CbseHeroSlider";
import { CbseTrackedLink } from "./CbseTrackedLink";

export function CbseHero({ content }: SectionProps) {
  const { contact: CONTACT, hero: HERO } = content;
  // Missing files retain the existing hero placeholder rather than breaking the page.
  const slides = CBSE_HERO_SLIDES.map((slide) => ({ ...slide, src: hasPublicFile(slide.src) ? slide.src : undefined, thumb: hasPublicFile(thumbOf(slide.src)) ? thumbOf(slide.src) : undefined }));
  return (
    <CbseHeroSlider slides={slides} form={<CbseEnquiryForm id="cbse-hero-form" source="hero" fixed={content.form} title={content.book.title} subtitle={content.book.subtitle} gridClass="grid-cols-1 sm:grid-cols-2" className="cbse-form--hero" />}>
      <div className="cbse-hero__copy lg:max-w-[620px]">
        <p className="cbse-hero__eyebrow flex min-h-[34px] items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[12px] font-semibold leading-snug lg:inline-flex lg:h-[38px] lg:px-[19px] lg:text-[15px]">
          <span aria-hidden="true" className="cbse-hero__eyebrow-dot h-2.5 w-2.5 shrink-0 rounded-full bg-cbse-gold" />
          {HERO.eyebrow}
        </p>
        <h1 className="cbse-hero__title cbse-h1 mt-[26px] max-w-[300px] text-white lg:mt-7 lg:w-[660px] lg:max-w-none">
          {HERO.titlePlain}
          <span className="cbse-hero__title-accent cbse-serif text-[44px] leading-none text-cbse-gold lg:text-[72px]">{HERO.titleAccent}</span>
        </h1>
        <p className="cbse-hero__body mt-[26px] max-w-[540px] text-[17px] leading-[1.6] text-white/90 lg:mt-3.5 lg:max-w-[540px] lg:text-[20px] lg:leading-[1.55]">{HERO.body}</p>

        <div className="cbse-hero__actions mt-7 flex flex-col gap-3 lg:mt-5 lg:flex-row">
          <CbseTrackedLink track="apply" href="#cbse-enquire" className="cbse-hero__cta cbse-btn cbse-btn--gold">
            {HERO.primary}
            <ArrowRight className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </CbseTrackedLink>
          <CbseTrackedLink track="phone" href={CONTACT.phoneHref} className="cbse-hero__call cbse-btn cbse-btn--ghost flex-row-reverse lg:flex-row">
            {CONTACT.phoneDisplay}
            <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </CbseTrackedLink>
        </div>

        <dl className="cbse-hero__stats mt-7 flex gap-3 lg:mt-6 lg:gap-7">
          {HERO.stats.map((stat) => (
            <div key={stat.label} className="cbse-hero__stat flex-1 border-l-2 border-cbse-gold pl-2.5 lg:flex-none lg:pl-3.5">
              <dt className="cbse-hero__stat-value cbse-display text-[20px] font-bold leading-[1.2] tracking-[-0.01em] lg:text-[28px] lg:leading-[1.25]">{stat.value}</dt>
              <dd className="cbse-hero__stat-label mt-1 text-[11px] leading-[1.4] text-white/80 lg:mt-1.5 lg:text-[14px]">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </CbseHeroSlider>
  );
}
