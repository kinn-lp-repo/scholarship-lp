import { Check, Flag } from "lucide-react";
import type { CieContent } from "@/content/types";
import { CieEyebrow, CieHeading, CiePhoto } from "./CieShared";
import { CieRoadMap, ROAD_VIEWBOX } from "./CieRoadMap";
import { CieGradePicker } from "./CieGradePicker";

type Stage = CieContent["journey"]["stages"][number];

const STAGE_TONES = [
  { pill: "bg-cie-mint-200", ring: "border-cie-mint-200", swatch: "bg-cie-mint-200", stop: "border-cie-mint-400" },
  { pill: "bg-cie-mint-300", ring: "border-cie-mint-300", swatch: "bg-cie-mint-300", stop: "border-cie-aqua-600" },
  { pill: "bg-cie-yellow-200", ring: "border-cie-yellow-200", swatch: "bg-cie-yellow-200", stop: "border-cie-yellow-600" },
];

/* Card positions in the 1440 frame (left, top), relative to the road's viewBox. */
const CARD_POSITIONS = [
  { left: 324, top: 324 },
  { left: 661, top: 736 },
  { left: 951, top: 324 },
];

function StageCard({ stage, index, className = "", style, floating = false }: { stage: Stage; index: number; className?: string; style?: React.CSSProperties; floating?: boolean }) {
  const tone = STAGE_TONES[index];
  return (
    <article
      className={`cie-journey__card cie-card flex items-center gap-[13px] rounded-3xl py-3 pr-4 pl-3 ${floating ? "cie-journey__card--float" : ""} ${className}`}
      style={style}
      data-stage-card={floating ? index : undefined}
    >
      <div className={`cie-journey__card-photo relative h-[84px] w-[84px] shrink-0 overflow-hidden rounded-full border-4 ${tone.ring} bg-cie-mint-100`}>
        <CiePhoto image={stage.photo} sizes="84px" />
      </div>
      <div className="cie-journey__card-body min-w-0">
        <p className="cie-journey__card-meta cie-display flex items-center gap-2 text-[13.5px] font-bold text-cie-body">
          <span className={`cie-journey__card-pill inline-flex h-[25px] items-center rounded-full px-2.5 text-cie-ink ${tone.pill}`}>{stage.pill}</span>
          {stage.ages}
        </p>
        <h3 className="cie-journey__card-title cie-display mt-[7px] text-[20px] leading-[24px] font-extrabold tracking-[-0.03em] text-cie-ink">{stage.title}</h3>
        <p className="cie-journey__card-text mt-1 text-[14.5px] leading-[18.5px] tracking-[0.005em] text-cie-body">{stage.text}</p>
      </div>
    </article>
  );
}

