import { ArrowDown, ArrowRight, Check, Star, Users } from "lucide-react";
import type { CieContent, CieProgramme } from "@/content/types";
import { CieEyebrow, CieHeading } from "./CieShared";

function ProgrammeCard({ p, dark }: { p: CieProgramme; dark: boolean }) {
  return (
    <article
      className={`cie-programme rounded-[28px] px-[22px] pt-6 pb-7 lg:rounded-[32px] lg:px-8 lg:pt-8 lg:pb-[30px] ${
        dark ? "cie-programme--dark bg-cie-ink text-white" : "cie-programme--light border-[1.5px] border-cie-mint-300 text-cie-ink"
      }`}
      style={dark ? { backgroundImage: "linear-gradient(160deg, var(--color-cie-ink-light) 0%, var(--color-cie-ink) 60%)" } : { backgroundImage: "linear-gradient(160deg, #e9fcf8 0%, #d4f6ee 100%)" }}
    >
      <div className={`cie-programme__head flex gap-3 ${dark ? "flex-col items-start lg:flex-row lg:items-center lg:justify-between" : "items-center justify-between"}`}>
        <p className={`cie-programme__tag cie-display text-[13px] font-semibold tracking-[0.14em] uppercase lg:text-[13.5px] ${dark ? "text-cie-yellow" : "text-cie-teal"}`}>{p.tag}</p>
        <p
          className={`cie-programme__grades cie-display inline-flex h-[34px] shrink-0 items-center rounded-full px-3.5 text-[14px] font-bold lg:text-[14.5px] ${dark ? "bg-cie-yellow text-cie-ink" : "bg-cie-ink text-white"}`}
        >
          {p.grades}
        </p>
      </div>
      <h3 className={`cie-programme__title cie-display mt-5 text-[25px] leading-[1.1] font-bold tracking-[-0.035em] lg:mt-[22px] lg:text-[30px] ${dark ? "text-white" : "text-cie-ink"}`}>{p.title}</h3>
      <p className={`cie-programme__focus mt-3 text-[15.5px] leading-[26px] lg:mt-3.5 lg:text-[15.5px] ${dark ? "text-white/80" : "text-cie-body"}`}>
        <strong className={`font-bold ${dark ? "text-cie-yellow" : "text-cie-ink"}`}>Focus:</strong> {p.focus}
      </p>
      <ul className={`cie-programme__items mt-5 space-y-[14px] border-t pt-[22px] lg:mt-[22px] lg:space-y-[18px] ${dark ? "border-white/15" : "border-cie-mint-300/70"}`}>
        {p.items.map((item) => (
          <li key={item.title} className="cie-programme__item flex items-start gap-3">
            <span className={`mt-px flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full ${dark ? "bg-cie-yellow text-cie-ink" : "bg-cie-teal text-white"}`} aria-hidden="true">
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
            <div>
              <p className={`cie-programme__item-title cie-display text-[16.5px] leading-[22px] font-bold tracking-[-0.02em] ${dark ? "text-white" : "text-cie-ink"}`}>{item.title}</p>
              <p className={`cie-programme__item-text mt-0.5 text-[14px] leading-[24px] lg:text-[13.5px] ${dark ? "text-white/75" : "text-cie-body"}`}>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className={`cie-programme__ideal mt-6 flex items-start gap-2.5 text-[14px] leading-[25px] font-bold lg:mt-[26px] lg:text-[13.5px] ${dark ? "text-white" : "text-cie-ink"}`}>
        <Star className={`mt-1 h-4 w-4 shrink-0 ${dark ? "fill-cie-yellow text-cie-yellow" : "fill-cie-teal text-cie-teal"}`} strokeWidth={1.5} aria-hidden="true" />
        {p.ideal}
      </p>
    </article>
  );
}

/** IIT Foundation (Grades VI–X) and Integrated JEE & NEET (XI–XII), linked by a "Next step" arrow. */
export function CieCompetitive({ content }: { content: CieContent }) {
  const c = content.competitive;
  if (!c) return null;
  const [foundation, integrated] = c.programmes;
  return (
    <section id="cie-competitive" className="cie-competitive bg-white pt-16 pb-16 lg:pt-[72px] lg:pb-[78px]">
      <div className="cie-container">
        <header className="cie-competitive__header mx-auto max-w-[960px] text-center">
          <CieEyebrow>{c.eyebrow}</CieEyebrow>
          <CieHeading heading={c} className="mt-4 lg:mt-[15px]" />
          <p className="cie-competitive__body cie-lead mx-auto mt-4 max-w-[560px] lg:mt-[17px]">{c.body}</p>
        </header>

        <div className="cie-competitive__cards mt-9 grid items-stretch lg:mt-[54px] lg:grid-cols-[minmax(0,1fr)_93px_minmax(0,1fr)]">
          <ProgrammeCard p={foundation} dark={false} />
          <div className="cie-competitive__next flex items-center justify-center gap-3 py-4 lg:flex-col lg:gap-[13px] lg:py-0" aria-hidden="true">
            <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-cie-red text-white shadow-cie-red lg:h-[44px] lg:w-[44px]">
              <ArrowRight className="hidden h-5 w-5 lg:block" strokeWidth={2} />
              <ArrowDown className="h-5 w-5 lg:hidden" strokeWidth={2} />
            </span>
            <span className="cie-display text-[12px] font-bold tracking-[0.14em] text-cie-body uppercase">{c.next}</span>
          </div>
          <ProgrammeCard p={integrated} dark />
        </div>

        <p className="cie-competitive__note mt-10 flex items-center justify-center gap-3 text-center text-[16px] leading-[26px] font-bold text-cie-body lg:mt-[56px] lg:text-[15.5px]">
          <Users className="h-[18px] w-[18px] shrink-0 text-cie-teal" strokeWidth={1.75} aria-hidden="true" />
          {c.note}
        </p>
      </div>
    </section>
  );
}
