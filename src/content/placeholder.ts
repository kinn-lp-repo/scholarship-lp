/**
 * Starting copy for programmes whose design is not built yet (Early Years,
 * Senior Secondary). The page shows the school header, a title
 * and the working enquiry form; see src/components/lp/LpPlaceholder.tsx.
 * Replace with a proper `build<Program>Content` once that Figma file lands.
 */
import type { Page } from "./programs";
import type { PlaceholderContent } from "./types";

const YEAR = "2027–28";

export function buildPlaceholderContent(page: Page): PlaceholderContent {
  const { school, program } = page;
  const affiliation = program.slug === "cie" ? "Cambridge International School" : school.affiliationNo ? `CBSE Affiliation No. ${school.affiliationNo}` : "";
  return {
    contact: { ...school.contact },
    eyebrow: `${program.name} admissions open for ${YEAR}, ${program.gradesLabel}`,
    title: `${program.name} at ${school.name}`,
    note: "This landing page is under development. The enquiry form below is live and already limited to this programme's curriculum and grades.",
    form: { title: "Book your child's seat", subtitle: "Share a few details and our admissions team will call you back." },
    footer: { text: `${affiliation ? `${affiliation}. ` : ""}© 2026 ${school.name}.` },
  };
}
