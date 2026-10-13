import type { EyProps } from "./EyPage";
import { Doodle } from "./EyDoodles";
import { EyEyebrow, EyHeadingText, EyPhoto } from "./EyShared";

export function EySafety({ content }: EyProps) {
  const s = content.safety;
  return (
    <section id="ey-safety" className="ey-safety bg-white pb-16 lg:pb-[104px]">
      <div className="ey-container">
        <div
          className="ey-safety__card relative grid gap-10 rounded-[32px] px-5 py-10 lg:grid-cols-[404px_minmax(0,1fr)] lg:gap-x-[45px] lg:rounded-[40px] lg:pt-[74px] lg:pr-16 lg:pb-16 lg:pl-[60px]"
          style={{ background: "linear-gradient(160deg, #d7eafc 0%, #c0dbf8 100%)" }}
        >
          <Doodle name="cloud" className="absolute top-[29px] right-[47px] h-[58px] w-[102px]" />
          <div className="ey-safety__media relative order-2 lg:order-1 lg:mt-[50px]">
            <div className="ey-safety__frame relative aspect-[322/270] overflow-hidden lg:aspect-[404/488] rounded-t-[202px] rounded-b-[36px] border-8 border-white bg-ey-photo">
              <EyPhoto image={s.photo} sizes="(min-width: 1024px) 404px, 100vw" />
              <span className="ey-pill absolute bottom-[19px] left-5">{s.photoPill}</span>
            </div>
          </div>
          <div className="ey-safety__copy order-1 lg:order-2">
            <EyEyebrow className="text-ey-blue">{s.eyebrow}</EyEyebrow>
            <EyHeadingText heading={s} accentClass="text-ey-blue" className="mt-3 lg:mt-[10px]" />
            <p className="ey-lead mt-3 max-w-[500px] lg:mt-[17px]">{s.body}</p>
            <ul className="ey-safety__items mt-7 grid gap-3 sm:grid-cols-2 lg:mt-[57px]">
              {s.items.map(({ icon: Icon, title, text }) => (
                <li key={title} className="ey-safety__item flex min-h-[104px] items-start gap-3 rounded-2xl bg-white p-4">
                  <span className="ey-icon-circle h-10 w-10 bg-ey-sky text-ey-blue" aria-hidden="true">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </span>
                  <div className="-mt-px">
                    <h3 className="ey-display text-[18px] leading-tight font-medium text-ey-ink">{title}</h3>
                    <p className="mt-1 text-[14.5px] leading-[25px] text-ey-body">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
