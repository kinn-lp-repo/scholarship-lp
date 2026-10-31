import type { Page } from "@/content/programs";
import type { CieContent } from "@/content/types";
import { redHatDisplay, redHatText } from "./fonts";
import { CieNavbar } from "./CieNavbar";
import { CieHero } from "./CieHero";
import { CieTrust } from "./CieTrust";
import { CieJourney } from "./CieJourney";
import { CieCompetitive } from "./CieCompetitive";
import { CieLearning } from "./CieLearning";
import { CieMilestones } from "./CieMilestones";
import { CieCampus } from "./CieCampus";
import { CieSafety } from "./CieSafety";
import { CieTestimonial } from "./CieTestimonial";
import { CieBoarding } from "./CieBoarding";
import { CieCta } from "./CieCta";
import { CieStickyBar } from "./CieStickyBar";
import { CieLogo } from "./CieShared";

export type CieProps = { page: Page; content: CieContent };

/**
 * The Cambridge International landing page, shared by every school's /cie
 * page (today only Gandipet). Built from the Figma prototype "Landing Pages -
 * DPS & PGOS": node 1-5 (1440 frame) and node 1-1054 (390 frame). Smaller
 * screens stack the same sections, turn the road into a list and add a
 * Call / WhatsApp / Enquire bar. All copy comes from `content`
 * (src/content/pages/<school>/cie.ts); the IIT / JEE & NEET and Boarding
 * sections render only when the content has them.
 */
export function CiePage({ page, content }: CieProps) {
  return (
    <div className={`cie-page ${redHatDisplay.variable} ${redHatText.variable} flex flex-1 flex-col bg-white`}>
      <CieNavbar page={page} content={content} />
      <main className="cie-main flex-1">
        <CieHero page={page} content={content} />
        <CieTrust content={content} />
        <CieJourney journey={content.journey} />
        <CieCompetitive content={content} />
        <CieLearning content={content} />
        {!content.hideResults && <CieMilestones content={content} />}
        {!content.hideCampus && <CieCampus content={content} />}
        <CieSafety content={content} />
        <CieTestimonial content={content} />
        <CieBoarding content={content} />
        <CieCta page={page} content={content} />
      </main>
      <footer className="cie-footer bg-white pb-16 lg:pb-0">
        <div className="cie-container flex flex-col gap-4 py-7 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:py-[38px]">
          <CieLogo school={page.school} />
          <p className="cie-footer__text text-[13px] leading-snug text-cie-body lg:text-right lg:text-[13.5px]">{content.footer.text}</p>
        </div>
      </footer>
      <CieStickyBar content={content} />
    </div>
  );
}
