import { Play, Star } from "lucide-react";
import { MapPin, Mail, Phone } from "lucide-react";
import Image from "next/image";
import type { SectionProps } from "./CbsePage";
import { CbseArch, hasPublicFile } from "./CbseArch";
import { CbseEnquiryForm } from "./CbseEnquiryForm";
import { CbseFeatureList } from "./CbseFeatureList";
import { CbseGradeRulerDesktop } from "./CbseGradeRuler";
import { CbseLogo } from "./CbseLogo";
import { CbseRouteMap } from "./CbseRouteMap";
import { CbseTrackedLink } from "./CbseTrackedLink";

/* Arch sizes are taken from the 1440 frame (width × height in px). */
const CAMPUS_SIZES = [
  { w: 300, h: 340 },
  { w: 220, h: 260 },
  { w: 360, h: 380 },
];
const FACILITY_SIZES = [
  { w: 250, h: 300 },
  { w: 280, h: 220 },
  { w: 250, h: 260 },
];
const SPORTS_SIZES = [
  { w: 220, h: 300 },
  { w: 370, h: 260 },
  { w: 220, h: 320 },
];

function Stars({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <span role="img" className="cbse-stars flex gap-1.5 text-cbse-gold" aria-label="Rated 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={className} strokeWidth={1.75} aria-hidden="true" />
      ))}
    </span>
  );
}

