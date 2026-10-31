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

          </div>
        </div>
      </div>
    </section>
  );
}
