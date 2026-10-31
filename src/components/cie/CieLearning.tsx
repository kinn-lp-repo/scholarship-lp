import type { CieContent } from "@/content/types";
import { CieEyebrow, CieHeading, CiePhoto, toneAt } from "./CieShared";

export function CieLearning({ content }: { content: CieContent }) {
  const { learning } = content;
  return (
    <section id="cie-learning" className="cie-learning bg-cie-mint-50 py-16 lg:pt-[113px] lg:pb-[114px]">
      <div className="cie-container">
        <CieEyebrow>{learning.eyebrow}</CieEyebrow>
        <CieHeading heading={learning} className="mt-4 lg:mt-[15px]" />

        <div className="cie-learning__cards mt-8 grid gap-5 md:grid-cols-3 lg:mt-[50px]">
          {learning.cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <article key={card.title} className="cie-learning__card cie-card overflow-hidden">
                <div className="cie-learning__photo relative h-[210px] lg:h-[230px]">
                  <CiePhoto image={card.photo} sizes="(min-width: 768px) 376px, 100vw" />
                </div>
                <div className="cie-learning__body px-[26px] pt-[26px] pb-[26px]">
                  <span className={`cie-learning__icon cie-icon-tile cie-tone--${toneAt(i === 2 ? 3 : i)} h-[46px] w-[46px] rounded-xl`} aria-hidden="true">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="cie-learning__title cie-display mt-3 text-[23px] leading-[30px] font-extrabold tracking-[-0.035em] text-cie-ink lg:text-2xl">{card.title}</h3>
                  <p className="cie-learning__text mt-[7px] text-[16px] leading-[28px] tracking-[-0.01em] text-cie-body lg:text-[17px]">{card.text}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="cie-learning__traits cie-card mt-6 px-5 pt-6 pb-6 lg:mt-10 lg:px-[30px] lg:pt-6 lg:pb-7">
          <h3 className="cie-learning__traits-title cie-display text-center text-[20px] leading-[28px] font-extrabold tracking-[-0.035em] text-cie-ink lg:text-[22px]">
            {learning.traits.title} <span className="cie-accent">{learning.traits.accent}</span>
          </h3>
          <ul className="cie-learning__traits-list mt-5 flex flex-wrap justify-center gap-[11px] lg:mt-[27px]">
            {learning.traits.items.map((item, i) => {
              const Icon = item.icon;
              const tone = toneAt(i);
              return (
                <li key={item.label} className={`cie-learning__trait cie-tone--${tone} cie-display inline-flex h-[47px] items-center gap-2.5 rounded-full pr-[18px] pl-2 text-[15px] font-semibold text-cie-ink`}>
                  <span className="cie-learning__trait-icon flex h-8 w-8 items-center justify-center rounded-full bg-white" aria-hidden="true">
                    <Icon className={`h-4 w-4 cie-tone--${tone} bg-transparent`} strokeWidth={1.75} />
                  </span>
                  {item.label}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
