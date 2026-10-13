/**
 * Class master for Pallavi International School, Sagar Road.
 *
 * CRM branch 13 (SAGAR ROAD), from "class id's.xlsx" (2026-10-14).
 * `rows` are [classId, curriculumId, className] exactly as the CRM names them;
 * the ids are what the lead API expects. Every class at this branch is
 * Non-Residential (admission type 1).
 */
import type { BranchClasses } from "../classes";

const sagarroad: BranchClasses = {
  branchId: 13,
  verified: true,
  admissionTypeId: 1,
  curricula: [{ id: 17, kind: "cbse", name: "CBSE" }],
  // prettier-ignore
  rows: [
  // CBSE (17)
  [266, 17, "NUR"], [267, 17, "PP1"], [268, 17, "PP2"],
  [269, 17, "I"], [270, 17, "II"], [271, 17, "III"], [272, 17, "IV"], [273, 17, "V"], [274, 17, "VI"], [275, 17, "VII"], [276, 17, "VIII"], [277, 17, "IX"],
  ],
};

export default sagarroad;
