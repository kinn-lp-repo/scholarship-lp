import { ArrowRight, House } from "lucide-react";
import type { CieContent } from "@/content/types";
import { CieEyebrow } from "./CieShared";
import { CbseTrackedLink } from "@/components/cbse/CbseTrackedLink";

/* Top edge colour of each card, in the order the design uses them. */
const CARD_EDGES = ["border-cie-aqua", "border-cie-yellow", "border-cie-salmon", "border-cie-ink"];

/** Boarding, Grades VI to XII. Renders only when the page's content has `boarding`. */
export function CieBoarding({ content }: { content: CieContent }) {
  const b = content.boarding;
  if (!b) return null;
  return (
    <section id="cie-boarding" className="cie-boarding bg-cie-mint-50 py-16 lg:pt-[112px] lg:pb-[112px]">
      <div className="cie-container grid gap-9 lg:grid-cols-[minmax(0,1fr)_584px] lg:items-center lg:gap-[60px]">
        <div className="cie-boarding__copy">
          <CieEyebrow>{b.eyebrow}</CieEyebrow>
          <h2 className="cie-boarding__title cie-h2 mt-4 lg:mt-[15px]">
            {b.title}
            <br />
            <span className="cie-accent">{b.accent}</span>
          </h2>
          <p className="cie-boarding__body cie-lead mt-4 lg:mt-[22px] lg:max-w-[530px]">{b.body}</p>
          <div className="cie-boarding__actions mt-7 flex flex-col items-start gap-3.5 sm:flex-row sm:flex-wrap lg:mt-[30px] lg:gap-3">
            <CbseTrackedLink track="apply" href="#cie-enquire" className="cie-boarding__enquire cie-btn cie-btn--red h-14 text-[16px] lg:h-[56px]">
              {b.enquire}
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
            </CbseTrackedLink>
            <CbseTrackedLink track="apply" href="#cie-admissions" className="cie-boarding__explore cie-btn cie-btn--mint h-14 text-[16px] lg:h-[56px]">
              <House className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
              {b.explore}
            </CbseTrackedLink>
          </div>
        </div>

        <ul className="cie-boarding__cards grid gap-4 sm:grid-cols-2">
          {b.cards.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className={`cie-boarding__card cie-card min-h-[180px] border-t-[4px] px-6 pt-5 pb-6 lg:min-h-[192px] ${CARD_EDGES[i % 4]}`}>
              <span className="cie-icon-tile cie-tone--mint h-12 w-12 rounded-xl" aria-hidden="true">
                <Icon className="h-[22px] w-[22px]" strokeWidth={1.5} />
              </span>
              <h3 className="cie-boarding__card-title cie-display mt-5 text-[18px] leading-tight font-bold tracking-[-0.025em] text-cie-ink">{title}</h3>
              <p className="cie-boarding__card-text mt-2.5 text-[13.5px] leading-[23px] text-cie-body">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
