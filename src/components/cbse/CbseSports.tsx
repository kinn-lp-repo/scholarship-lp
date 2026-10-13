import type { SectionProps } from "./CbsePage";
import { CbsePhoto } from "./CbsePhoto";

/* Desktop gallery sizes from the 1440 frame (arch, rounded rectangle, arch), bottoms aligned. */
const DESKTOP = [
  { shape: "arch", w: 316, h: 360 },
  { shape: "rounded", w: 496, h: 280 },
  { shape: "arch", w: 316, h: 400 },
] as const;

export function CbseSports({ content }: SectionProps) {
  const { sports: SPORTS } = content;
  return (
    <section id="cbse-sports" className="cbse-sports bg-cbse-green-dark pt-[76px] pb-[74px] text-white lg:pt-[152px] lg:pb-[134px]">
      <div className="cbse-container">
        <div className="cbse-sports__top grid gap-[58px] lg:grid-cols-[minmax(0,1fr)_504px] lg:items-end lg:gap-16">
          <div className="cbse-sports__intro">
            <p className="cbse-big-number text-[96px] text-cbse-gold lg:text-[150px]">{SPORTS.number}</p>
            <h2 className="cbse-sports__title cbse-h2 mt-[38px] text-white lg:mt-8 lg:max-w-[540px]">{SPORTS.title}</h2>
          </div>
          <p className="cbse-sports__body cbse-lead text-white/80 lg:mb-[3px]">{SPORTS.intro}</p>
        </div>

        <p className="cbse-sports__list cbse-display mt-[60px] text-[24px] leading-[1.5] font-medium tracking-[-0.005em] lg:mt-[57px] lg:text-[26px] lg:leading-[42px]">
          {SPORTS.list.map((s, i) => (
            <span key={s}>
              {s}
              {i < SPORTS.list.length - 1 && <span aria-hidden="true">{" / "}</span>}
            </span>
          ))}
        </p>

        <dl className="cbse-sports__academies mt-[60px] grid gap-y-8 border-t border-white/15 pt-[26px] lg:mt-[55px] lg:grid-cols-4 lg:gap-x-6 lg:pt-[27px]">
          {SPORTS.academies.map((a) => (
            <div key={a.name} className="cbse-sports__academy">
              <dt className="cbse-sports__academy-name cbse-display text-[19px] font-bold leading-[1.3] lg:text-[19px]">{a.name}</dt>
              <dd className="cbse-sports__academy-role mt-1.5 text-[14px] text-white/75 lg:mt-2">{a.role}</dd>
            </div>
          ))}
        </dl>

        <div className="cbse-sports__gallery hidden items-end justify-between gap-5 pt-[52px] lg:flex">
          {SPORTS.gallery.map((photo, i) => (
            <CbsePhoto key={photo.pill} photo={photo} shape={DESKTOP[i].shape} className="shrink-0" style={{ width: DESKTOP[i].w, height: DESKTOP[i].h }} sizes={`${DESKTOP[i].w}px`} />
          ))}
        </div>

        <div className="cbse-sports__gallery-mobile grid grid-cols-3 gap-2.5 pt-14 lg:hidden">
          {SPORTS.gallery.map((photo) => (
            <CbsePhoto key={photo.pill} photo={photo} shape="arch" className="h-[220px]" pillIcon={false} pillClassName="inset-x-1.5 bottom-1.5 h-[22px] px-2 text-[10px]" sizes="33vw" />
          ))}
        </div>
      </div>
    </section>
  );
}
