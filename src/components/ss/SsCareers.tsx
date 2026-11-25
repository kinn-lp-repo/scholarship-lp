import Image from "next/image";
import { SsEyebrow, type SsSectionProps } from "./SsShared";

/** "A careers cell for what comes after Grade XII.": the numbered list beside the photo and the navy pathways panel. */
export function SsCareers({ content }: SsSectionProps) {
  const { careers } = content;
  return (
    <section id="ss-careers" className="ss-careers bg-white">
      <div className="ss-container ss-careers__inner grid gap-12 pt-16 pb-16 lg:grid-cols-[540px_540px] lg:justify-between lg:gap-20 lg:pt-[120px] lg:pb-[120px]">
        <div className="ss-careers__copy">
          <SsEyebrow tone="red">{careers.eyebrow}</SsEyebrow>
          <h2 className="ss-h2 mt-5">{careers.title}</h2>
          <p className="ss-lead mt-6">{careers.body}</p>
          <ol className="ss-careers__list mt-9 border-t border-ss-line-light">
            {careers.items.map((it, i) => (
              <li key={it.title} className="grid grid-cols-[72px_minmax(0,1fr)] border-b border-ss-line-light py-6">
                <span className="ss-display text-[24px] leading-none font-bold text-ss-gold">0{i + 1}</span>
                <div>
                  <h3 className="text-[17px] font-bold text-ss-ink">{it.title}</h3>
                  <p className="ss-text mt-1.5">{it.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="ss-careers__visual relative lg:pt-[72px]">
          <div className="relative h-[320px] lg:ml-auto lg:h-[525px] lg:w-[540px]">
            <Image src={careers.photo.src} alt={careers.photo.alt} fill sizes="(min-width: 1024px) 540px, 100vw" quality={90} className="object-cover" />
          </div>
          <div className="ss-careers__pathways bg-ss-navy p-6 text-white lg:absolute lg:bottom-[62px] lg:left-[-40px] lg:w-[540px] lg:p-7">
            <p className="ss-caps text-ss-gold-light">{careers.pathwaysLabel}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {careers.pathways.map((p) => (
                <li key={p} className="border border-white/25 px-3 py-2 text-[14px] font-semibold">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
