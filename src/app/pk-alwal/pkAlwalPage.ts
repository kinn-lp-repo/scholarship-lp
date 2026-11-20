import { requirePage } from "@/content/programs";
import { getContent } from "@/content/pages";

/**
 * What /pk-alwal and /pk-alwal/thank-you render: Alwal's Early Years page
 * (/alwal/ey) with the PK Alwal logo and the Pallavi Kids branch's classes
 * (branch 17, CBSE 32: Play Group to Grade II). /alwal/ey offers branch 8's
 * Nursery–UKG (CBSE 11) instead; leads from both carry school "alwal",
 * program "ey", and the class id decides the CRM branch.
 */

const alwalEy = requirePage("alwal", "ey");

/** CRM curriculum of the ALWAL- KIDS branch (src/content/classes/alwal.ts). */
const PK_CURRICULUM_ID = 32;

/** Alwal's Early Years page with the PK Alwal logo (size from its viewBox) and only the Kids branch's curriculum. */
export const pkAlwalPage = {
  ...alwalEy,
  school: { ...alwalEy.school, logo: { src: "/images/logos/pk-alwal.svg", width: 727, height: 569 } },
  curriculumIds: [PK_CURRICULUM_ID],
  defaultCurriculumId: PK_CURRICULUM_ID,
};

const alwalEyContent = getContent("alwal", "ey");

/** Alwal's Early Years copy, with the visit form naming the Kids branch's grades. */
export const pkAlwalContent = {
  ...alwalEyContent,
  visit: {
    ...alwalEyContent.visit,
    form: {
      ...alwalEyContent.visit.form,
      subtitle: "Enquire for Play Group, Nursery, LKG, UKG, Grade I and Grade II admissions 2027–28. Our team will contact you.",
    },
  },
};
