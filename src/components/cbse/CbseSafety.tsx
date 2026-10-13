import type { SectionProps } from "./CbsePage";
import { CbseIconList } from "./CbseIconList";
import { CbseRouteMap } from "./CbseRouteMap";

export function CbseSafety({ content }: SectionProps) {
  const { safety: SAFETY } = content;
  return (
    <section id="cbse-safety" className="cbse-safety pt-[74px] pb-[70px] lg:pt-[140px] lg:pb-[136px]">
      <div className="cbse-container">
        <div className="cbse-safety__head">
          <h2 className="cbse-safety__title cbse-h2 lg:max-w-[980px]">{SAFETY.title}</h2>
          <p className="cbse-safety__body cbse-lead mt-[34px] lg:mt-[31px]">{SAFETY.body}</p>
        </div>
        <div className="cbse-safety__grid mt-[58px] grid gap-14 lg:mt-[69px] lg:grid-cols-[544px_544px] lg:justify-between lg:gap-10">
          <CbseIconList items={SAFETY.items} className="cbse-safety__list lg:self-start" />
          <div className="cbse-map lg:-mt-[16px]">
            <div className="cbse-map__frame overflow-hidden max-lg:rounded-[46%]">
              <CbseRouteMap label={SAFETY.radiusLabel} />
            </div>
            {/* Desktop legend: three columns under the map */}
            <ul className="cbse-map__legend mt-9 hidden grid-cols-3 gap-6 lg:grid">
              {SAFETY.legend.map(({ icon: Icon, label }) => (
                <li key={label} className="cbse-map__legend-item text-[13px] leading-[1.55] font-semibold text-cbse-ink">
                  <Icon className="cbse-map__legend-icon mb-3 h-[22px] w-[22px] text-cbse-green" strokeWidth={1.5} aria-hidden="true" />
                  <span className="block max-w-[160px]">{label}</span>
                </li>
              ))}
            </ul>
            {/* Mobile legend: stacked */}
            <ul className="cbse-map__legend-mobile mt-6 grid gap-3.5 lg:hidden">
              {SAFETY.legend.map(({ iconMobile: Icon, labelMobile }) => (
                <li key={labelMobile} className="flex items-center gap-3.5 text-[14px] font-semibold text-cbse-ink">
                  <Icon className="h-[18px] w-[18px] text-cbse-green" strokeWidth={1.75} aria-hidden="true" />
                  {labelMobile}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
