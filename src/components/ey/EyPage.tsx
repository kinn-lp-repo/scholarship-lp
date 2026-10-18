import type { Page } from "@/content/programs";
import type { EyContent } from "@/content/types";
import { fredoka, figtree } from "./fonts";
import { EyNavbar } from "./EyNavbar";
import { EyHero } from "./EyHero";
import { EyProgrammes } from "./EyProgrammes";
import { EyPathway } from "./EyPathway";
import { EyWhy } from "./EyWhy";
import { EyDay } from "./EyDay";
import { EySafety } from "./EySafety";
import { EyParents } from "./EyParents";
import { EyClassrooms } from "./EyClassrooms";
import { EyCampuses } from "./EyCampuses";
import { EyFaqs } from "./EyFaqs";
import { EyVisit } from "./EyVisit";
import { EyFooter } from "./EyFooter";
import { EyMobileBar } from "./EyMobileBar";

export type EyProps = { page: Page; content: EyContent };

/**
 * The Early Years landing page, shared by every school's /ey page. Built from
 * the Figma prototype "Landing Pages - DPS & PGOS", page "EY DPS/PGOS": node
 * 6-1671 (1440 frame) from lg up, node 6-2727 (390 frame) below. All copy
 * comes from `content` (src/content/pages/<school>/ey.ts, built from the
 * school's facts by src/content/template-ey.ts).
 */
export function EyPage({ page, content }: EyProps) {
  return (
    <div className={`ey-page ${fredoka.variable} ${figtree.variable} flex flex-1 flex-col bg-white`}>
      <EyNavbar page={page} content={content} />
      <main className="ey-main flex-1">
        <EyHero page={page} content={content} />
        <EyProgrammes page={page} content={content} />
        <EyPathway page={page} content={content} />
        <EyWhy page={page} content={content} />
        <EyDay page={page} content={content} />
        <EySafety page={page} content={content} />
        <EyParents page={page} content={content} />
        <EyClassrooms page={page} content={content} />
        <EyCampuses page={page} content={content} />
        <EyFaqs page={page} content={content} />
        <EyVisit page={page} content={content} />
      </main>
      <EyFooter page={page} content={content} />
      <EyMobileBar content={content} />
    </div>
  );
}
