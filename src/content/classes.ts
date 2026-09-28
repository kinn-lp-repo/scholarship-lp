/**
 * Class master, one table per branch (src/content/classes/<school>.ts).
 *
 * `id` is the `classId` the lead API expects and differs for every branch,
 * so each school file carries its own rows. Until a branch's CRM list has
 * been pasted in, its file is marked `verified: false` and the ids are
 * sequential placeholders; the API route logs a warning for every lead from
 * such a branch.
 *
 * Nothing else on the page hard-codes grades: the Curriculum → Grade dropdowns
 * are built from this table, filtered by the landing page's programme.
 */
import type { Program } from "./programs";
import type { SchoolSlug } from "./schools";
import alwal from "./classes/alwal";
import boduppal from "./classes/boduppal";
import bowenpally from "./classes/bowenpally";
import tirumalagiri from "./classes/tirumalagiri";
import keesara from "./classes/keesara";
import gandipet from "./classes/gandipet";
import saroornagar from "./classes/saroornagar";
import sagarroad from "./classes/sagarroad";
import thumukunta from "./classes/thumukunta";

/** Curriculum ids as the CRM knows them. */
export const CURRICULA: Record<number, string> = {
  1: "CBSE",
  5: "Cambridge International",
  18: "Early Years",
};

/** [classId, curriculumId, className] */
export type RawClass = [id: number, curriculumId: number, className: string];

export type BranchClasses = {
  /** CRM branch id, if the CRM uses one. */
  branchId: number;
  /** false → the ids below are placeholders, not the CRM's. */
  verified: boolean;
  rows: RawClass[];
};

export type ClassRow = {
  id: number;
  curriculumId: number;
  curriculum: string;
  className: string;
};

export const BRANCH_CLASSES: Record<SchoolSlug, BranchClasses> = {
  alwal,
  boduppal,
  bowenpally,
  tirumalagiri,
  keesara,
  gandipet,
  saroornagar,
  sagarroad,
  thumukunta,
};

const toRows = (branch: BranchClasses): ClassRow[] => branch.rows.map(([id, curriculumId, className]) => ({ id, curriculumId, curriculum: CURRICULA[curriculumId], className }));

const CLASSES: Record<SchoolSlug, ClassRow[]> = Object.fromEntries((Object.keys(BRANCH_CLASSES) as SchoolSlug[]).map((s) => [s, toRows(BRANCH_CLASSES[s])])) as Record<SchoolSlug, ClassRow[]>;

/* ---- Display helpers ---------------------------------------------------- */

const ROMAN_ORDER = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
const EARLY_YEARS_ORDER = ["Nursery", "PP1", "PP2"];
const STREAM: Record<string, string> = { SCI: "Science", COM: "Commerce", HUM: "Humanities", "AS level": "AS Level", "A level": "A Level" };
const EARLY_YEARS_LABEL: Record<string, string> = { Nursery: "Nursery", PP1: "PP1 (Pre-Primary 1)", PP2: "PP2 (Pre-Primary 2)" };

/** "XI - SCI" → "Grade XI - Science", "PP1" → "PP1 (Pre-Primary 1)". */
export function classLabel(className: string) {
  if (className in EARLY_YEARS_LABEL) return EARLY_YEARS_LABEL[className];
  const [grade, stream] = className.split(" - ");
  return stream ? `Grade ${grade} - ${STREAM[stream] ?? stream}` : `Grade ${grade}`;
}

function classSortKey(className: string) {
  const ey = EARLY_YEARS_ORDER.indexOf(className);
  if (ey >= 0) return -10 + ey;
  const [grade, stream = ""] = className.split(" - ");
  return ROMAN_ORDER.indexOf(grade) * 10 + ["", "SCI", "COM", "HUM", "AS level", "A level"].indexOf(stream);
}

export function curriculumOptions(ids: readonly number[]) {
  return ids.filter((id) => id in CURRICULA).map((id) => ({ value: String(id), label: CURRICULA[id] }));
}

/** Grades for one curriculum at one branch, limited to the landing page's programme. */
export function classOptions(school: SchoolSlug, curriculumId: number, program: Program) {
  return CLASSES[school]
    .filter((c) => c.curriculumId === curriculumId && program.includesClass(c.className))
    .sort((a, b) => classSortKey(a.className) - classSortKey(b.className))
    .map((c) => ({ value: String(c.id), label: classLabel(c.className) }));
}

export function findClass(school: SchoolSlug, id: number) {
  return CLASSES[school].find((c) => c.id === id);
}
