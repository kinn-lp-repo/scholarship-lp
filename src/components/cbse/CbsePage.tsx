import type { Page } from "@/content/programs";
import type { CbseContent } from "@/content/types";
import { CbseNavbar } from "./CbseNavbar";
import { CbseHero } from "./CbseHero";
import { CbseBook } from "./CbseBook";
import { CbseCampus } from "./CbseCampus";
import { CbsePedagogy } from "./CbsePedagogy";
import { CbseCompetitive } from "./CbseCompetitive";
import { CbseSports } from "./CbseSports";
import { CbseSafety } from "./CbseSafety";
import { CbseResults } from "./CbseResults";
import { CbseTestimonials } from "./CbseTestimonials";
import { CbseBoarding } from "./CbseBoarding";
import { CbseSteps } from "./CbseSteps";
import { CbseCta } from "./CbseCta";
import { CbseFooter } from "./CbseFooter";
import { CbseMobileBar } from "./CbseMobileBar";

export type SectionProps = { page: Page; content: CbseContent };

/**
 * The CBSE landing page, shared by every school's /cbse page. Built from the
 * Figma prototype "Landing Pages - DPS & PGOS - 1-10 CBSE/ Cambridge": node 6-2
 * (1440 frame) from lg up, node 6-1669 (390 frame) below; both frames share
 * copy and order. All copy comes from `content`
 * (src/content/pages/<school>/cbse.ts). The IIT Foundation / JEE & NEET,
 * Testimonials and Boarding sections render only when the page's content
 * includes them.
 */
export function CbsePage({ page, content }: SectionProps) {
  return (
    <>
      <CbseNavbar page={page} content={content} />
      <main className="cbse-page flex-1">
        <CbseHero page={page} content={content} />
        <CbseBook page={page} content={content} />
        <CbseCampus page={page} content={content} />
        <CbsePedagogy page={page} content={content} />
        {content.competitive && <CbseCompetitive page={page} content={content} />}
        <CbseSports page={page} content={content} />
        <CbseSafety page={page} content={content} />
        <CbseResults page={page} content={content} />
        {content.testimonials && <CbseTestimonials page={page} content={content} />}
        {content.boarding && <CbseBoarding page={page} content={content} />}
        <CbseSteps page={page} content={content} />
        <CbseCta page={page} content={content} />
      </main>
      <CbseFooter page={page} content={content} />
      <CbseMobileBar page={page} content={content} />
    </>
  );
}
