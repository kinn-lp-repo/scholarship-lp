/**
 * Class master, one table per branch (src/content/classes/<school>.ts).
 *
 * Every id here is the CRM's and differs for every branch: the branch id, the
 * curriculum ids (Alwal's CBSE is curriculum 11, Gandipet's is 14, Gandipet's
 * Cambridge is 16, and so on) and the class ids. A lead carries the class id,
 * its curriculum id and the branch's admission type id, so each school file
 * holds all three. The rows were generated from the CRM class sheet
 * ("class id's.xlsx", 2026-10-14); a branch that is not on the sheet yet is
 * marked `verified: false` and carries placeholder ids, and the API route
 * logs a warning for every lead from it.
 *
 * Nothing else on the page hard-codes grades: the Curriculum → Grade dropdowns
 * are built from this table, filtered by the landing page's programme, and
 * a page only offers the curricula of its branch that have grades for that
 * programme (Early Years at Gandipet sits under Cambridge, for example).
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

/** What a CRM curriculum is, independent of the id the CRM gives it at each branch. */
export type CurriculumKind = "cbse" | "cie" | "ey";

export type Curriculum = {
  /** The CRM's curriculum id at this branch. */
  id: number;
  kind: CurriculumKind;
  /** The CRM's name ("CBSE", "Cambridge International"). */
  name: string;
};

/** [classId, curriculumId, className] */
export type RawClass = [id: number, curriculumId: number, className: string];

export type BranchClasses = {
  /** CRM branch id. */
  branchId: number;
  /** false → the ids below are placeholders, not the CRM's. */
  verified: boolean;
  /**
   * Where this branch's leads go. "digitalcaampus" (default): the DigitalCaampus
   * lead API, with the CRM ids below. "webhook": the branch's own lead webhook
   * (the gateway's PALLAVI_LEAD_WEBHOOK_URL_<SCHOOL>), which takes curriculum and class by name, so
   * the ids below are only used inside this site.
   */
  delivery?: "digitalcaampus" | "webhook";
  /** CRM admission type sent with every lead (1 = Non-Residential; no Pallavi branch has a hostel). */
  admissionTypeId: number;
  curricula: Curriculum[];
  rows: RawClass[];
};

export type ClassRow = {
  id: number;
  curriculumId: number;
  kind: CurriculumKind;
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

function toRows(branch: BranchClasses): ClassRow[] {
  const byId = new Map(branch.curricula.map((c) => [c.id, c]));
  return branch.rows.map(([id, curriculumId, className]) => {
    const curriculum = byId.get(curriculumId);
    if (!curriculum) throw new Error(`Class ${id} ("${className}") uses curriculum ${curriculumId}, which is not in the branch's curricula list`);
    return { id, curriculumId, kind: curriculum.kind, curriculum: curriculum.name, className };
  });
}

/** Every branch's class rows, resolved against its curricula. */
export const CLASSES: Record<SchoolSlug, ClassRow[]> = Object.fromEntries((Object.keys(BRANCH_CLASSES) as SchoolSlug[]).map((s) => [s, toRows(BRANCH_CLASSES[s])])) as Record<SchoolSlug, ClassRow[]>;

/* ---- Class names -------------------------------------------------------- */

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

/** 1..12 for a numbered grade ("VII", "XI - SCI", "CP - I"); 0 for anything else (Early Years, "CR"). */
export function gradeNumber(className: string) {
  for (const part of className.split(" - ")) {
    const i = ROMAN.indexOf(part.trim());
    if (i >= 0) return i + 1;
  }
  return 0;
}

/** The CRM names Early Years classes differently per branch; 1 = Play Group, 2 = Nursery/EY-1, 3 = LKG/PP1/EY-2, 4 = UKG/PP2/EY-3, 0 = not Early Years. */
const EY_STAGE: Record<string, number> = { PG: 1, NUR: 2, "EY - 1": 2, LKG: 3, PP1: 3, "EY - 2": 3, UKG: 4, PP2: 4, "EY - 3": 4 };
export const eyStage = (className: string) => EY_STAGE[className] ?? 0;

/** Dropdown label per Early Years class name: the branch's own term, with the familiar one alongside. */
const EY_LABEL: Record<string, string> = {
  PG: "Play Group",
  NUR: "Nursery",
  LKG: "LKG",
  UKG: "UKG",
  PP1: "PP1 (LKG)",
  PP2: "PP2 (UKG)",
  "EY - 1": "Nursery (EY-1)",
  "EY - 2": "LKG (EY-2)",
  "EY - 3": "UKG (EY-3)",
};
const STREAM: Record<string, string> = { SCI: "Science", COM: "Commerce", HUM: "Humanities", "AS level": "AS Level", "A level": "A Level" };
const STREAM_ORDER = ["", "SCI", "COM", "HUM", "AS level", "A level"];

/** The CRM stream suffix of a senior class name ("XI - SCI" → "SCI"); the Senior Secondary form narrows its grades by it. */
export const streamCode = (className: string) => className.split(" - ").at(-1)?.trim() ?? "";

/** "XI - SCI" → "Grade XI - Science", "CP - I" → "Grade I", "PP1" → "PP1 (LKG)". */
export function classLabel(className: string) {
  if (className in EY_LABEL) return EY_LABEL[className];
  const parts = className.split(" - ").map((p) => p.trim());
  const grade = parts.find((p) => ROMAN.includes(p));
  if (!grade) return className;
  const stream = parts.find((p) => p in STREAM);
  return stream ? `Grade ${grade} - ${STREAM[stream]}` : `Grade ${grade}`;
}

function classSortKey(className: string) {
  const ey = eyStage(className);
  if (ey) return -10 + ey;
  const stream = className
    .split(" - ")
    .map((p) => p.trim())
    .find((p) => p in STREAM);
  return gradeNumber(className) * 10 + Math.max(0, STREAM_ORDER.indexOf(stream ?? ""));
}

/* ---- Lookups ------------------------------------------------------------ */

/** The branch's curricula that have at least one grade this programme offers, in the branch's order. */
export function pageCurricula(school: SchoolSlug, program: Pick<Program, "curriculumKinds" | "includesClass">): Curriculum[] {
  const rows = CLASSES[school];
  return BRANCH_CLASSES[school].curricula.filter((c) => program.curriculumKinds.includes(c.kind) && rows.some((r) => r.curriculumId === c.id && program.includesClass(r.className, r.kind)));
}

/** Options for the Curriculum select, labelled with the CRM's curriculum names at this branch. */
export function curriculumOptions(school: SchoolSlug, ids: readonly number[]) {
  const curricula = BRANCH_CLASSES[school].curricula;
  return ids.flatMap((id) => {
    const c = curricula.find((x) => x.id === id);
    return c ? [{ value: String(c.id), label: c.name }] : [];
  });
}

/** Grades for one curriculum at one branch, limited to the landing page's programme. */
export function classOptions(school: SchoolSlug, curriculumId: number, program: Pick<Program, "includesClass">) {
  return CLASSES[school]
    .filter((c) => c.curriculumId === curriculumId && program.includesClass(c.className, c.kind))
    .sort((a, b) => classSortKey(a.className) - classSortKey(b.className))
    .map((c) => ({ value: String(c.id), label: classLabel(c.className) }));
}

export function findClass(school: SchoolSlug, id: number) {
  return CLASSES[school].find((c) => c.id === id);
}
