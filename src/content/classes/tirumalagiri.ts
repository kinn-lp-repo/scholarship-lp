/**
 * Class master for Pallavi Model School, Tirumalagiri.
 *
 * CRM branch 12 (TIRUMALAGIRI), from "class id's.xlsx" (2026-10-14).
 * `rows` are [classId, curriculumId, className] exactly as the CRM names them;
 * the ids are what the lead API expects. Every class at this branch is
 * Non-Residential (admission type 1).
 */
import type { BranchClasses } from "../classes";

const tirumalagiri: BranchClasses = {
  branchId: 12,
  verified: true,
  admissionTypeId: 1,
  curricula: [{ id: 15, kind: "cbse", name: "CBSE" }],
  // prettier-ignore
  rows: [
  // CBSE (15)
  [316, 15, "NUR"], [307, 15, "LKG"], [308, 15, "UKG"],
  [318, 15, "CR"], [309, 15, "I"], [310, 15, "II"], [317, 15, "III"], [311, 15, "IV"], [312, 15, "V"], [313, 15, "VI"], [314, 15, "VII"], [315, 15, "VIII"], [319, 15, "IX"],
  ],
};

export default tirumalagiri;
