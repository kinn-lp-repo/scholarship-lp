import { ArrowDown, ArrowRight, ShieldCheck } from "lucide-react";
import type { CbseProgramme } from "@/content/types";
import type { SectionProps } from "./CbsePage";
import { CbsePhoto } from "./CbsePhoto";

type Programme = CbseProgramme;

function ProgrammeCard({ p, dark }: { p: Programme; dark: boolean }) {
  const TagIcon = p.tagIcon;
  return (
    <article
      className={`cbse-programme rounded-[28px] px-5 pt-5 pb-6 lg:px-9 lg:pt-9 lg:pb-[30px] ${dark ? "cbse-programme--dark bg-cbse-green-dark text-white" : "cbse-programme--light border border-cbse-mint-300 bg-cbse-mint-100"}`}
    >
      <div className={`cbse-programme__head flex flex-wrap items-center gap-x-3 gap-y-3 lg:justify-between ${dark ? "max-lg:flex-col max-lg:items-start" : ""}`}>
        <p
          className={`cbse-programme__tag inline-flex h-[30px] items-center gap-2 rounded-full px-3 text-[13px] font-semibold lg:h-9 lg:px-3.5 lg:text-[14px] ${dark ? "bg-cbse-gold text-cbse-ink" : "bg-white text-cbse-ink"}`}
        >
          <TagIcon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          {p.tag}
        </p>
        <p className={`cbse-programme__grades text-[13px] font-semibold lg:text-[15px] ${dark ? "text-cbse-gold" : "text-cbse-green"}`}>{p.grades}</p>
      </div>
      <h3 className="cbse-programme__title cbse-display mt-[26px] text-[26px] font-bold leading-[1.15] tracking-[-0.01em] lg:mt-6 lg:text-[30px] lg:leading-[1.2]">{p.title}</h3>
      <p className={`cbse-programme__body mt-[26px] text-[15px] leading-[1.75] lg:mt-6 lg:text-[17px] lg:leading-[28px] ${dark ? "text-white/85" : "text-cbse-body"}`}>{p.body}</p>
      <ul className={`cbse-programme__items mt-6 divide-y border-y ${dark ? "divide-white/15 border-white/15" : "divide-cbse-line border-cbse-line"}`}>
        {p.items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="cbse-programme__item flex items-start gap-4 py-[18px] lg:gap-[18px] lg:py-[21px]">
            <span className={`cbse-programme__icon flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] lg:h-12 lg:w-12 ${dark ? "bg-white/8 text-cbse-gold" : "bg-white text-cbse-green"}`}>
              <Icon className="h-5 w-5 lg:h-[22px] lg:w-[22px]" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h4 className="cbse-programme__item-title cbse-display text-[17px] font-bold leading-[1.3] tracking-[-0.005em] lg:text-[19px]">{title}</h4>
              <p className={`cbse-programme__item-text mt-1.5 text-[15px] leading-[1.6] ${dark ? "text-white/80" : "text-cbse-body"}`}>{text}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="cbse-programme__ideal mt-6 text-[15px] leading-[1.7] font-semibold lg:mt-[30px] lg:leading-[25px]">{p.ideal}</p>
    </article>
  );
}

export function CbseCompetitive({ content }: SectionProps) {
  const { competitive: COMPETITIVE } = content;
  if (!COMPETITIVE) return null;
  const [foundation, integrated] = COMPETITIVE.programmes;
  return (
    <section id="cbse-competitive" className="cbse-competitive pt-[72px] pb-[76px] lg:pt-[136px] lg:pb-[136px]">
      <div className="cbse-container">
        <div className="cbse-competitive__top grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-center lg:gap-16">
          <div className="cbse-competitive__copy">
            <p className="cbse-badge">{COMPETITIVE.eyebrow}</p>
            <h2 className="cbse-competitive__title cbse-h2 mt-6 lg:mt-7 lg:max-w-[700px]">{COMPETITIVE.title}</h2>
            <p className="cbse-competitive__body cbse-lead mt-6 lg:mt-[23px] lg:max-w-[720px]">{COMPETITIVE.body}</p>
          </div>
          <CbsePhoto
            photo={COMPETITIVE.image}
            className="h-[200px] w-full lg:h-[240px]"
            sizes="(min-width: 1024px) 380px, 100vw"
            pillClassName="bottom-2.5 left-2.5 right-2.5 lg:right-auto lg:bottom-4 lg:left-4 max-lg:h-[26px] max-lg:px-2 max-lg:text-[11px] max-lg:[&_svg]:hidden"
            pillIcon
          />
        </div>

        <div className="cbse-competitive__cards mt-14 grid items-start gap-0 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_92px_minmax(0,1fr)]">
          <div className="lg:mt-[7px]">
            <ProgrammeCard p={foundation} dark={false} />
          </div>
          <div className="cbse-competitive__next relative flex flex-col items-center py-4 lg:self-center lg:py-0" aria-hidden="true">
            <span className="absolute top-1/2 left-0 hidden h-px w-full -translate-y-[17px] bg-[#c9d1cc] lg:block" />
            <span className="relative flex h-14 w-14 items-center justify-center rounded-full border-[6px] border-white bg-cbse-gold text-cbse-ink lg:h-[68px] lg:w-[68px]">
              <ArrowRight className="hidden h-6 w-6 lg:block" strokeWidth={2} />
              <ArrowDown className="h-6 w-6 lg:hidden" strokeWidth={2} />
            </span>
            <span className="cbse-competitive__next-label mt-2 hidden text-[11px] font-bold tracking-[0.14em] text-cbse-green uppercase lg:block">{COMPETITIVE.next}</span>
          </div>
          <ProgrammeCard p={integrated} dark />
        </div>

        <p className="cbse-competitive__note mt-10 flex items-start gap-3.5 text-[15px] leading-[1.6] text-cbse-body lg:mt-[58px] lg:items-center lg:justify-center lg:gap-3 lg:text-[15px]">
          <ShieldCheck className="h-5 w-5 shrink-0 text-cbse-green max-lg:mt-0.5 lg:h-[22px] lg:w-[22px]" strokeWidth={1.5} aria-hidden="true" />
          {COMPETITIVE.note}
        </p>
      </div>
    </section>
  );
}
