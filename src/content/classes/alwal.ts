/**
 * Class master for Pallavi Model School, Alwal.
 *
 * The CRM keeps Alwal as two branches, both Non-Residential (admission type 1):
 *
 * - Branch 8 "ALWAL", curriculum 11 "CBSE": NUR, LKG, UKG and Grades I–XII,
 *   from "class id's.xlsx" (2026-10-14). Used by /alwal/cbse and /alwal/ss,
 *   and its NUR, LKG and UKG (199–201) by /alwal/ey (2026-11-20).
 * - Branch 17 "ALWAL- KIDS" (Pallavi Kids), curriculum 32 "CBSE": PG, NUR,
 *   LKG, UKG, I and II, from the CRM class sheet (2026-10-16). The whole
 *   list is what /pk-alwal offers (a curriculum of kind "ey" is offered in
 *   full on the Early Years page), so every lead from it lands in the Kids
 *   branch. Which curriculum each Early Years page uses is set in
 *   PAGE_CURRICULA (src/content/programs.ts) and src/app/pk-alwal/pkAlwalPage.ts.
 *
 * `rows` are [classId, curriculumId, className] exactly as the CRM names them;
 * the ids are what the lead API expects.
 */
import type { BranchClasses } from "../classes";

const alwal: BranchClasses = {
  branchId: 8,
  verified: true,
  admissionTypeId: 1,
  curricula: [
    { id: 11, kind: "cbse", name: "CBSE" },
    // ALWAL- KIDS (branch 17)
    { id: 32, kind: "ey", name: "CBSE" },
  ],
  // prettier-ignore
  rows: [
  // CBSE (11), branch 8 ALWAL
  [199, 11, "NUR"], [200, 11, "LKG"], [201, 11, "UKG"],
  [190, 11, "I"], [191, 11, "II"], [192, 11, "III"], [193, 11, "IV"], [194, 11, "V"], [195, 11, "VI"], [196, 11, "VII"], [197, 11, "VIII"], [198, 11, "IX"], [189, 11, "X"],
  [202, 11, "XI - SCI"], [203, 11, "XI - COM"], [204, 11, "XI - HUM"], [187, 11, "XII - SCI"], [188, 11, "XII - COM"], [186, 11, "XII - HUM"],
  // CBSE (32), branch 17 ALWAL- KIDS
  [221, 32, "PG"], [216, 32, "NUR"], [217, 32, "LKG"], [218, 32, "UKG"], [219, 32, "I"], [220, 32, "II"],
  ],
};

export default alwal;
