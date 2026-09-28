/**
 * Class master for Pallavi International School, Gandipet.
 *
 * PLACEHOLDER IDS. Replace `rows` with the branch's class list from the
 * admissions CRM ([classId, curriculumId, className]), set `branchId`, then
 * flip `verified` to true. Until then every lead from this branch is logged
 * with a warning and the classIds sent are NOT the CRM's.
 *
 * Curriculum ids: 1 CBSE · 5 Cambridge International · 18 Early Years.
 * Class names: "Nursery" | "PP1" | "PP2" | "I".."XII" | "XI - SCI" (streams: SCI, COM, HUM, AS level, A level).
 */
import type { BranchClasses } from "../classes";

const gandipet: BranchClasses = {
  branchId: 0,
  verified: false,
  // prettier-ignore
  rows: [
  // Early Years (18)
  [1, 18, "Nursery"], [2, 18, "PP1"], [3, 18, "PP2"],
  // CBSE (1)
  [4, 1, "I"], [5, 1, "II"], [6, 1, "III"], [7, 1, "IV"], [8, 1, "V"], [9, 1, "VI"], [10, 1, "VII"], [11, 1, "VIII"], [12, 1, "IX"], [13, 1, "X"],
  [14, 1, "XI - SCI"], [15, 1, "XI - COM"], [16, 1, "XI - HUM"], [17, 1, "XII - SCI"], [18, 1, "XII - COM"], [19, 1, "XII - HUM"],
  // Cambridge International (5)
  [20, 5, "I"], [21, 5, "II"], [22, 5, "III"], [23, 5, "IV"], [24, 5, "V"], [25, 5, "VI"], [26, 5, "VII"], [27, 5, "VIII"], [28, 5, "IX"], [29, 5, "X"],
  [30, 5, "XI - AS level"], [31, 5, "XII - A level"],
  ],
};

export default gandipet;
