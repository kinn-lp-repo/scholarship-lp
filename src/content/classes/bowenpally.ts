/**
 * Class master for Pallavi Model School, Bowenpally.
 *
 * CRM branch 7 (BOWENPALLY), from "class id's.xlsx" (2026-10-14).
 * `rows` are [classId, curriculumId, className] exactly as the CRM names them;
 * the ids are what the lead API expects. Every class at this branch is
 * Non-Residential (admission type 1).
 */
import type { BranchClasses } from "../classes";

const bowenpally: BranchClasses = {
  branchId: 7,
  verified: true,
  admissionTypeId: 1,
  curricula: [{ id: 10, kind: "cbse", name: "CBSE" }],
  // prettier-ignore
  rows: [
  // CBSE (10)
  [225, 10, "NUR"], [226, 10, "LKG"], [227, 10, "UKG"],
  [228, 10, "I"], [229, 10, "II"], [230, 10, "III"], [231, 10, "IV"], [232, 10, "V"], [233, 10, "VI"], [234, 10, "VII"], [235, 10, "VIII"], [236, 10, "IX"], [222, 10, "X"],
  [237, 10, "XI - SCI"], [238, 10, "XI - COM"], [223, 10, "XII - SCI"], [224, 10, "XII - COM"],
  ],
};

export default bowenpally;
