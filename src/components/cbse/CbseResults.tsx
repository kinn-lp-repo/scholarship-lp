import type { SectionProps } from "./CbsePage";

export function CbseResults({ content }: SectionProps) {
  const { results: RESULTS } = content;
  return (
    <section id="cbse-results" className="cbse-results bg-cbse-mint-50 pt-[84px] pb-[72px] lg:pt-[140px] lg:pb-[122px]">
      <div className="cbse-container">
        <div className="cbse-results__top grid gap-[58px] lg:grid-cols-[minmax(0,1fr)_624px] lg:items-start lg:gap-10">
          <div className="cbse-results__number lg:sticky lg:top-[104px] lg:self-start">
            <p className="cbse-big-number text-[96px] text-cbse-green lg:text-[150px]">{RESULTS.number}</p>
            <p className="cbse-results__caption mt-[34px] text-[15px] text-cbse-body lg:mt-[48px] lg:text-[14px]">{RESULTS.caption}</p>
          </div>
          <div className="cbse-results__content">
            <h2 className="cbse-results__title cbse-h2 lg:max-w-[560px]">{RESULTS.title}</h2>
            <dl className="cbse-results__rows mt-9 divide-y divide-cbse-line border-y border-cbse-line lg:mt-[33px]">
              {RESULTS.rows.map((row) => (
                <div key={row.label + row.text} className="cbse-results__row grid gap-3.5 py-[30px] lg:grid-cols-[174px_1fr] lg:items-center lg:gap-0 lg:py-[17px]">
                  <dt className="cbse-results__row-label cbse-display text-[28px] font-bold tracking-[-0.01em] text-cbse-ink lg:text-[26px]">{row.label}</dt>
                  <dd className="cbse-results__row-text text-[15px] text-cbse-body lg:text-[17px]">{row.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {RESULTS.students && RESULTS.students.length > 0 && (
          <ul className="cbse-results__students mt-[56px] grid grid-cols-2 gap-x-5 gap-y-5 lg:mt-[60px] lg:grid-cols-5 lg:gap-0">
            {RESULTS.students.map((s, i) => (
              <li key={i} className="cbse-results__student flex flex-col lg:items-center lg:text-center">
                <span aria-hidden="true" className={`cbse-results__student-avatar block h-24 w-24 rounded-full lg:h-32 lg:w-32 ${i % 2 === 1 ? "bg-cbse-mint-300" : "bg-cbse-mint-200"}`} />
                <span className="cbse-results__student-name mt-2.5 text-[15px] font-semibold text-cbse-ink lg:mt-[14px]">{s.name}</span>
                <span className="cbse-results__student-sub mt-0.5 text-[14px] text-cbse-body lg:mt-2 lg:text-[13px]">{s.sub}</span>
                <span className="cbse-results__student-score cbse-display mt-1.5 text-[24px] font-bold text-cbse-green lg:mt-2 lg:text-[22px]">{s.score}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
