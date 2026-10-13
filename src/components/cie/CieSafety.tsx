import type { CieContent } from "@/content/types";
import { CieEyebrow, CieHeading } from "./CieShared";
import { CieBusMap } from "./CieBusMap";

const CARD_TONES = ["bg-cie-mint-100 text-cie-teal", "bg-cie-blush text-cie-red", "bg-cie-cream text-cie-gold", "bg-cie-sky text-cie-sky-ink"];

export function CieSafety({ content }: { content: CieContent }) {
  const { safety } = content;
  const { buses } = safety;
  return (
    <section id="cie-safety" className="cie-safety bg-white py-16 lg:pt-[113px] lg:pb-[113px]">
      <div className="cie-container grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="cie-safety__copy">
          <CieEyebrow>{safety.eyebrow}</CieEyebrow>
          <CieHeading heading={safety} className="mt-4 max-w-[560px] lg:mt-[15px]" />
          <ul className="cie-safety__items mt-8 grid grid-cols-2 gap-3 lg:mt-[50px] lg:gap-[14px]">
            {safety.items.map((item, i) => {
              const Icon = item.icon;
              const tone = CARD_TONES[i % 4];
              return (
                <li key={item.label} className={`cie-safety__item flex min-h-[116px] flex-col justify-between rounded-[22px] p-4 lg:min-h-[126px] lg:rounded-3xl lg:px-[22px] lg:pt-[22px] lg:pb-5 ${tone.split(" ")[0]}`}>
                  <span className={`cie-safety__icon flex h-10 w-10 items-center justify-center rounded-xl bg-white lg:h-[46px] lg:w-[46px] ${tone.split(" ")[1]}`} aria-hidden="true">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="cie-safety__label cie-display mt-4 text-[17px] leading-tight font-semibold tracking-[-0.03em] text-cie-ink lg:text-[20px]">{item.label}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="cie-safety__buses rounded-[28px] bg-cie-ink px-5 pt-6 pb-5 lg:mt-[23px] lg:self-start lg:rounded-[36px] lg:px-7 lg:pt-[25px] lg:pb-7">
          <div className="cie-safety__buses-head flex items-start gap-4 lg:gap-[22px]">
            <p className="cie-safety__buses-value cie-display text-[48px] leading-[1] font-extrabold tracking-[-0.05em] text-cie-yellow lg:text-[66px]">{buses.value}</p>
            <div className="pt-1 lg:pt-[6px]">
              <p className="cie-safety__buses-title cie-display text-[20px] leading-tight font-bold tracking-[-0.03em] text-white lg:text-[24px]">{buses.title}</p>
              <p className="cie-safety__buses-text mt-1 text-[14px] text-white/70 lg:text-[15.5px]">{buses.text}</p>
            </div>
          </div>

          <div className="cie-safety__map relative mt-4 lg:mt-[19px]">
            <CieBusMap buses={buses} />
            <div className="cie-safety__route absolute right-[4%] bottom-[7%] min-w-[150px] rounded-2xl bg-white px-3 pt-2.5 pb-3 shadow-cie-card lg:bottom-[7.3%] lg:min-w-[190px] lg:px-[18px] lg:pt-[14px] lg:pb-[16px]">
              <p className="cie-safety__route-name text-[11px] font-semibold text-cie-body lg:text-[12.5px]">{buses.route}</p>
              <p className="cie-safety__route-eta mt-0.5 flex items-baseline gap-1.5 whitespace-nowrap">
                <span className="cie-display text-[22px] leading-none font-extrabold tracking-[-0.02em] text-cie-ink lg:text-[30px]">{buses.eta}</span>
                <span className="text-[11px] text-cie-body lg:text-[13px]">{buses.etaUnit}</span>
              </p>
              <div className="cie-safety__route-progress relative mt-2.5 flex items-center justify-between lg:mt-[14px]" aria-hidden="true">
                <span className="absolute inset-x-1 top-1/2 h-[3px] -translate-y-1/2 bg-cie-mint-100" />
                <span className="absolute top-1/2 left-1 h-[3px] w-1/2 -translate-y-1/2 bg-cie-aqua" />
                <span className="relative h-2 w-2 rounded-full bg-cie-aqua" />
                <span className="relative h-2 w-2 rounded-full bg-cie-aqua" />
                <span className="relative h-[18px] w-[18px] rounded-full border-[2.5px] border-cie-ink bg-cie-yellow" />
                <span className="relative h-2 w-2 rounded-full bg-cie-mint-100" />
                <span className="relative h-2 w-2 rounded-full bg-cie-mint-100" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
