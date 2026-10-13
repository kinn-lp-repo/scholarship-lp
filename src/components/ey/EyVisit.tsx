import { Phone } from "lucide-react";
import type { EyProps } from "./EyPage";
import { Doodle } from "./EyDoodles";
import { EyEnquiryForm } from "./EyEnquiryForm";
import { EyEyebrow, EyHeadingText } from "./EyShared";
import { CbseTrackedLink } from "@/components/cbse/CbseTrackedLink";

/** "Come and see us play": the visit CTA with the full enquiry form. The design's "WhatsApp us" button is left out on purpose. */
export function EyVisit({ content }: EyProps) {
  const v = content.visit;
  return (
    <section id="ey-visit" className="ey-visit bg-white pt-16 pb-16 lg:pt-[210px] lg:pb-[143px]">
      <div className="ey-container">
        <div
          className="ey-visit__card relative grid gap-10 rounded-[32px] px-5 pt-10 pb-6 lg:grid-cols-[minmax(0,1fr)_570px] lg:gap-x-[70px] lg:rounded-[48px] lg:pt-16 lg:pr-16 lg:pb-16 lg:pl-16"
          style={{ background: "linear-gradient(160deg, #d3f3e0 0%, #bceace 100%)" }}
        >
          <Doodle name="sun" className="absolute -top-8 right-4 h-[64px] w-[64px] lg:right-[39px] lg:h-[78px] lg:w-[78px]" />
          <div className="ey-visit__copy lg:pt-2.5">
            <EyEyebrow>{v.eyebrow}</EyEyebrow>
            <EyHeadingText heading={v} className="mt-3 lg:mt-[10px] lg:max-w-[420px]" />
            <p className="ey-lead mt-3 max-w-[420px] lg:mt-[17px]">{v.body}</p>
            <ul className="ey-visit__points mt-7 space-y-3.5 lg:mt-[43px]">
              {v.points.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-4 text-[16px] text-ey-ink lg:text-[17px]">
                  <span className="ey-icon-circle h-[42px] w-[42px] bg-white text-ey-green" aria-hidden="true">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
            <div className="ey-visit__actions mt-8 flex flex-wrap gap-3 lg:mt-[30px]">
              <CbseTrackedLink track="phone" href={content.contact.phoneHref} className="ey-visit__call ey-btn ey-btn--white px-[30px] text-[17px]">
                <Phone className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                {v.call}
              </CbseTrackedLink>
            </div>
          </div>
          <div className="ey-visit__form lg:-mt-0">
            <EyEnquiryForm id="ey-visit-form" source="cta" layout="visit" title={v.form.title} subtitle={v.form.subtitle} button={v.form.button} note={v.form.note} form={content.form} />
          </div>
        </div>
      </div>
    </section>
  );
}
