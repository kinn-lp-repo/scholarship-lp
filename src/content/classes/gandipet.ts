/**
 * Class master for Pallavi International School, Gandipet.
 *
 * CRM branch 11 (GANDIPET), from "class id's.xlsx" (2026-10-14).
 * `rows` are [classId, curriculumId, className] exactly as the CRM names them;
 * the ids are what the lead API expects. Every class at this branch is
 * Non-Residential (admission type 1).
 */
import type { BranchClasses } from "../classes";

const gandipet: BranchClasses = {
  branchId: 11,
  verified: true,
  admissionTypeId: 1,
  curricula: [{ id: 14, kind: "cbse", name: "CBSE" }, { id: 16, kind: "cie", name: "Cambridge International" }],
  // prettier-ignore
  rows: [
  // CBSE (14)
  [248, 14, "I"], [249, 14, "II"], [250, 14, "III"], [251, 14, "IV"], [252, 14, "V"], [240, 14, "VI"], [241, 14, "VII"], [242, 14, "VIII"], [243, 14, "IX"], [244, 14, "X"],
  [255, 14, "XI - SCI"], [257, 14, "XI - COM"], [256, 14, "XI - HUM"], [245, 14, "XII - SCI"], [246, 14, "XII - COM"], [247, 14, "XII - HUM"],
  // Cambridge International (16)
  [262, 16, "EY - 1"], [263, 16, "EY - 2"], [264, 16, "EY - 3"],
  [253, 16, "CP - I"], [254, 16, "CP - II"], [258, 16, "CP - III"], [259, 16, "CP - IV"], [260, 16, "CP - V"],
  // The CRM also lists "XII - SCI" as id 265; 245 is used.
  ],
};

export default gandipet;
