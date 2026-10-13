/**
 * Class master for Pallavi Aware International School, Saroornagar.
 *
 * CRM branch 10 (SAROOR NAGAR), from "class id's.xlsx" (2026-10-14).
 * `rows` are [classId, curriculumId, className] exactly as the CRM names them;
 * the ids are what the lead API expects. Every class at this branch is
 * Non-Residential (admission type 1).
 */
import type { BranchClasses } from "../classes";

const saroornagar: BranchClasses = {
  branchId: 10,
  verified: true,
  admissionTypeId: 1,
  curricula: [{ id: 13, kind: "cbse", name: "CBSE" }],
  // prettier-ignore
  rows: [
  // CBSE (13)
  [279, 13, "PP1"], [280, 13, "PP2"],
  [281, 13, "I"], [282, 13, "II"], [283, 13, "III"], [284, 13, "IV"], [285, 13, "V"], [286, 13, "VI"], [287, 13, "VII"], [288, 13, "VIII"], [289, 13, "IX"], [278, 13, "X"],
  ],
};

export default saroornagar;
