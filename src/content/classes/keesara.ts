/**
 * Class master for Pallavi International School, Keesara.
 *
 * This branch is not on DigitalCaampus: its leads go to its own webhook
 * (LEAD_WEBHOOK_URL_KEESARA, see src/app/api/enquiry/route.ts), which takes
 * the curriculum and class by name ("CBSE", "Nursery", "Grade I"). The ids
 * below are internal to this site and are never sent.
 */
import type { BranchClasses } from "../classes";

const keesara: BranchClasses = {
  branchId: 0,
  verified: true,
  delivery: "webhook",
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
