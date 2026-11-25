/**
 * Copy for Pallavi Model School, Bowenpally · Senior Secondary (/bowenpally/ss).
 *
 * The school's senior secondary copy, mapped onto the design in src/content/copy-pms-ss.ts
 * (shared with /alwal/ss). Bowenpally's CRM has Science and Commerce grades
 * only, so the page shows MPC, BiPC and Commerce.
 * Override any section here, e.g. `{ ...base, results: { ...base.results, ... } }`.
 */
import type { SsContent } from "@/content/types";
import { buildPmsSsContent } from "@/content/copy-pms-ss";

const base = buildPmsSsContent("bowenpally", "Bowenpally, Secunderabad");

export default { ...base } satisfies SsContent;
