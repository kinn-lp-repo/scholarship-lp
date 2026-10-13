import type { SectionProps } from "./CbsePage";

export function CbseSteps({ content }: SectionProps) {
  const { steps: STEPS } = content;
  return (
    <section id="cbse-steps" className="cbse-steps pt-[44px] pb-[60px] lg:pt-[42px] lg:pb-[140px]">
      <div className="cbse-container">
        <h2 className="cbse-steps__title cbse-h2">{STEPS.title}</h2>
        <p className="cbse-steps__body cbse-lead mt-[28px] lg:mt-[21px]">{STEPS.body}</p>
        <ol className="cbse-steps__list mt-[56px] grid gap-y-[34px] border-t-2 border-cbse-ink max-lg:border-t lg:mt-16 lg:grid-cols-4 lg:border-t-[1.5px]">
          {STEPS.items.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="cbse-steps__item lg:pr-7">
              <span className="cbse-steps__number cbse-display flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-cbse-gold text-[15px] font-bold text-cbse-ink max-lg:mt-0 max-lg:translate-y-0 max-lg:first:mt-0 lg:h-[30px] lg:w-[30px] lg:text-[14px]">
                {i + 1}
              </span>
              <Icon className="cbse-steps__icon mt-[18px] h-6 w-6 text-cbse-green lg:mt-1.5" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="cbse-steps__item-title cbse-display mt-[22px] text-[22px] font-bold leading-[1.25] tracking-[-0.005em] text-cbse-ink lg:mt-3.5 lg:text-[20px]">{title}</h3>
              <p className="cbse-steps__text cbse-text mt-3.5 lg:mt-[13px]">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
