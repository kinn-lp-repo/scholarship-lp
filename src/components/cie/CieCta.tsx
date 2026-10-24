import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { CieProps } from "./CiePage";
import { CieEnquiryForm } from "./CieEnquiryForm";
import { CbseTrackedLink } from "@/components/cbse/CbseTrackedLink";

export function CieCta({ page, content }: CieProps) {
  const { cta, contact, hero } = content;
  return (
    <section
      id="cie-admissions"
      className="cie-cta relative overflow-hidden bg-cie-ink py-16 lg:py-28"
      style={{ backgroundImage: "radial-gradient(120% 90% at 0% 0%, var(--color-cie-ink-light) 0%, var(--color-cie-ink) 55%)" }}
    >
      <div className="cie-container grid gap-10 xl:grid-cols-[minmax(0,1fr)_612px] xl:gap-14">
        <div className="cie-cta__copy">
          <p className="cie-cta__eyebrow cie-eyebrow bg-white/[0.08] text-cie-mint-300">{cta.eyebrow}</p>
          <h2 className="cie-cta__title cie-h2 mt-4 text-white lg:mt-[15px] lg:leading-[55px]">
            {cta.title}
            <br />
            <span className="text-cie-mint-300">{cta.accent}</span>
          </h2>

          <ol className="cie-cta__steps mt-8 grid gap-3 sm:grid-cols-2 lg:mt-[50px] lg:max-w-[500px] lg:gap-x-[13px] lg:gap-y-3">
            {cta.steps.map((step, i) => (
              <li key={step.title} className="cie-cta__step flex h-[77px] items-center gap-[14px] rounded-[18px] border border-white/10 bg-white/[0.05] px-4 lg:px-[17px]">
                <span className={`cie-cta__step-num cie-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[16px] font-bold bg-cie-teal text-white`} aria-hidden="true">
                  {i + 1}
                </span>
                <span>
                  <span className="cie-cta__step-when cie-display block text-[12px] leading-tight font-extrabold tracking-[0.12em] text-cie-mint-300 uppercase">{step.when}</span>
                  <span className="cie-cta__step-title cie-display mt-0.5 block text-[17px] leading-tight font-bold tracking-[-0.035em] text-white">{step.title}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="cie-cta__actions mt-7 flex flex-wrap gap-3 lg:mt-[29px]">
            {cta.whatsapp && (
              <a href={cta.whatsapp.href} target="_blank" rel="noopener noreferrer" className="cie-cta__whatsapp cie-btn h-14 bg-white px-6 text-[17px] text-cie-ink hover:bg-cie-mint-100">
                <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                {cta.whatsapp.label}
              </a>
            )}
            <CbseTrackedLink track="phone" href={contact.phoneHref} className="cie-cta__call cie-btn h-14 border border-white/35 px-6 text-[17px] text-white hover:bg-white/5">
              <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              {contact.phoneDisplay}
            </CbseTrackedLink>
          </div>

          <a href={contact.mapsHref} target="_blank" rel="noopener noreferrer" className="cie-cta__address mt-6 flex items-start gap-2.5 text-[15px] leading-snug text-white/70 hover:text-white lg:text-[15.5px]">
            <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
            {contact.address}
          </a>
          {cta.email && (
            <a href={cta.email.href} className="cie-cta__email mt-3 flex items-start gap-2.5 text-[15px] leading-snug text-white/70 hover:text-white lg:text-[15.5px]">
              <Mail className="mt-0.5 h-[18px] w-[18px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
              {cta.email.label}
            </a>
          )}
        </div>

        <div className="cie-cta__form">
          <CieEnquiryForm id="cie-cta-form" source="cta" layout="stacked" title={cta.form.title} subtitle={cta.form.subtitle} note={hero.form.note} buttonLabel={content.form.button} fixed={content.form} />
        </div>
      </div>
    </section>
  );
}
