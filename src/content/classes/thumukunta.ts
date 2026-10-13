/**
 * Class master for Pallavi International School, Thumukunta.
 *
 * CRM branch 14 (THUMUKUNTA), from "class id's.xlsx" (2026-10-14).
 * `rows` are [classId, curriculumId, className] exactly as the CRM names them;
 * the ids are what the lead API expects. Every class at this branch is
 * Non-Residential (admission type 1).
 */
import type { BranchClasses } from "../classes";

const thumukunta: BranchClasses = {
  branchId: 14,
  verified: true,
  admissionTypeId: 1,
  curricula: [{ id: 22, kind: "cbse", name: "CBSE" }],
  // prettier-ignore
  rows: [
  // CBSE (22)
  [292, 22, "NUR"], [293, 22, "LKG"], [294, 22, "UKG"],
  [295, 22, "I"], [296, 22, "II"], [297, 22, "III"], [298, 22, "IV"], [299, 22, "V"], [300, 22, "VI"], [301, 22, "VII"], [302, 22, "VIII"], [303, 22, "IX"],
  // The CRM also lists "VIII" as id 305; 302 is used.
  ],
};

export default thumukunta;
