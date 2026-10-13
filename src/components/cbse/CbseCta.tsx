import { Mail, MapPin, Phone } from "lucide-react";
import type { SectionProps } from "./CbsePage";
import { CbseEnquiryForm } from "./CbseEnquiryForm";
import { CbseTrackedLink } from "./CbseTrackedLink";

export function CbseCta({ content }: SectionProps) {
  const { contact: CONTACT, cta: CTA } = content;
  return (
    <section id="cbse-cta" className="cbse-cta pb-[74px] lg:pb-[137px]">
      <div className="cbse-container">
        <div className="cbse-cta__card grid gap-[70px] rounded-[24px] bg-cbse-green-dark px-[22px] pt-9 pb-[36px] text-white lg:grid-cols-[minmax(0,1fr)_562px] lg:gap-10 lg:rounded-[64px] lg:px-16 lg:py-16">
          <div className="cbse-cta__copy min-w-0">
            <h2 className="cbse-cta__title cbse-h2 text-white lg:max-w-[440px]">{CTA.title}</h2>
            <p className="cbse-cta__body mt-8 text-[17px] leading-[1.6] text-white/85 lg:mt-[21px] lg:max-w-[440px] lg:text-[17px] lg:leading-[28px]">{CTA.body}</p>
            <div className="cbse-cta__actions mt-8 flex flex-col items-start gap-3 lg:mt-7">
              <CbseTrackedLink track="phone" href={CONTACT.phoneHref} className="cbse-cta__call cbse-btn cbse-btn--ghost max-lg:flex-row-reverse lg:px-7">
                {CTA.call}
                <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </CbseTrackedLink>
            </div>
            <ul className="cbse-cta__contact mt-9 space-y-5 [overflow-wrap:anywhere] text-[15px] leading-[1.65] text-white/85 lg:mt-[30px] lg:space-y-[22px] lg:leading-[25px]">
              <li className="cbse-cta__contact-item flex items-start gap-3.5">
                <MapPin className="cbse-cta__contact-icon mt-0.5 h-5 w-5 shrink-0 text-cbse-gold" strokeWidth={1.75} aria-hidden="true" />
                <span className="cbse-cta__address max-w-[400px]">{CONTACT.address}</span>
              </li>
              <li className="cbse-cta__contact-item flex items-start gap-3.5">
                <Phone className="cbse-cta__contact-icon mt-0.5 h-5 w-5 shrink-0 text-cbse-gold" strokeWidth={1.75} aria-hidden="true" />
                <span>
                  <CbseTrackedLink track="phone" href={CONTACT.phoneHref} className="cbse-cta__contact-link hover:text-white">
                    {CONTACT.phoneDisplay}
                  </CbseTrackedLink>
                  , {CONTACT.phone2Display}
                </span>
              </li>
              <li className="cbse-cta__contact-item flex items-start gap-3.5">
                <Mail className="cbse-cta__contact-icon mt-0.5 h-5 w-5 shrink-0 text-cbse-gold" strokeWidth={1.75} aria-hidden="true" />
                <CbseTrackedLink track="email" href={`mailto:${CONTACT.email}`} className="cbse-cta__contact-link hover:text-white">
                  {CONTACT.email}
                </CbseTrackedLink>
              </li>
            </ul>
          </div>
          <div className="cbse-cta__form text-cbse-ink">
            <CbseEnquiryForm id="cbse-cta-form" source="cta" fixed={content.form} title={CTA.form.title} subtitle={CTA.form.subtitle} gridClass="grid-cols-1 lg:grid-cols-2" className="cbse-form--cta" />
          </div>
        </div>
      </div>
    </section>
  );
}
