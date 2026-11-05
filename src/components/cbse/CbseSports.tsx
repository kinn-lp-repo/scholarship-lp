import type { SectionProps } from "./CbsePage";
import { CbseSportsSlider } from "./CbseSportsSlider";

export function CbseSports({ content }: SectionProps) {
  const { sports: SPORTS } = content;
  return (
    <section id="cbse-sports" className="cbse-sports bg-cbse-green-dark pt-[76px] pb-[74px] text-white lg:pt-[152px] lg:pb-[134px]">
      <div className="cbse-container">
        <div className="cbse-sports__top grid gap-[58px] lg:grid-cols-[minmax(0,1fr)_504px] lg:items-start lg:gap-16">
          <div className="cbse-sports__intro lg:sticky lg:top-[104px] lg:self-start">
            <p className="cbse-big-number text-[96px] text-cbse-gold lg:text-[150px]">{SPORTS.number}</p>
            <h2 className="cbse-sports__title cbse-h2 mt-[38px] text-white lg:mt-8 lg:max-w-[540px]">{SPORTS.title}</h2>
          </div>
          <div>
          <p className="cbse-sports__body cbse-lead text-white/80">{SPORTS.intro}</p>

        <p className="cbse-sports__list cbse-display mt-[60px] text-[24px] leading-[1.5] font-medium tracking-[-0.005em] lg:mt-[57px] lg:text-[26px] lg:leading-[42px]">
          {SPORTS.list.map((s, i) => (
            <span key={s}>
              {s}
              {i < SPORTS.list.length - 1 && <span aria-hidden="true">{" / "}</span>}
            </span>
          ))}
        </p>

        <dl className="cbse-sports__academies mt-[60px] grid gap-y-8 border-t border-white/15 pt-[26px] lg:mt-[55px] lg:grid-cols-2 lg:gap-x-6 lg:pt-[27px]">
          {SPORTS.academies.map((a) => (
            <div key={a.name} className="cbse-sports__academy">
              <dt className="cbse-sports__academy-name cbse-display text-[19px] font-bold leading-[1.3] lg:text-[19px]">{a.name}</dt>
              <dd className="cbse-sports__academy-role mt-1.5 text-[14px] text-white/75 lg:mt-2">{a.role}</dd>
            </div>
          ))}
        </dl>
          </div>
        </div>

        <CbseSportsSlider photos={SPORTS.gallery.map(({ src, alt, pill }) => ({ src, alt, pill }))} />
      </div>
    </section>
  );
}
