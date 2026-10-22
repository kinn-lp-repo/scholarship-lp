import type { CbseContent } from "@/content/types";
import type { CSSProperties } from "react";
import type { SectionProps } from "./CbsePage";
import { CbseEnquiryForm } from "./CbseEnquiryForm";

const span = (n: number) => ({ gridColumn: `span ${n} / span ${n}` });
const BAND = ["bg-cbse-mint-100", "bg-cbse-mint-200", "bg-cbse-mint-300", "bg-cbse-sand"];

/** NEP stages over Grades 1 to 10: tinted bands under a dark rule, ticks and grade numbers. */
function GradeRuler({ ruler: GRADE_RULER }: { ruler: CbseContent["gradeRuler"] }) {
  /* One column per grade, so the ruler fits any grade range (stage spans must add up to the number of grades). */
  const columns = { gridTemplateColumns: `repeat(${GRADE_RULER.grades.length}, minmax(0, 1fr))` };
  const mobileWidth = Math.max(512, GRADE_RULER.grades.length * 64);
  const mobileScale = { "--ruler-mobile-width": `${mobileWidth}px` } as CSSProperties;
  const last = GRADE_RULER.grades.length - 1;
  return (
    <div className="cbse-ruler -mx-5 snap-x snap-mandatory overflow-x-auto px-5 pb-3 touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0">
      <div className="w-[var(--ruler-mobile-width)] snap-start lg:w-full" style={mobileScale}>
        <ol className="cbse-ruler__stages grid border-t-2 border-cbse-ink" style={columns}>
          {GRADE_RULER.stages.map((s, i) => (
            <li key={s.label} className={`cbse-ruler__stage flex h-[26px] items-center justify-center text-[11px] font-semibold text-cbse-green lg:h-6 lg:text-[13px] ${BAND[i]}`} style={span(s.span)}>
              {s.label}
            </li>
          ))}
        </ol>
        <ol className="cbse-ruler__grades grid" style={columns} aria-label="Grades">
          {GRADE_RULER.grades.map((g, i) => (
            <li key={g} className="cbse-ruler__grade flex flex-col items-center">
              <span aria-hidden="true" className="cbse-ruler__tick h-3 w-px bg-cbse-ink lg:mt-0" />
              <span className={`cbse-ruler__grade-label mt-2.5 text-[12px] lg:mt-[11px] lg:text-[13px] ${i === 0 || i === last ? "font-semibold text-cbse-ink" : "text-cbse-body"}`}>{g}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** "Book your child's seat" form card, the grade ruler and the trust bar, directly under the hero. */
export function CbseBook({ content }: SectionProps) {
  const { book: BOOK, gradeRuler: GRADE_RULER, trust: TRUST, form } = content;
  const last = GRADE_RULER.grades.length - 1;
  return (
    <>
      <section id="cbse-enquire" className="cbse-book pt-10 lg:pt-[47px]">
        <div className="cbse-container">
          <CbseEnquiryForm
            id="cbse-hero-form"
            source="hero"
            fixed={form}
            title={BOOK.title}
            subtitle={BOOK.subtitle}
            gridClass="grid-cols-1 lg:grid-cols-4"
            className="cbse-form--book"
            submitInGrid
            headerExtra={
              <p className="cbse-book__badge mt-5 inline-flex h-[37px] items-center gap-2 self-start rounded-full bg-cbse-mint-100 px-3.5 text-[14px] font-semibold text-cbse-green lg:absolute lg:top-[32px] lg:right-8 lg:mt-0 lg:h-[34px] lg:text-[14px]">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#1f9d55]" />
                {BOOK.badge}
              </p>
            }
          />
        </div>
      </section>

      <section className="cbse-grades border-b border-cbse-line pt-10 pb-6 lg:pt-[88px] lg:pb-[23px]" aria-label={`${GRADE_RULER.grades[0]} to ${GRADE_RULER.grades[last]} across the NEP stages`}>
        <div className="cbse-container">
          <GradeRuler ruler={GRADE_RULER} />
        </div>
      </section>

      <section className="cbse-trust border-b border-cbse-line py-6 lg:pt-[47px] lg:pb-[48px]" aria-label="Recognition">
        <div className="cbse-container">
          <ul className="cbse-trust__list grid grid-cols-2 gap-x-5 gap-y-[34px] lg:grid-cols-5 lg:gap-x-0">
            {TRUST.map(({ icon: Icon, title, text }) => (
              <li key={title} className="cbse-trust__item lg:pr-6">
                <Icon className="cbse-trust__icon h-6 w-6 text-cbse-green" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="cbse-trust__title cbse-h3 mt-3 text-[19px] lg:mt-4 lg:text-[19px]">{title}</h3>
                <p className="cbse-trust__text mt-3 text-[14px] leading-[1.5] text-cbse-body lg:mt-2.5">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
