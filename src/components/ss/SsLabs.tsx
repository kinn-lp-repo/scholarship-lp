import Image from "next/image";
import { SsSectionHead, type SsSectionProps } from "./SsShared";
import { SsCarousel } from "./SsCarousel";

/** "Labs where theory meets practice.": the labs as a swipe row. */
export function SsLabs({ content }: SsSectionProps) {
  const { labs } = content;
  return (
    <section id="ss-labs" className="ss-labs bg-ss-cream">
      <div className="ss-container ss-labs__inner pt-16 pb-16 lg:pt-[120px] lg:pb-[120px]">
        <SsSectionHead tone="red" eyebrow={labs.eyebrow} title={labs.title} intro={labs.intro} />
        <div className="mt-10 lg:mt-[56px]">
          <SsCarousel label={labs.swipe} labelClass="text-ss-red-text" arrowClass="border-ss-ink/40 text-ss-ink hover:bg-white">
            {labs.labs.map((lab) => (
              <li key={lab.title} className="w-[300px] shrink-0 snap-start bg-white lg:w-[434px]">
                <div className="relative h-[220px] lg:h-[340px]">
                  <Image src={lab.photo.src} alt={lab.photo.alt} fill sizes="434px" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="ss-h3">{lab.title}</h3>
                  <p className="ss-text mt-2">{lab.text}</p>
                </div>
              </li>
            ))}
          </SsCarousel>
        </div>
      </div>
    </section>
  );
}
