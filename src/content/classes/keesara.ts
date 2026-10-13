/**
 * Class master for Pallavi International School, Keesara.
 *
 * PLACEHOLDER IDS: this branch is not in the CRM class sheet
 * ("class id's.xlsx", 2026-10-14). Replace `branchId`, `curricula` and
 * `rows` with the branch's CRM list when it arrives, then flip `verified` to
 * true. Until then every lead from this branch is logged with a warning and
 * the ids sent are NOT the CRM's.
 */
import type { BranchClasses } from "../classes";

const keesara: BranchClasses = {
  branchId: 0,
  verified: false,
  admissionTypeId: 1,
  curricula: [{ id: 999, kind: "cbse", name: "CBSE" }],
  // prettier-ignore
  rows: [
  // CBSE (999): Early Years, then Grades I–X
  [9001, 999, "NUR"], [9002, 999, "LKG"], [9003, 999, "UKG"],
  [9004, 999, "I"], [9005, 999, "II"], [9006, 999, "III"], [9007, 999, "IV"], [9008, 999, "V"], [9009, 999, "VI"], [9010, 999, "VII"], [9011, 999, "VIII"], [9012, 999, "IX"], [9013, 999, "X"],
  ],
};

export default keesara;
