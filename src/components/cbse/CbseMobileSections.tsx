import { ArrowRight, Mail, Map, Phone, Star } from "lucide-react";
import type { CbseContent } from "@/content/types";
import { CbseArch } from "./CbseArch";
import { CbseFeatureList } from "./CbseFeatureList";
import { CbseGradeRulerMobile } from "./CbseGradeRuler";
import { CbseTrackedLink } from "./CbseTrackedLink";

/* Arch sizes from the 390 frame; widths are fractions so the row scales. */
const GALLERY_SIZES = [
  { w: "48.6%", h: 200 },
  { w: "47.1%", h: 150 },
];
const SPORTS_SIZES = [200, 150, 200];

function Stars() {
  return (
    <span role="img" className="cbse-stars flex gap-1.5 text-cbse-gold" aria-label="Rated 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="cbse-stars__star h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      ))}
    </span>
  );
}

export function CbseMobileSections({ content }: { content: CbseContent }) {
  const { mobileGallery, gradeRuler, trustMobile, pedagogy, campusMobile, sportsMobile, safetyMobile, resultsMobile, testimonialsMobile, ctaMobile, contact } = content;
  return (
    <div className="cbse-mobile lg:hidden">
      {/* Gallery + ruler */}
      <section className="cbse-gallery pt-2 pb-12">
        <div className="cbse-container">
          <div className="cbse-gallery__row flex items-end justify-between gap-4">
            {mobileGallery.map((img, i) => (
              <CbseArch key={img.pill} {...img} showIcon={false} className="cbse-gallery__arch [&_.cbse-pill]:max-w-[132px] [&_.cbse-pill]:px-3 [&_.cbse-pill]:py-2.5 [&_.cbse-pill]:text-xs [&_.cbse-pill]:leading-tight" style={{ width: GALLERY_SIZES[i].w, height: GALLERY_SIZES[i].h }} />
            ))}
          </div>
          <div className="cbse-gallery__ruler mt-3">
            <CbseGradeRulerMobile ruler={gradeRuler} />
          </div>
        </div>
      </section>

      {/* Trust grid */}
      <section className="cbse-trust border-t border-cbse-line py-10">
        <div className="cbse-container">
          <ul className="cbse-trust__list grid grid-cols-2 gap-x-6 gap-y-8">
            {trustMobile.map(({ icon: Icon, title, text }) => (
              <li key={title} className="cbse-trust__item">
                <Icon className="cbse-trust__icon h-7 w-7 text-cbse-green" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="cbse-trust__title cbse-display mt-3 text-lg font-semibold leading-snug tracking-[-0.01em] text-cbse-ink">{title}</h3>
                <p className="cbse-trust__text mt-1.5 text-sm leading-snug text-cbse-body">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pedagogy */}
      <section id="cbse-academics-m" className="cbse-pedagogy bg-cbse-mint-50 pt-14 pb-14">
        <div className="cbse-container">
          <h2 className="cbse-h2">{pedagogy.title}</h2>
          <p className="cbse-lead mt-6">{pedagogy.body}</p>
          <CbseArch {...pedagogy.imageMobile} className="cbse-pedagogy__arch mt-10 h-[300px] w-full rounded-t-[150px]" sizes="100vw" />

          <ol className="cbse-stages mt-14 space-y-6 border-t-2 border-cbse-ink pt-6">
            {pedagogy.stages.map((s, i) => (
              <li key={s.title} className="cbse-stages__item">
                <span aria-hidden="true" className={`cbse-stages__dot block h-2.5 w-2.5 rounded-full ${i === pedagogy.stages.length - 1 ? "bg-cbse-green" : "bg-cbse-gold-soft"}`} />
                <p className="cbse-stages__grades mt-2 text-xs font-semibold text-cbse-body">{s.grades}</p>
                <h3 className="cbse-stages__title cbse-display mt-1 text-lg font-semibold tracking-[-0.01em] text-cbse-ink">{s.title}</h3>
                <p className="cbse-stages__text mt-1.5 text-[13px] leading-relaxed text-cbse-body">{s.text}</p>
              </li>
            ))}
          </ol>

          <ul className="cbse-pedagogy__features mt-12 divide-y divide-cbse-line">
            {pedagogy.featuresMobile.map(({ icon: Icon, title, text }) => (
              <li key={title} className="cbse-pedagogy__feature py-6 first:pt-0">
                <span className="cbse-icon-square">
                  <Icon className="cbse-pedagogy__feature-icon h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="cbse-pedagogy__feature-title cbse-display mt-4 text-xl font-semibold tracking-[-0.01em] text-cbse-ink">{title}</h3>
                <p className="cbse-pedagogy__feature-text mt-2 text-sm leading-relaxed text-cbse-body">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Campus */}
      <section id="cbse-campus-m" className="cbse-campus pt-14 pb-12">
        <div className="cbse-container">
          <h2 className="cbse-h2">{campusMobile.title}</h2>
          <p className="cbse-lead mt-6">{campusMobile.body}</p>
          <CbseArch {...campusMobile.image} className="cbse-campus__arch mt-10 h-[260px] w-full rounded-t-[175px]" sizes="100vw" />
          <div className="cbse-campus__list mt-8">
            <CbseFeatureList items={campusMobile.items} iconStyle="circle-sm" topBorder={false} rowClassName="py-5 first:pt-0" />
          </div>
        </div>
      </section>

      {/* Sports */}
      <section id="cbse-sports-m" className="cbse-sports bg-cbse-mint-50 pt-14 pb-14">
        <div className="cbse-container">
          <h2 className="cbse-h2">{sportsMobile.title}</h2>
          <p className="cbse-lead mt-6">{sportsMobile.body}</p>
          <div className="cbse-sports__gallery mt-10 flex items-end justify-between gap-2.5">
            {sportsMobile.gallery.map((img, i) => (
              <CbseArch key={img.pill} {...img} className="cbse-sports__arch w-[31%] [&_.cbse-pill]:px-3 [&_.cbse-pill]:text-[11px]" style={{ height: SPORTS_SIZES[i] }} />
            ))}
          </div>
          <ul className="cbse-sports__chips mt-10 flex flex-wrap gap-3">
            {sportsMobile.chips.map((c) => (
              <li key={c} className="cbse-chip cbse-chip--mint">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Safety */}
      <section id="cbse-safety-m" className="cbse-safety pt-14 pb-14">
        <div className="cbse-container">
          <h2 className="cbse-h2">{safetyMobile.title}</h2>
          <p className="cbse-lead mt-6">{safetyMobile.body}</p>
          <div className="cbse-safety__list mt-8">
            <CbseFeatureList items={safetyMobile.items} iconStyle="circle-sm" topBorder={false} rowClassName="py-5 first:pt-0" />
          </div>
          <a
            href={contact.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="cbse-safety__map mt-6 flex h-[180px] w-full flex-col items-center justify-center gap-3 rounded-2xl bg-cbse-mint-100 text-[15px] font-semibold text-cbse-green"
          >
            <Map className="cbse-safety__map-icon h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
            {safetyMobile.mapCta}
          </a>
        </div>
      </section>

      {/* Results */}
      <section id="cbse-results-m" className="cbse-results bg-cbse-mint-50 pt-14 pb-12">
        <div className="cbse-container">
          <h2 className="cbse-h2">{resultsMobile.title}</h2>
          <p className="cbse-lead mt-6">{resultsMobile.body}</p>
          <dl className="cbse-results__tiles mt-8 grid grid-cols-2 overflow-hidden rounded-xl border border-cbse-line bg-white">
            {resultsMobile.tiles.map((t, i) => (
              <div key={t.label} className={`cbse-results__tile px-5 py-6 ${i % 2 === 1 ? "border-l border-cbse-line" : ""} ${i >= 2 ? "border-t border-cbse-line" : ""}`}>
                <dt className="cbse-display text-[28px] font-extrabold leading-none tracking-[-0.02em] text-cbse-ink">{t.value}</dt>
                <dd className="cbse-results__tile-label mt-2.5 text-[13px] leading-snug text-cbse-body">{t.label}</dd>
              </div>
            ))}
          </dl>
          <div className="cbse-results__list mt-8">
            <CbseFeatureList items={resultsMobile.items} iconStyle="square" topBorder={false} rowClassName="py-5 first:pt-0" />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="cbse-testimonials-m" className="cbse-testimonials pt-14 pb-14">
        <div className="cbse-container">
          <h2 className="cbse-h2">{testimonialsMobile.title}</h2>
          <p className="cbse-lead mt-6">{testimonialsMobile.body}</p>
          <ul className="cbse-testimonials__cards mt-8 space-y-6">
            {testimonialsMobile.cards.map((c) => (
              <li key={c.name} className="cbse-testimonials__card rounded-2xl bg-cbse-mint-50 p-6">
                <Stars />
                <p className="cbse-testimonials__card-quote mt-5 text-[17px] leading-[1.5] text-cbse-ink">{c.quote}</p>
                <div className="cbse-testimonials__card-author mt-5 flex items-center gap-3">
                  <span className="cbse-testimonials__card-avatar h-10 w-10 shrink-0 rounded-full bg-cbse-mint-200" aria-hidden="true" />
                  <span>
                    <span className="cbse-testimonials__card-name block text-[15px] font-semibold text-cbse-ink">{c.name}</span>
                    <span className="cbse-testimonials__card-meta block text-sm text-cbse-body">{c.meta}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA + footer (full bleed on mobile) */}
      <section id="cbse-cta-m" className="cbse-cta bg-cbse-green-dark pt-10 pb-28 text-white">
        <div className="cbse-container">
          <h2 className="cbse-cta__title cbse-display text-4xl font-extrabold leading-[1.1] tracking-[-0.025em]">{ctaMobile.title}</h2>
          <p className="cbse-cta__body mt-6 text-lg leading-[1.55] text-white/70">{ctaMobile.body}</p>
          <CbseTrackedLink track="apply" href="#cbse-enquire" className="cbse-btn cbse-btn--gold mt-8 w-full">
            {ctaMobile.button}
            <ArrowRight className="cbse-cta__button-icon h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
          </CbseTrackedLink>
          <ul className="cbse-cta__contact mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/85">
            <li className="cbse-cta__contact-item flex items-center gap-2.5">
              <Phone className="cbse-cta__contact-icon h-[18px] w-[18px] text-white" strokeWidth={1.75} aria-hidden="true" />
              <CbseTrackedLink track="phone" href={contact.phoneHref}>{contact.phoneDisplay}</CbseTrackedLink>
            </li>
            <li className="cbse-cta__contact-item flex items-center gap-2.5">
              <Mail className="cbse-cta__contact-icon h-[18px] w-[18px] text-white" strokeWidth={1.75} aria-hidden="true" />
              <CbseTrackedLink track="email" href={`mailto:${contact.email}`}>{contact.email}</CbseTrackedLink>
            </li>
          </ul>
          <div className="cbse-footer mt-8 flex items-center justify-between border-t border-white/10 pt-6 text-xs text-white/70">
            <p>{ctaMobile.copyright}</p>
            <a href="#" className="cbse-footer__privacy hover:text-white">
              {ctaMobile.privacy}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
