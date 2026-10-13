import type { SectionProps } from "./CbsePage";
import { CbseIconList } from "./CbseIconList";
import { CbsePhoto } from "./CbsePhoto";

/* Desktop gallery sizes from the 1440 frame (arch, rounded rectangle, arch), bottoms aligned. */
const DESKTOP = [
  { shape: "arch", w: 360, h: 420 },
  { shape: "rounded", w: 408, h: 320 },
  { shape: "arch", w: 360, h: 380 },
] as const;

export function CbseCampus({ content }: SectionProps) {
  const { acres: ACRES } = content;
  return (
    <section id="cbse-campus" className="cbse-campus pt-[86px] lg:pt-[137px]">
      <div className="cbse-container">
        <div className="cbse-campus__top grid gap-[60px] lg:grid-cols-[minmax(0,1fr)_624px] lg:items-center lg:gap-10">
          <div className="cbse-campus__intro">
            <p className="cbse-campus__number flex items-end gap-2.5 lg:gap-4">
              <span className="cbse-big-number text-[104px] text-cbse-green lg:text-[150px]">{ACRES.number}</span>
              <span className="cbse-campus__unit cbse-display mb-[-2px] text-[28px] font-semibold tracking-[-0.01em] text-cbse-ink lg:text-[28px]">{ACRES.unit}</span>
            </p>
            <h2 className="cbse-campus__title cbse-h2 mt-[42px] lg:mt-[41px] lg:max-w-[480px]">{ACRES.title}</h2>
            <p className="cbse-campus__body cbse-lead mt-8 lg:mt-[30px] lg:max-w-[450px]">{ACRES.body}</p>
          </div>
          <CbseIconList items={ACRES.items} className="cbse-campus__list" />
        </div>

        {/* Desktop: arch, rounded rectangle, arch */}
        <div className="cbse-campus__gallery hidden items-end gap-5 pt-[74px] pb-[136px] lg:flex">
          {ACRES.gallery.map((photo, i) => (
            <CbsePhoto
              key={photo.pill}
              photo={photo}
              shape={DESKTOP[i].shape}
              className="shrink-0"
              style={{ width: DESKTOP[i].w, height: DESKTOP[i].h }}
              sizes={`${DESKTOP[i].w}px`}
            />
          ))}
        </div>

        {/* Mobile: three narrow arches */}
        <div className="cbse-campus__gallery-mobile grid grid-cols-3 gap-2.5 pt-14 pb-[70px] lg:hidden">
          {ACRES.gallery.map((photo) => (
            <CbsePhoto
              key={photo.pill}
              photo={photo}
              shape="arch"
              className="h-[220px]"
              pillIcon={false}
              pillClassName="inset-x-1.5 bottom-1.5 h-[22px] px-2 text-[10px]"
              sizes="33vw"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
