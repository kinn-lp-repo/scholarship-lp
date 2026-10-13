/**
 * Class master for Pallavi Model School, Alwal.
 *
 * CRM branch 8 (ALWAL), from "class id's.xlsx" (2026-10-14).
 * `rows` are [classId, curriculumId, className] exactly as the CRM names them;
 * the ids are what the lead API expects. Every class at this branch is
 * Non-Residential (admission type 1).
 */
import type { BranchClasses } from "../classes";

const alwal: BranchClasses = {
  branchId: 8,
  verified: true,
  admissionTypeId: 1,
  curricula: [{ id: 11, kind: "cbse", name: "CBSE" }],
  // prettier-ignore
  rows: [
  // CBSE (11)
  [199, 11, "NUR"], [200, 11, "LKG"], [201, 11, "UKG"],
  [190, 11, "I"], [191, 11, "II"], [192, 11, "III"], [193, 11, "IV"], [194, 11, "V"], [195, 11, "VI"], [196, 11, "VII"], [197, 11, "VIII"], [198, 11, "IX"], [189, 11, "X"],
  [202, 11, "XI - SCI"], [203, 11, "XI - COM"], [204, 11, "XI - HUM"], [187, 11, "XII - SCI"], [188, 11, "XII - COM"], [186, 11, "XII - HUM"],
  ],
};

export default alwal;