export function CbseDesktopSections({ page, content }: SectionProps) {
  const { campusGallery, gradeRuler, trustDesktop, acres, facilityGallery, pedagogy, sports, safety, results, testimonials, steps, ctaDesktop, contact, footer } = content;
  const hasPoster = hasPublicFile(testimonials.video.src);
  return (
    <div className="cbse-desktop hidden lg:block">
      {/* Campus gallery + aside */}
      <section className="cbse-gallery pt-6 pb-16">
        <div className="cbse-container">
          <div className="cbse-gallery__row flex items-end gap-10">
            {campusGallery.images.map((img, i) => (
              <CbseArch key={img.pill} {...img} className="cbse-gallery__arch shrink-0" style={{ width: CAMPUS_SIZES[i].w, height: CAMPUS_SIZES[i].h }} />
            ))}
            <div className="cbse-gallery__aside min-w-0 pb-10">
              <h2 className="cbse-gallery__aside-title cbse-display text-2xl font-bold leading-tight tracking-[-0.02em] text-cbse-ink">{campusGallery.aside.title}</h2>
              <p className="cbse-gallery__aside-body mt-4 text-[15px] leading-relaxed text-cbse-body">{campusGallery.aside.body}</p>
            </div>
          </div>
          <div className="cbse-gallery__ruler mt-[72px]">
            <CbseGradeRulerDesktop ruler={gradeRuler} />
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="cbse-trust border-y border-cbse-line py-8">
        <div className="cbse-container">
          <ul className="cbse-trust__list mx-auto grid max-w-[1056px] grid-cols-5">
            {trustDesktop.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className={`cbse-trust__item px-6 py-2 ${i > 0 ? "border-l border-cbse-line" : ""}`}>
                <Icon className="cbse-trust__icon h-6 w-6 text-cbse-green" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="cbse-trust__title cbse-display mt-4 text-xl font-semibold leading-snug tracking-[-0.01em] text-cbse-ink">{title}</h3>
                <p className="cbse-trust__text mt-2 text-sm leading-snug text-cbse-body">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Campus size */}
      <section id="cbse-campus" className="cbse-acres pt-11 pb-16">
        <div className="cbse-container grid grid-cols-[400px_1fr] gap-12">
          <div className="cbse-acres__intro">
            <p className="cbse-acres__number flex items-end gap-3">
              <span className="cbse-big-number text-[220px] text-cbse-green">{acres.number}</span>
              <span className="cbse-acres__unit cbse-display mb-6 text-4xl font-semibold text-cbse-ink">{acres.unit}</span>
            </p>
            <h2 className="cbse-acres__title cbse-display mt-5 text-4xl font-bold leading-[1.15] tracking-[-0.02em] text-cbse-ink">{acres.title}</h2>
            <p className="cbse-acres__body mt-6 text-lg leading-[1.6] text-cbse-body">{acres.body}</p>
          </div>
          <div className="cbse-acres__list mt-3">
            <CbseFeatureList items={acres.items} rowClassName="py-7" />
          </div>
        </div>
      </section>

      {/* Facility gallery */}
      <section className="cbse-gallery cbse-gallery--facilities border-b border-cbse-line pb-20">
        <div className="cbse-container">
          <div className="cbse-gallery__row mx-auto flex max-w-[908px] items-end justify-between gap-12">
            {facilityGallery.map((img, i) => (
              <CbseArch key={img.pill} {...img} className="cbse-gallery__arch shrink-0" style={{ width: FACILITY_SIZES[i].w, height: FACILITY_SIZES[i].h }} />
            ))}
          </div>
        </div>
      </section>

      {/* Pedagogy */}
      <section id="cbse-academics" className="cbse-pedagogy bg-cbse-mint-50 pt-[76px] pb-20">
        <div className="cbse-container">
          <div className="cbse-pedagogy__top grid grid-cols-[1fr_385px] items-center gap-16 pr-[94px]">
            <div className="cbse-pedagogy__copy max-w-[660px]">
              <h2 className="cbse-pedagogy__title cbse-h2">{pedagogy.title}</h2>
              <p className="cbse-pedagogy__body mt-8 text-lg leading-[1.6] text-cbse-body">{pedagogy.body}</p>
            </div>
            <CbseArch {...pedagogy.image} pillPosition="center" className="cbse-pedagogy__arch h-[375px] w-[385px]" />
          </div>

          {/* Stages (NEP stages on CBSE; programme-specific elsewhere) */}
          <ol className="cbse-stages relative mt-20 grid gap-6 border-t-2 border-cbse-ink pt-14" style={{ gridTemplateColumns: `repeat(${pedagogy.stages.length}, minmax(0, 1fr))` }}>
            {pedagogy.stages.map((s) => (
              <li key={s.title} className="cbse-stages__item relative">
                <span aria-hidden="true" className="cbse-stages__dot absolute -top-[65px] left-0 h-4 w-4 rounded-full border-2 border-cbse-ink bg-cbse-gold-soft" />
                <p className="cbse-stages__grades text-sm font-semibold text-cbse-green">{s.grades}</p>
                <h3 className="cbse-stages__title cbse-display mt-2 text-2xl font-semibold tracking-[-0.01em] text-cbse-ink">{s.title}</h3>
                <p className="cbse-stages__text mt-3 max-w-[190px] text-[15px] leading-relaxed text-cbse-body">{s.text}</p>
              </li>
            ))}
          </ol>

          {/* Features 2×2 */}
          <ul className="cbse-pedagogy__features mt-16 grid grid-cols-2 border-y border-cbse-line">
            {pedagogy.featuresDesktop.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className={`cbse-pedagogy__feature flex items-start gap-4 py-8 ${i % 2 === 1 ? "border-l border-cbse-line pl-8" : "pr-8"} ${i >= 2 ? "border-t border-cbse-line" : ""}`}>
                <span className="cbse-icon-circle bg-white">
                  <Icon className="cbse-pedagogy__feature-icon h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="cbse-pedagogy__feature-title cbse-h3">{title}</h3>
                  <p className="cbse-pedagogy__feature-text mt-1.5 max-w-[440px] text-[15px] leading-relaxed text-cbse-body">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* Signature programmes */}
          <div className="cbse-programmes mt-16 grid grid-cols-[270px_1fr] gap-6">
            <div className="cbse-programmes__label">
              <h3 className="cbse-display text-xl font-semibold tracking-[-0.01em] text-cbse-ink">{pedagogy.programmes.title}</h3>
              <p className="cbse-programmes__sub mt-1 text-sm text-cbse-body">{pedagogy.programmes.sub}</p>
            </div>
            <ul className="cbse-programmes__chips flex flex-wrap gap-3">
              {pedagogy.programmes.chips.map((c) => (
                <li key={c} className="cbse-chip">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sports */}
      <section id="cbse-sports" className="cbse-sports bg-cbse-green-dark pt-[70px] pb-20 text-white">
        <div className="cbse-container grid grid-cols-[400px_1fr] gap-12">
          <div className="cbse-sports__number">
            <p className="cbse-big-number text-[200px] text-cbse-gold-soft">{sports.number}</p>
            <p className="cbse-sports__unit cbse-display mt-6 max-w-[320px] text-2xl font-semibold leading-snug tracking-[-0.01em]">{sports.unit}</p>
          </div>
          <div className="cbse-sports__copy">
            <p className="cbse-sports__intro text-lg leading-[1.6] text-white/75">{sports.intro}</p>
            <p className="cbse-sports__list cbse-display mt-8 text-4xl font-medium leading-[1.4] tracking-[-0.01em]">{sports.list}</p>
            <dl className="cbse-sports__academies mt-10 grid grid-cols-4 gap-6 border-t border-white/15 pt-8">
              {sports.academies.map((a) => (
                <div key={a.name} className="cbse-sports__academy">
                  <dt className="cbse-sports__academy-name cbse-display text-base font-semibold leading-snug">{a.name}</dt>
                  <dd className="cbse-sports__academy-role mt-1 text-sm text-white/70">{a.role}</dd>
                </div>
              ))}
            </dl>
            <div className="cbse-sports__gallery mt-10 flex items-end justify-between gap-5">
              {sports.gallery.map((img, i) => (
                <CbseArch key={img.pill} {...img} tone="dark" className="cbse-sports__arch shrink-0" style={{ width: SPORTS_SIZES[i].w, height: SPORTS_SIZES[i].h }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Safety & transport */}
      <section id="cbse-safety" className="cbse-safety pt-[88px] pb-24">
        <div className="cbse-container">
          <div className="cbse-safety__head max-w-[1060px]">
            <h2 className="cbse-safety__title cbse-h2">{safety.title}</h2>
            <p className="cbse-safety__body mt-7 text-lg leading-[1.6] text-cbse-body">{safety.body}</p>
          </div>
          <div className="cbse-safety__grid mt-14 grid grid-cols-[512px_1fr] items-center gap-24">
            <CbseFeatureList items={safety.items} rowClassName="py-6" />
            <div className="cbse-map flex flex-col items-center">
              <CbseRouteMap radiusLabel={safety.radiusLabel} />
              <ul className="cbse-map__legend mt-9 flex items-center gap-8">
                {safety.legend.map(({ icon: Icon, label }) => (
                  <li key={label} className="cbse-map__legend-item flex items-center gap-2.5 text-[15px] font-semibold text-cbse-ink">
                    <Icon className="cbse-map__legend-icon h-5 w-5 text-cbse-green" strokeWidth={1.75} aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="cbse-results" className="cbse-results bg-cbse-mint-50 pt-20 pb-16">
        <div className="cbse-container grid grid-cols-[384px_1fr] gap-0">
          <div className="cbse-results__number">
            <p className="cbse-big-number text-[165px] leading-[0.85] text-cbse-green">
              {results.number}
              <br />
              {results.suffix}
            </p>
            <p className="cbse-results__caption mt-8 text-lg text-cbse-body">{results.caption}</p>
          </div>
          <div className="cbse-results__content">
            <h2 className="cbse-results__title cbse-h2 max-w-[760px]">{results.title}</h2>
            <dl className="cbse-results__rows mt-9 divide-y divide-cbse-line border-y border-cbse-line">
              {results.rows.map((row) => (
                <div key={row.label + row.text} className="cbse-results__row grid grid-cols-[184px_1fr] items-center py-4">
                  <dt className="cbse-results__row-label cbse-display text-[32px] font-semibold tracking-[-0.02em] text-cbse-ink">{row.label}</dt>
                  <dd className="cbse-results__row-text text-[15px] font-semibold text-cbse-ink">{row.text}</dd>
                </div>
              ))}
            </dl>
            <ul className="cbse-results__students mt-12 flex justify-between gap-6 px-7">
              {results.students.map((s, i) => (
                <li key={i} className="cbse-results__student flex w-[136px] flex-col items-center text-center">
                  <span className="cbse-results__student-avatar cbse-display flex h-[100px] w-[100px] items-center justify-center rounded-full bg-cbse-mint-200 text-[22px] font-semibold text-cbse-green">{s.initials}</span>
                  <span className="cbse-results__student-name mt-4 text-[15px] font-semibold text-cbse-ink">{s.name}</span>
                  <span className="cbse-results__student-sub mt-0.5 text-[13px] text-cbse-body">{s.sub}</span>
                  <span className="cbse-results__student-score mt-1 text-sm font-semibold text-cbse-ink">{s.score}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="cbse-testimonials" className="cbse-testimonials pt-24 pb-28">
        <div className="cbse-container grid grid-cols-[828px_1fr] gap-12">
          <div className="cbse-testimonials__main">
            <blockquote className="cbse-testimonials__featured">
              <p className="cbse-testimonials__quote cbse-display max-w-[760px] text-4xl font-medium leading-[1.35] tracking-[-0.015em] text-cbse-ink">{testimonials.featured.quote}</p>
              <footer className="cbse-testimonials__author mt-9 flex items-center gap-4">
                <span className="cbse-testimonials__author-avatar cbse-display flex h-[52px] w-[52px] items-center justify-center rounded-xl bg-cbse-mint-200 text-lg font-semibold text-cbse-green">{testimonials.featured.avatar}</span>
                <span>
                  <span className="cbse-testimonials__author-name block text-base font-semibold text-cbse-ink">{testimonials.featured.name}</span>
                  <span className="cbse-testimonials__author-meta mt-0.5 block text-sm text-cbse-body">{testimonials.featured.meta}</span>
                </span>
              </footer>
            </blockquote>
            <div className="cbse-testimonials__video relative mt-8 h-[340px] w-full overflow-hidden rounded-[20px] bg-cbse-mint-200">
              {hasPoster && <Image src={testimonials.video.src} alt={testimonials.video.alt} fill sizes="828px" className="cbse-testimonials__poster object-cover" />}
              <button type="button" aria-label="Play parent video testimonial" className="cbse-testimonials__play group absolute inset-0 flex items-center justify-center focus-visible:outline-none">
                <span className="cbse-testimonials__play-btn flex h-[88px] w-[88px] items-center justify-center rounded-full bg-cbse-gold-soft text-cbse-ink transition-transform group-hover:scale-105">
                  <Play className="cbse-testimonials__play-icon ml-1 h-8 w-8" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </button>
              <span className="cbse-pill absolute bottom-6 left-6">{testimonials.video.caption}</span>
            </div>
          </div>
          <aside className="cbse-testimonials__side pl-9">
            <p className="cbse-testimonials__rating cbse-big-number text-[68px] text-cbse-ink">{testimonials.rating.value}</p>
            <div className="cbse-testimonials__stars-wrap mt-6">
              <Stars />
            </div>
            <p className="cbse-testimonials__rating-source mt-4 text-sm text-cbse-body">{testimonials.rating.source}</p>
            <ul className="cbse-testimonials__more mt-7 divide-y divide-cbse-line border-t border-cbse-line">
              {testimonials.more.map((t) => (
                <li key={t.by} className="cbse-testimonials__more-item py-10">
                  <p className="cbse-testimonials__more-quote text-lg leading-[1.45] text-cbse-ink">{t.quote}</p>
                  <p className="cbse-testimonials__more-by mt-4 text-sm font-semibold text-cbse-ink">{t.by}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Steps */}
      <section id="cbse-steps" className="cbse-steps pb-24">
        <div className="cbse-container">
          <h2 className="cbse-steps__title cbse-h2">{steps.title}</h2>
          <p className="cbse-steps__body mt-6 text-lg text-cbse-body">{steps.body}</p>
          <ol className="cbse-steps__list mt-16 grid grid-cols-4 gap-3 border-t-2 border-cbse-ink pt-5">
            {steps.items.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="cbse-steps__item">
                <span className="cbse-steps__number cbse-display mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-cbse-gold-soft text-base font-bold text-cbse-ink">{i + 1}</span>
                <Icon className="cbse-steps__icon mt-4 h-6 w-6 text-cbse-green" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="cbse-steps__item-title cbse-display mt-5 text-2xl font-semibold tracking-[-0.01em] text-cbse-ink">{title}</h3>
                <p className="cbse-steps__text mt-4 text-base leading-relaxed text-cbse-body">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA card */}
      <section id="cbse-cta" className="cbse-cta pb-20">
        <div className="cbse-container">
          <div className="cbse-cta__card grid grid-cols-[1fr_548px] gap-16 rounded-[40px] bg-cbse-green-dark px-20 py-20 text-white">
            <div className="cbse-cta__copy pt-2">
              <h2 className="cbse-cta__title cbse-display max-w-[520px] text-[56px] font-bold leading-[1.08] tracking-[-0.03em]">{ctaDesktop.title}</h2>
              <p className="cbse-cta__body mt-9 max-w-[460px] text-lg leading-[1.6] text-white/80">{ctaDesktop.body}</p>
              <div className="cbse-cta__actions mt-9 flex flex-nowrap items-center gap-4">
                <CbseTrackedLink track="phone" href={contact.phoneHref} className="cbse-btn cbse-btn--primary h-[46px] px-5 text-[15px]">
                  <Phone className="cbse-cta__call-icon h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  {ctaDesktop.call}
                </CbseTrackedLink>
              </div>
              <ul className="cbse-cta__contact mt-10 space-y-4 text-[15px] leading-snug text-white/85">
                <li className="cbse-cta__contact-item flex items-start gap-3.5">
                  <MapPin className="cbse-cta__contact-icon mt-0.5 h-5 w-5 shrink-0 text-cbse-gold-soft" strokeWidth={1.75} aria-hidden="true" />
                  <span className="cbse-cta__address max-w-[440px]">{contact.address}</span>
                </li>
                <li className="cbse-cta__contact-item flex items-start gap-3.5">
                  <Phone className="cbse-cta__contact-icon mt-0.5 h-5 w-5 shrink-0 text-cbse-gold-soft" strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    <CbseTrackedLink track="phone" href={contact.phoneHref} className="cbse-cta__contact-link hover:text-white">
                      {contact.phoneDisplay}
                    </CbseTrackedLink>
                    {contact.phone2Display ? `, ${contact.phone2Display}` : null}
                  </span>
                </li>
                <li className="cbse-cta__contact-item flex items-start gap-3.5">
                  <Mail className="cbse-cta__contact-icon mt-0.5 h-5 w-5 shrink-0 text-cbse-gold-soft" strokeWidth={1.75} aria-hidden="true" />
                  <CbseTrackedLink track="email" href={`mailto:${contact.email}`} className="cbse-cta__contact-link hover:text-white">
                    {contact.email}
                  </CbseTrackedLink>
                </li>
              </ul>
            </div>
            <div className="cbse-cta__form">
              <CbseEnquiryForm id="cbse-cta-form" source="cta" title={ctaDesktop.form.title} subtitle={ctaDesktop.form.subtitle} />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="cbse-footer pt-4 pb-20">
        <div className="cbse-container flex items-center justify-between gap-8">
          <CbseLogo school={page.school} />
          <p className="cbse-footer__text text-[15px] text-cbse-body">{footer.text}</p>
        </div>
      </footer>
    </div>
  );
}
