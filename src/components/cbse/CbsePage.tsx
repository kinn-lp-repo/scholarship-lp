import type { Page } from "@/content/programs";
import type { CbseContent } from "@/content/types";
import { CbseNavbar } from "./CbseNavbar";
import { CbseHero } from "./CbseHero";
import { CbseDesktopSections } from "./CbseDesktopSections";
import { CbseMobileSections } from "./CbseMobileSections";
import { CbseStickyBar } from "./CbseStickyBar";

export type SectionProps = { page: Page; content: CbseContent };

/**
 * The CBSE landing page, shared by every school's /cbse page. The Figma file has
 * two frames with different copy and section order below the hero. Desktop
 * (>= lg) follows the 1440 frame; smaller screens follow the 390 frame. All
 * copy comes from `content` (src/content/pages/<school>/cbse.ts).
 */
export function CbsePage({ page, content }: SectionProps) {
  return (
    <>
      <CbseNavbar page={page} content={content} />
      <main className="cbse-page flex-1">
        <CbseHero content={content} />
        <CbseDesktopSections page={page} content={content} />
        <CbseMobileSections content={content} />
      </main>
      <CbseStickyBar content={content} />
    </>
  );
}
