import type { EyProps } from "./EyPage";
import { Doodle } from "./EyDoodles";
import { EyEyebrow, EyHeadingText, EyPhoto, TONE_INK, type Tone } from "./EyShared";

const CIRCLES: Tone[] = ["sun", "sky", "rose", "mint"];

export function EyWhy({ content }: EyProps) {
  const w = content.why;
  return (
    <section id="ey-why" className="ey-why bg-ey-cream py-16 lg:pt-[113px] lg:pb-[123px]">
      <div className="ey-container grid gap-10 lg:grid-cols-[477px_minmax(0,1fr)] lg:gap-x-[60px]">
        {/* Desktop: the photo stays pinned below the sticky navbar (86px + gap) while the cards scroll past, until the section ends. */}
        <div className="ey-why__media relative order-1 lg:sticky lg:top-[110px] lg:-ml-1 lg:mt-[10px] lg:self-start">
          <div className="ey-why__frame relative aspect-[358/300] overflow-hidden lg:aspect-[477/568] rounded-[40px] rounded-tr-[200px] border-8 border-white bg-ey-photo shadow-ey-soft">
            <EyPhoto image={w.photo} sizes="(min-width: 1024px) 860px, 100vw" />
            <span className="ey-pill absolute bottom-5 left-5">{w.photoPill}</span>
          </div>
          <Doodle name="leaf" className="absolute top-[82%] -right-1 h-[50px] w-[50px]" />
        </div>
        <div className="ey-why__copy order-2">
          <EyEyebrow>{w.eyebrow}</EyEyebrow>
          <EyHeadingText heading={w} className="mt-3 lg:mt-[10px]" />
          <p className="ey-lead mt-3 max-w-[490px] lg:mt-[17px]">{w.body}</p>
          <ul className="ey-why__cards mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[58px] lg:gap-[17px]">
            {w.cards.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="ey-why__card ey-card min-h-[160px] p-6 lg:min-h-[185px]">
                <span className={`ey-icon-circle ${TONE_INK[CIRCLES[i % 4]].circle}`} aria-hidden="true">
                  <Icon className="h-[22px] w-[22px]" strokeWidth={1.6} />
                </span>
                <h3 className="ey-h3 mt-[18px]">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-[26px] text-ey-body">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