/** Phones (mobile frame 1-1054): the road becomes a vertical list, one coloured stretch per stage with its grades and milestone. */
function StageList({ stages }: { stages: Stage[] }) {
  return (
    <ol className="cie-journey__list mt-9 ml-[18px] lg:hidden">
      {stages.map((stage, i) => {
        const tone = STAGE_TONES[i];
        const Icon = stage.icon;
        return (
          <li key={stage.pill} className={`cie-journey__list-stage relative pl-[62px] ${i === 0 ? "pt-6" : "pt-3"} ${i === stages.length - 1 ? "pb-2.5" : "pb-3"}`}>
            <span
              aria-hidden="true"
              className={`cie-journey__list-bar absolute top-0 bottom-0 left-0 w-[26px] ${tone.swatch} ${i === 0 ? "rounded-t-full" : ""} ${i === stages.length - 1 ? "rounded-b-full" : ""}`}
            />
            <div className="cie-journey__list-head flex items-start gap-[22px] pl-3">
              <Icon className="mt-1.5 h-6 w-6 shrink-0 text-cie-teal" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3 className="cie-journey__list-title cie-display text-[20px] leading-[24px] font-extrabold tracking-[-0.03em] text-cie-ink">{stage.title}</h3>
                <p className="cie-journey__list-meta cie-display mt-1.5 text-[14px] font-bold text-cie-body">
                  {stage.pill} · {stage.ages}
                </p>
              </div>
            </div>
            <ul className="cie-journey__list-grades mt-4 flex flex-wrap gap-2.5" aria-label={`${stage.title} grades`}>
              {stage.grades.map((g) => (
                <li key={g}>
                  <button
                    type="button"
                    data-grade={g}
                    aria-label={`Grade ${g}`}
                    className={`cie-grade cie-display flex h-[44px] w-[44px] items-center justify-center rounded-full border-[3px] bg-white text-[16px] font-bold text-cie-ink ${tone.stop}`}
                  >
                    {g}
                  </button>
                </li>
              ))}
            </ul>
            <p className="cie-journey__list-milestone cie-display mt-4 inline-flex min-h-[38px] items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[13px] leading-tight font-bold tracking-[-0.01em] text-cie-ink shadow-cie-pill">
              <Flag className="h-4 w-4 shrink-0 text-cie-red" strokeWidth={1.75} aria-hidden="true" />
              {stage.milestone}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

export function CieJourney({ content }: { content: CieContent }) {
  const { journey } = content;
  const { x: vx, y: vy, width: vw, height: vh } = ROAD_VIEWBOX;
  const pickerStages = journey.stages.map((s) => ({ title: s.title, ages: s.ages, grades: s.grades, milestone: s.milestone }));
  return (
    <section id="cie-journey" className="cie-journey bg-white pt-16 pb-16 lg:pt-[113px] lg:pb-[96px]">
      <div className="cie-container">
        <header className="cie-journey__header mx-auto max-w-[760px] text-center">
          <CieEyebrow>{journey.eyebrow}</CieEyebrow>
          <CieHeading heading={journey} className="mt-4 lg:mt-[15px]" />
          <p className="cie-journey__body cie-lead mx-auto mt-4 max-w-[580px] lg:mt-[17px]">{journey.body}</p>
        </header>

        <CieGradePicker stages={pickerStages} join={journey.join}>
          {/* The road, from lg up. From xl up each stage card sits on the road, hidden until a grade of that stage is hovered, focused or tapped (cie.css). */}
          <div className="cie-journey__map mt-[11px] hidden lg:block">
            <div className="cie-journey__canvas relative w-full">
              <CieRoadMap flags={journey.flags} start={journey.start} end={journey.end} />
              <div className="cie-journey__overlay hidden xl:block">
                {journey.stages.map((stage, i) => (
                  <StageCard
                    key={stage.pill}
                    stage={stage}
                    index={i}
                    floating
                    className="absolute w-[310px]"
                    style={{ left: `${((CARD_POSITIONS[i].left - vx) / vw) * 100}%`, top: `${((CARD_POSITIONS[i].top - vy) / vh) * 100}%` }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="cie-journey__cards mt-6 hidden gap-4 lg:grid lg:grid-cols-3 xl:hidden">
            {journey.stages.map((stage, i) => (
              <StageCard key={stage.pill} stage={stage} index={i} />
            ))}
          </div>

          <StageList stages={journey.stages} />

          <ul className="cie-journey__legend mt-8 flex flex-wrap items-center gap-x-[22px] gap-y-3 text-[14px] font-semibold text-cie-body lg:mt-[62px] lg:justify-center lg:gap-x-[30px] lg:text-[15px] lg:font-medium lg:text-cie-ink">
            {journey.stages.map((stage, i) => (
              <li key={stage.pill} className="flex items-center gap-2.5">
                <span aria-hidden="true" className={`h-2.5 w-6 rounded-full ${STAGE_TONES[i].swatch}`} />
                {stage.legend}
              </li>
            ))}
            <li className="flex items-center gap-2">
              <Flag className="h-4 w-4 text-cie-red" strokeWidth={1.75} aria-hidden="true" />
              {journey.legend.flags}
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-cie-red" strokeWidth={2} aria-hidden="true" />
              {journey.legend.stops}
            </li>
          </ul>
        </CieGradePicker>
      </div>
    </section>
  );
}
