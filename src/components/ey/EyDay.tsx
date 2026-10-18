import { Clock } from "lucide-react";
import type { EyProps } from "./EyPage";
import { Doodle } from "./EyDoodles";
import { EyEyebrow, EyHeadingText, EyPhoto, TONE_INK, type Tone } from "./EyShared";

/* Step circle colours, in the design's order. */
const STEP_TONES: Tone[] = ["sun", "sky", "rose", "mint", "sun", "sky"];
const TEACH_TONES = ["mint", "sky", "rose", "sun"] as const;

export function EyDay({ content }: EyProps) {
  const d = content.day;
  return (
    <section id="ey-day" className="ey-day bg-white pt-16 pb-16 lg:pt-[114px] lg:pb-[164px]">
      <div className="ey-container">
        <header className="relative mx-auto text-center">
          <Doodle name="rainbow" className="absolute top-[76px] left-[6px] hidden h-[47px] w-[93px] lg:block" />
          <Doodle name="drop" className="absolute top-[75px] right-[34px] hidden h-[48px] w-[35px] lg:block" />
          <EyEyebrow center>{d.eyebrow}</EyEyebrow>
          <EyHeadingText heading={d} className="mt-3 lg:mt-[14px]" />
          <p className="ey-lead mx-auto mt-3 max-w-[530px] lg:mt-[17px]">{d.body}</p>
        </header>

        <div className="ey-day__grid mt-10 grid gap-12 lg:mt-[69px] lg:grid-cols-[505px_minmax(0,1fr)] lg:items-start lg:gap-x-[76px]">
          <div className="ey-day__media relative lg:-ml-1">
            <div className="ey-day__frame relative aspect-[358/300] overflow-hidden lg:aspect-[505/588] rounded-t-[252px] rounded-b-[40px] border-8 border-white bg-ey-photo shadow-ey-soft">
              <EyPhoto image={d.photo} sizes="(min-width: 1024px) 890px, 100vw" />
              <span className="ey-pill absolute bottom-[26px] left-5">{d.photoPill}</span>
            </div>
            <p className="ey-day__badge ey-display absolute -bottom-[14px] left-1/2 inline-flex h-11 -translate-x-1/2 items-center gap-2.5 rounded-full bg-white px-5 text-[14.5px] font-medium whitespace-nowrap text-ey-ink shadow-ey-soft">
              <Clock className="h-4 w-4 text-ey-green" strokeWidth={2} aria-hidden="true" />
              {d.badge}
            </p>
          </div>

          <ol className="ey-day__steps lg:mt-8">
            {d.steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="ey-day__step relative flex gap-6 pb-[30px] last:pb-0 lg:h-[94px] lg:pb-0">
                {i < d.steps.length - 1 && <span aria-hidden="true" className="absolute top-[56px] bottom-[6px] left-[25px] border-l-2 border-dotted border-[#d4d0c8] lg:bottom-[-10px]" />}
                <span className={`ey-icon-circle relative h-[50px] w-[50px] border-4 border-white shadow-ey-soft ${TONE_INK[STEP_TONES[i % 6]].circle}`} aria-hidden="true">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <div className="-mt-0.5">
                  {d.stepLabel !== "" && (
                    <p className="text-[11px] font-bold tracking-[0.04em] text-ey-ink uppercase">
                      {d.stepLabel ?? "Step"} {i + 1}
                    </p>
                  )}
                  <h3 className={`ey-h3 ${d.stepLabel === "" ? "mt-2.5" : "mt-0.5"}`}>{title}</h3>
                  <p className="mt-0.5 text-[15px] leading-snug text-ey-body">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <h3 className="ey-day__teach-title ey-display mt-16 text-center text-[24px] font-medium text-ey-ink lg:mt-[94px] lg:text-[28px]">{d.teach.title}</h3>
        <ul className="ey-day__teach mt-6 grid grid-cols-2 gap-3 lg:mt-[31px] lg:grid-cols-4 lg:gap-4">
          {d.teach.cards.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className={`ey-teach ey-tone--${TEACH_TONES[i % 4]} min-h-[160px] rounded-[28px] p-4 lg:min-h-[185px] lg:px-6 lg:pt-[26px]`}>
              <span className="ey-icon-circle h-[46px] w-[46px] bg-white text-ey-ink" aria-hidden="true">
                <Icon className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <h4 className="ey-h3 mt-5 lg:mt-[25px]">{title}</h4>
              <p className="mt-1 text-[14px] leading-[1.7] text-ey-body lg:text-[15px] lg:leading-[25px]">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
