import type { EyProps } from "./EyPage";
import { EyEyebrow, EyHeadingText } from "./EyShared";
import { CieJourney } from "@/components/cie/CieJourney";

/**
 * "The Cambridge pathway" on the Early Years pages, after "Our programmes".
 * It is the /cie page's section (CieJourney: road, grades, stage cards, "Where
 * does my child join?"), wrapped in `.ey-pathway`, which maps the Cambridge
 * colours and fonts to the Early Years ones (src/app/ey.css). The heading uses
 * the Early Years style. Hidden when the page's content has no `pathway`.
 */
export function EyPathway({ content }: EyProps) {
  const journey = content.pathway;
  if (!journey) return null;
  return (
    <div className="ey-pathway">
      <CieJourney
        journey={journey}
        id="ey-pathway"
        className="bg-[#f3faf6]"
        header={
          <header className="mx-auto max-w-[760px] text-center">
            <EyEyebrow center>{journey.eyebrow}</EyEyebrow>
            <EyHeadingText heading={journey} className="mt-3 lg:mt-[14px]" />
            <p className="ey-lead mx-auto mt-3 max-w-[580px] lg:mt-[17px]">{journey.body}</p>
          </header>
        }
      />
    </div>
  );
}
