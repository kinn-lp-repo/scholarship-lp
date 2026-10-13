import type { SectionProps } from "./CbsePage";
import { CbsePhoto } from "./CbsePhoto";

export function CbsePedagogy({ content }: SectionProps) {
  const { pedagogy: PEDAGOGY } = content;
  return (
    <section id="cbse-academics" className="cbse-pedagogy bg-cbse-mint-50 pt-[84px] pb-[70px] lg:pt-[136px] lg:pb-[137px]">
      <div className="cbse-container">
        <div className="cbse-pedagogy__top grid gap-14 lg:grid-cols-[minmax(0,1fr)_436px] lg:items-center lg:gap-16">
          <div className="cbse-pedagogy__copy">
            <h2 className="cbse-pedagogy__title cbse-h2 lg:max-w-[640px]">{PEDAGOGY.title}</h2>
            <p className="cbse-pedagogy__body cbse-lead mt-7 lg:mt-[34px] lg:max-w-[660px]">{PEDAGOGY.body}</p>
          </div>
          <CbsePhoto photo={PEDAGOGY.image} shape="arch" className="h-[360px] w-full" sizes="(min-width: 1024px) 436px, 100vw" pillClassName="bottom-4 left-4 max-lg:bottom-1.5 max-lg:left-1.5 max-lg:h-[30px] max-lg:px-3 max-lg:text-[12px] max-lg:[&_svg]:hidden" />
        </div>

        {/* NEP stages: gold dots on a dark rule */}
        <ol className="cbse-stages mt-[56px] grid gap-y-[38px] border-t-2 border-cbse-ink pt-[26px] max-lg:border-t-0 max-lg:pt-0 lg:mt-[72px] lg:grid-cols-4 lg:gap-x-8 lg:pt-[29px]">
          {PEDAGOGY.stages.map((s, i) => (
            <li key={s.title} className={`cbse-stages__item relative ${i === 0 ? "max-lg:border-t-2 max-lg:border-cbse-ink" : ""}`}>
              {/* Desktop: only the lower half of each dot shows under the rule; mobile: a full dot opens each stage. */}
              <span aria-hidden="true" className="cbse-stages__dot absolute top-0 left-0 h-[18px] w-[18px] rounded-full border-2 border-cbse-ink bg-cbse-gold lg:hidden" />
              <span aria-hidden="true" className="cbse-stages__dot cbse-stages__dot--half absolute -top-[29px] left-0 hidden h-[7px] w-3.5 overflow-hidden lg:block">
                <span className="absolute -top-[7px] left-0 h-3.5 w-3.5 rounded-full border-2 border-cbse-ink bg-cbse-gold" />
              </span>
              <p className="cbse-stages__grades text-[13px] font-semibold text-cbse-green max-lg:pt-[30px]">{s.grades}</p>
              <h3 className="cbse-stages__title cbse-display mt-[14px] text-[22px] font-bold leading-[1.2] tracking-[-0.005em] text-cbse-ink lg:mt-3 lg:text-[22px]">{s.title}</h3>
              <p className="cbse-stages__text cbse-text mt-3 lg:mt-3.5 lg:max-w-[266px]">{s.text}</p>
            </li>
          ))}
        </ol>

        {/* Teaching approach, two columns on desktop */}
        <ul className="cbse-pedagogy__features mt-[54px] grid border-t border-cbse-line lg:mt-12 lg:grid-cols-2 lg:gap-x-[18px]">
          {PEDAGOGY.features.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className={`cbse-pedagogy__feature flex items-start gap-7 border-b border-cbse-line py-[26px] lg:gap-5 lg:pt-[25px] lg:pb-[83px] ${i >= 2 ? "lg:border-b-0" : ""}`}>
              <Icon className="cbse-pedagogy__feature-icon mt-0.5 h-6 w-6 shrink-0 text-cbse-green" strokeWidth={1.5} aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="cbse-pedagogy__feature-title cbse-h3 text-[22px] lg:text-[19px]">{title}</h3>
                <p className="cbse-pedagogy__feature-text cbse-text mt-2.5 lg:mt-1.5">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* Signature programmes */}
        <div className="cbse-programmes mt-[50px] grid gap-6 lg:mt-0 lg:grid-cols-[256px_1fr] lg:gap-0 lg:border-t lg:border-cbse-line lg:pt-7">
          <div className="cbse-programmes__label">
            <h3 className="cbse-display text-[20px] font-bold tracking-[-0.005em] text-cbse-ink lg:text-[17px]">{PEDAGOGY.programmes.title}</h3>
            <p className="cbse-programmes__sub mt-1.5 text-[14px] text-cbse-body lg:mt-1 lg:text-[13px]">{PEDAGOGY.programmes.sub}</p>
          </div>
          <ul className="cbse-programmes__chips flex flex-wrap gap-x-2.5 gap-y-3">
            {PEDAGOGY.programmes.chips.map((c) => (
              <li key={c} className="cbse-chip">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
