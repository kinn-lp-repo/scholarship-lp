import { ArrowRight, House } from "lucide-react";
import type { SectionProps } from "./CbsePage";
import { CbsePhoto } from "./CbsePhoto";
import { CbseTrackedLink } from "./CbseTrackedLink";

export function CbseBoarding({ content }: SectionProps) {
  const { boarding: BOARDING } = content;
  if (!BOARDING) return null;
  const [rooms, prep, gym] = BOARDING.photos;
  return (
    <section id="cbse-boarding" className="cbse-boarding bg-cbse-mint-50 pt-[72px] pb-[72px] lg:pt-[136px] lg:pb-[136px]">
      <div className="cbse-container grid gap-10 lg:grid-cols-[minmax(0,1fr)_632px] lg:items-center lg:gap-10">
        <div className="cbse-boarding__copy">
          <p className="cbse-badge">{BOARDING.eyebrow}</p>
          <h2 className="cbse-boarding__title cbse-h2 mt-6 lg:mt-7 lg:max-w-[460px]">{BOARDING.title}</h2>
          <p className="cbse-boarding__body cbse-lead mt-[26px] lg:mt-6 lg:max-w-[460px]">{BOARDING.body}</p>
          <div className="cbse-boarding__actions mt-[26px] flex flex-col gap-3 lg:mt-[22px] lg:items-start">
            <CbseTrackedLink track="apply" href="#cbse-cta" className="cbse-boarding__enquire cbse-btn cbse-btn--primary">
              {BOARDING.enquire}
              <ArrowRight className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </CbseTrackedLink>
            <CbseTrackedLink track="apply" href="#cbse-cta" className="cbse-boarding__explore cbse-btn cbse-btn--outline max-lg:flex-row-reverse">
              {BOARDING.explore}
              <House className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </CbseTrackedLink>
          </div>
        </div>

        <div className="cbse-boarding__visual">
          <div className="cbse-boarding__photos grid h-[290px] grid-cols-[minmax(0,1fr)_134px] gap-3 lg:h-[352px] lg:grid-cols-[372px_248px]">
            <CbsePhoto
              photo={rooms}
              shape="arch"
              className="h-full"
              sizes="(min-width: 1024px) 372px, 60vw"
              pillClassName="bottom-2 left-2 max-lg:h-[26px] max-lg:px-2 max-lg:text-[11px] lg:bottom-4 lg:left-4"
              pillIcon
            />
            <div className="grid grid-rows-2 gap-3">
              {[prep, gym].map((photo) => (
                <CbsePhoto
                  key={photo.pill}
                  photo={photo}
                  className="h-full rounded-[18px]"
                  sizes="(min-width: 1024px) 248px, 35vw"
                  pillClassName="bottom-2 left-2 right-2 max-lg:h-[22px] max-lg:px-2 max-lg:text-[10px] max-lg:[&_svg]:hidden lg:right-auto lg:bottom-4 lg:left-4"
                />
              ))}
            </div>
          </div>
          <ul className="cbse-boarding__cards mt-4 grid gap-3.5 lg:grid-cols-2 lg:gap-[15px]">
            {BOARDING.cards.map(({ icon: Icon, title, text }) => (
              <li key={title} className="cbse-boarding__card flex items-start gap-4 rounded-2xl border border-cbse-line bg-white px-[17px] py-[18px] lg:block lg:px-[17px] lg:pt-[17px] lg:pb-[19px]">
                <span className="cbse-boarding__card-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-cbse-mint-100 text-cbse-green">
                  <Icon className="h-[22px] w-[22px]" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div className="min-w-0 lg:mt-[11px]">
                  <h3 className="cbse-boarding__card-title cbse-display text-[17px] font-bold leading-[1.3] text-cbse-ink lg:text-[18px]">{title}</h3>
                  <p className="cbse-boarding__card-text mt-1.5 text-[15px] leading-[1.55] text-cbse-body lg:mt-2.5">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
