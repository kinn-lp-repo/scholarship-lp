import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CbseTrackedLink } from "@/components/cbse/CbseTrackedLink";
import { SsEyebrow, type SsSectionProps } from "./SsShared";

/** The red "Grade XI admissions" band: a counselling session and the scholarship checker. */
export function SsCounsel({ content }: SsSectionProps) {
  const { counsel } = content;
  return (
    <section id="ss-counsel" className="ss-counsel relative overflow-hidden bg-ss-red-band text-white">
      <Image src={counsel.photo.src} alt="" fill sizes="100vw" className="object-cover opacity-50 mix-blend-luminosity" aria-hidden="true" />
      <div className="ss-counsel__tint absolute inset-0" aria-hidden="true" />
      <div className="ss-container ss-counsel__inner relative grid gap-10 py-16 lg:grid-cols-[minmax(0,760px)_352px] lg:items-center lg:justify-between lg:py-[124px]">
        <div className="ss-counsel__copy">
          <SsEyebrow tone="gold">{counsel.eyebrow}</SsEyebrow>
          <h2 className="ss-h2 ss-h2--light mt-5">{counsel.title}</h2>
          <p className="mt-6 text-[17px] leading-[1.6] text-white/90">{counsel.body}</p>
        </div>
        <div className="ss-counsel__actions flex flex-col gap-3">
          <CbseTrackedLink track="apply" href={counsel.primary.href} className="ss-btn ss-btn--white">
            {counsel.primary.label}
            <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </CbseTrackedLink>
          <a href={counsel.secondary.href} className="ss-btn ss-btn--outline">
            {counsel.secondary.label}
          </a>
        </div>
      </div>
    </section>
  );
}
